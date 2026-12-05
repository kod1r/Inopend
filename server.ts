import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI } from "@google/genai";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);

function extractJsonObject(rawText: string) {
  const match = rawText.match(/\{[\s\S]*\}/);
  if (!match) {
    throw new Error("Respons model tidak memuat objek JSON yang valid.");
  }
  return JSON.parse(match[0]);
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.post("/api/sibi-search", async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: "Layanan pencarian AI SIBI belum aktif karena GEMINI_API_KEY belum dikonfigurasi.",
      });
      return;
    }

    const { query, mapel, fase, topikFallback } = req.body ?? {};
    const searchQuery =
      typeof query === "string" && query.trim()
        ? query.trim()
        : `Buku Teks Kurikulum Merdeka ${mapel || ""} ${fase || ""} topik ${topikFallback || ""} site:buku.kemendikdasmen.go.id`;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `Anda adalah asisten pakar Kurikulum Merdeka Indonesia yang mengacu pada Permendikbudristek Nomor 12 Tahun 2024 dan katalog resmi Buku Teks Utama SIBI Kemendikdasmen (https://buku.kemendikdasmen.go.id/katalog/buku-kurikulum-merdeka).
Tugas Anda: Telusuri informasi buku/bab resmi SIBI Kemendikdasmen sesuai permintaan pengguna, lalu rangkum materi esensialnya dalam format JSON MURNI (tanpa teks tambahan di luar JSON) dengan tepat key berikut:
{
  "materiPokok": "Judul Bab / Topik Materi Esensial",
  "referensiBuku": "Judul Resmi Buku Teks SIBI — Penulis (Pusat Perbukuan, Kemendikdasmen)",
  "linkBukuSibi": "URL resmi buku di buku.kemendikdasmen.go.id (atau https://buku.kemendikdasmen.go.id/katalog/buku-kurikulum-merdeka)",
  "pertanyaanPemantik": "1 pertanyaan pemantik kontekstual untuk siswa",
  "uraianMateri": "Uraian materi inti yang akurat, ringkas (3-4 kalimat), sesuai isi buku teks utama",
  "poinKonsep": ["Konsep 1: penjelasan singkat", "Konsep 2: penjelasan singkat", "Konsep 3: penjelasan singkat", "Konsep 4: penjelasan singkat"],
  "contohKonkret": "Contoh soal/studi kasus penerapan nyata yang diambil atau diadaptasi dari materi buku tersebut",
  "glosarium": ["Istilah 1: definisi singkat", "Istilah 2: definisi singkat", "Istilah 3: definisi singkat"]
}`;

    const userPrompt = `Carikan dan susun ringkasan materi esensial dari Buku Teks Kurikulum Merdeka SIBI Kemendikdasmen (buku.kemendikdasmen.go.id) untuk permintaan berikut:
Input pengguna: "${searchQuery}"
Konteks kelas: ${fase || "SMP - Fase D"}, Mata Pelajaran: ${mapel || "Umum"}.
Pastikan materi selaras dengan Permendikbudristek Nomor 12 Tahun 2024 (berfokus pada muatan esensial) dan keluarkan hanya objek JSON valid.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: userPrompt,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
        },
      });

      const rawText = response.text ?? "";
      const materi = extractJsonObject(rawText);

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources = chunks
        .map((chunk) => ({
          uri: chunk.web?.uri ?? "",
          title: chunk.web?.title ?? "",
        }))
        .filter((s) => Boolean(s.uri && s.title))
        .slice(0, 4);

      res.json({ materi, sources });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Gagal menelusuri katalog SIBI.";
      console.error("SIBI search error:", err);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*all", (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, "index.html");
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send("Build artifacts not found.");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AjarMikro server running on http://0.0.0.0:${PORT}`);
  });
}

createServer();
