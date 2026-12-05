import { Fragment, useState } from "react";
import { CURRICULUM_DB } from "../data/curriculum";
import type { ModuleState, PreviewMode } from "../types/module";
import {
  buildStandaloneDeckHtml,
  generateMarkdownText,
  getMapelData,
} from "../utils/moduleLogic";

interface StepPreviewExportProps {
  state: ModuleState;
  onNotify: (message: string) => void;
  onEditStep3: () => void;
}

function MultilineText({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {line}
          {index < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}

export function StepPreviewExport({ state, onNotify, onEditStep3 }: StepPreviewExportProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("doc");
  const [currentSlide, setCurrentSlide] = useState(0);

  const mapelData = getMapelData(state.jenjang, state.fase, state.mapel);
  const faseLabel = CURRICULUM_DB[state.jenjang].fases[state.fase].label;
  const lampiran = CURRICULUM_DB[state.jenjang].lampiran;
  const selectedCP =
    mapelData.elemen.find((e) => e.nama === state.elemenFokus) || mapelData.elemen[0];

  const totalSlides = 6;
  const safeSlide = currentSlide >= totalSlides ? 0 : currentSlide;

  const handleCopyText = async () => {
    const text = generateMarkdownText(state);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        onNotify("Seluruh teks Modul Ajar berhasil disalin ke clipboard!");
        return;
      }
    } catch {
      // fallback below
    }
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      onNotify("Seluruh teks Modul Ajar berhasil disalin ke clipboard!");
    } catch {
      onNotify("Gagal menyalin teks.");
    }
    document.body.removeChild(textarea);
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdownText(state);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Modul_Ajar_${state.mapel.replace(/\s+/g, "_")}_${state.fase.replace(/\s+/g, "")}.md`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("File Markdown (.md) berhasil diunduh!");
  };

  const handleDownloadSlidesHTML = () => {
    const htmlContent = buildStandaloneDeckHtml(state);
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Slide_Presentasi_${state.mapel.replace(/\s+/g, "_")}_${state.fase.replace(/\s+/g, "")}.html`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify("Deck Slide Presentasi (.html) siap pakai berhasil diunduh!");
  };

  const slidesMeta = [
    {
      tag: `${state.jenjang} • ${faseLabel}`,
      title: state.topikMateri,
      subtitle: `Mata Pelajaran: ${state.mapel}`,
      accent: "bg-terracotta",
    },
    {
      tag: "Tujuan & Arah Belajar",
      title: "Apa yang Akan Kita Pelajari Hari Ini?",
      subtitle: `Elemen: ${state.elemenFokus}`,
      accent: "bg-sage",
    },
    {
      tag: "Peta Lingkup Materi",
      title: `Pokok Bahasan ${state.mapel}`,
      subtitle: "Referensi Keputusan Kepala BSKAP No. 046/H/KR/2025",
      accent: "bg-cobalt",
    },
    {
      tag: "Aktivitas Kelas",
      title: `Alur Belajar (${state.modelBelajar})`,
      subtitle: state.bermakna,
      accent: "bg-terracotta",
    },
    {
      tag: "Pilihan Karya & Dukungan Belajar",
      title: "Belajar Sesuai Gaya & Minatmu",
      subtitle: "Pembelajaran Berdiferensiasi & 8 Dimensi Profil Lulusan",
      accent: "bg-sage",
    },
    {
      tag: "Evaluasi & Refleksi",
      title: "Tantangan & Refleksi Akhir",
      subtitle: "Menumbuhkan Pembelajaran Berkesadaran, Bermakna, dan Menggembirakan",
      accent: "bg-mustard",
    },
  ];

  const activeSlide = slidesMeta[safeSlide];

  return (
    <section id="panel-step-4" className="step-panel space-y-6">
      {/* Toolbar Kontrol Pratinjau & Ekspor */}
      <div className="no-print bg-white rounded-2xl p-4 border border-stone-200/90 shadow-card flex flex-wrap items-center justify-between gap-4">
        {/* Switch Mode Pratinjau */}
        <div className="inline-flex p-1 rounded-xl bg-cream border border-stone-200">
          <button
            id="btn-mode-doc"
            type="button"
            onClick={() => setPreviewMode("doc")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              previewMode === "doc"
                ? "bg-white text-ink shadow-xs"
                : "text-stone-600 hover:text-ink"
            }`}
          >
            <svg
              className="w-4 h-4 text-terracotta"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span>Dokumen Modul Ajar</span>
          </button>
          <button
            id="btn-mode-slide"
            type="button"
            onClick={() => setPreviewMode("slide")}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              previewMode === "slide"
                ? "bg-white text-ink shadow-xs"
                : "text-stone-600 hover:text-ink"
            }`}
          >
            <svg
              className="w-4 h-4 text-cobalt"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <span>Slide Presentasi Kelas</span>
          </button>
        </div>

        {/* Export Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyText}
            className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs sm:text-sm font-semibold text-ink transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-4 h-4 text-stone-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            <span>Salin Teks</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadMarkdown}
            className="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs sm:text-sm font-semibold text-ink transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-4 h-4 text-sage"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>Unduh .MD</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSlidesHTML}
            className="px-3.5 py-2 rounded-xl border border-cobalt/30 bg-cobalt/10 hover:bg-cobalt/20 text-xs sm:text-sm font-bold text-cobalt transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <path d="M12 17v4" />
            </svg>
            <span>Ekspor Deck Slide (.HTML)</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-terracotta hover:bg-[#c55b35] text-white text-xs sm:text-sm font-bold shadow-sm transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* MODE A: DOKUMEN MODUL AJAR LENGKAP */}
      {previewMode === "doc" && (
        <div
          id="preview-doc-container"
          className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-stone-200 shadow-polaroid max-w-4xl mx-auto"
        >
          <div id="print-area" className="space-y-6 text-ink">
            {/* Kop Dokumen */}
            <div className="border-b-2 border-ink pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-terracotta">
                  Modul Ajar Kurikulum Nasional • BSKAP No. 046/H/KR/2025
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-ink mt-1">
                  {state.mapel}
                </h1>
                <p className="text-sm font-semibold text-stone-600 mt-0.5">{state.topikMateri}</p>
              </div>
              <div className="text-left sm:text-right text-xs text-stone-500">
                <div className="font-bold text-ink">{faseLabel}</div>
                <div>{lampiran}</div>
              </div>
            </div>

            {/* Tabel Identitas */}
            <div className="page-break-inside-avoid">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-500 mb-2">
                I. Identitas Umum Modul
              </h2>
              <table className="w-full text-xs sm:text-sm border-collapse border border-stone-300">
                <tbody>
                  <tr>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold w-1/4">
                      Satuan Pendidikan
                    </td>
                    <td className="border border-stone-300 px-3 py-2 w-1/4">
                      {state.sekolah || "-"}
                    </td>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold w-1/4">
                      Jenjang / Fase
                    </td>
                    <td className="border border-stone-300 px-3 py-2 w-1/4">
                      {state.jenjang} / {state.fase}
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold">
                      Nama Penyusun
                    </td>
                    <td className="border border-stone-300 px-3 py-2">{state.penyusun || "-"}</td>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold">
                      Alokasi Waktu
                    </td>
                    <td className="border border-stone-300 px-3 py-2">{state.alokasi || "-"}</td>
                  </tr>
                  <tr>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold">
                      Tahun Ajaran
                    </td>
                    <td className="border border-stone-300 px-3 py-2">{state.tahun || "-"}</td>
                    <td className="border border-stone-300 bg-stone-50 px-3 py-2 font-bold">
                      Model Pembelajaran
                    </td>
                    <td className="border border-stone-300 px-3 py-2">{state.modelBelajar}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Capaian Pembelajaran & Tujuan */}
            <div className="space-y-3 page-break-inside-avoid">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                II. Capaian Pembelajaran &amp; Kompetensi Inti
              </h2>
              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="text-xs font-bold text-sage">Elemen Fokus: {selectedCP.nama}</div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  <strong>Rumusan CP (BSKAP 046/2025):</strong> {selectedCP.cp}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-stone-200">
                  <div className="text-xs font-bold text-terracotta mb-1">
                    Tujuan Pembelajaran (TP)
                  </div>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed">
                    <MultilineText text={state.tp} />
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-stone-200 space-y-2">
                  <div>
                    <div className="text-xs font-bold text-cobalt">Pemahaman Bermakna</div>
                    <p className="text-xs text-stone-700">
                      <MultilineText text={state.bermakna} />
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-cobalt">Pertanyaan Pemantik</div>
                    <p className="text-xs text-stone-700 italic">
                      &ldquo;
                      <MultilineText text={state.pemantik} />
                      &rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 8 Dimensi Profil Lulusan & Prinsip Pembelajaran Mendalam */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 page-break-inside-avoid">
              <div className="p-3.5 rounded-xl border border-stone-200">
                <div className="text-xs font-extrabold uppercase tracking-wider text-sage mb-2">
                  8 Dimensi Profil Lulusan
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {state.profilLulusan.length ? (
                    state.profilLulusan.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-md bg-sage/10 text-sage font-bold text-xs"
                      >
                        {p}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-stone-400">Belum dipilih</span>
                  )}
                </div>
              </div>
              <div className="p-3.5 rounded-xl border border-stone-200">
                <div className="text-xs font-extrabold uppercase tracking-wider text-terracotta mb-2">
                  Prinsip Pembelajaran Mendalam
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {state.deepLearning.length ? (
                    state.deepLearning.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-1 rounded-md bg-terracotta/10 text-terracotta font-bold text-xs"
                      >
                        {d}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-stone-400">Belum dipilih</span>
                  )}
                </div>
              </div>
            </div>

            {/* Pembelajaran Berdiferensiasi */}
            <div className="page-break-inside-avoid">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-500 mb-2">
                III. Strategi Pembelajaran Berdiferensiasi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200/70">
                  <div className="text-xs font-bold text-cobalt mb-1">Diferensiasi Konten</div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <MultilineText text={state.difKonten} />
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                  <div className="text-xs font-bold text-sage mb-1">Diferensiasi Proses</div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <MultilineText text={state.difProses} />
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-orange-50/60 border border-orange-200/70">
                  <div className="text-xs font-bold text-terracotta mb-1">Diferensiasi Produk</div>
                  <p className="text-xs text-stone-700 leading-relaxed">
                    <MultilineText text={state.difProduk} />
                  </p>
                </div>
              </div>
            </div>

            {/* Skenario Pembelajaran */}
            <div className="space-y-3 page-break-inside-avoid">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                IV. Langkah-Langkah Kegiatan Pembelajaran
              </h2>
              <div className="border border-stone-200 rounded-xl divide-y divide-stone-200">
                <div className="p-3.5">
                  <div className="text-xs font-bold text-ink mb-1">A. Kegiatan Pendahuluan</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    <MultilineText text={state.pendahuluan} />
                  </p>
                </div>
                <div className="p-3.5 bg-cream/30">
                  <div className="text-xs font-bold text-terracotta mb-1">
                    B. Kegiatan Inti ({state.modelBelajar})
                  </div>
                  <p className="text-xs sm:text-sm text-stone-800 leading-relaxed">
                    <MultilineText text={state.inti} />
                  </p>
                </div>
                <div className="p-3.5">
                  <div className="text-xs font-bold text-ink mb-1">C. Kegiatan Penutup</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    <MultilineText text={state.penutup} />
                  </p>
                </div>
              </div>
            </div>

            {/* Asesmen & Sarpras */}
            <div className="space-y-3 page-break-inside-avoid">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-stone-500">
                V. Asesmen, Refleksi &amp; Sarana Prasarana
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-xl border border-stone-200">
                  <div className="text-xs font-bold text-ink mb-1">Asesmen Awal</div>
                  <p className="text-xs text-stone-700">
                    <MultilineText text={state.asesmenAwal} />
                  </p>
                </div>
                <div className="p-3 rounded-xl border border-stone-200">
                  <div className="text-xs font-bold text-ink mb-1">Asesmen Formatif</div>
                  <p className="text-xs text-stone-700">
                    <MultilineText text={state.asesmenFormatif} />
                  </p>
                </div>
                <div className="p-3 rounded-xl border border-stone-200">
                  <div className="text-xs font-bold text-ink mb-1">Asesmen Sumatif</div>
                  <p className="text-xs text-stone-700">
                    <MultilineText text={state.asesmenSumatif} />
                  </p>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 space-y-1">
                <div>
                  <strong>Refleksi Guru &amp; Murid:</strong> {state.refleksi}
                </div>
                <div>
                  <strong>Sarana &amp; Sumber Belajar:</strong> {state.sarpras}
                </div>
              </div>
            </div>

            {/* Tanda Tangan */}
            <div className="pt-6 grid grid-cols-2 gap-8 text-xs text-ink page-break-inside-avoid">
              <div>
                <div>Mengetahui,</div>
                <div className="font-bold">
                  Kepala {state.sekolah || "Satuan Pendidikan"}
                </div>
                <div className="h-14" />
                <div className="border-b border-stone-400 w-48" />
                <div className="text-stone-500 mt-1">
                  NIP. ........................................
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <div>Guru Mata Pelajaran</div>
                <div className="font-bold">{state.mapel}</div>
                <div className="h-14" />
                <div className="font-bold underline">
                  {state.penyusun || "........................................"}
                </div>
                <div className="text-stone-500 mt-1">Kurikulum Nasional • BSKAP 046/2025</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE B: SLIDE PRESENTASI PEMBELAJARAN INTERAKTIF */}
      {previewMode === "slide" && (
        <div id="preview-slide-container" className="max-w-5xl mx-auto space-y-4">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-stone-200 shadow-polaroid">
            {/* Slide Canvas (16:9 Aspect Ratio) */}
            <div
              id="slide-stage"
              className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-stone-200 bg-cream flex flex-col justify-between p-6 sm:p-10 shadow-inner"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold text-white ${activeSlide.accent}`}
                >
                  {activeSlide.tag}
                </span>
                <span className="text-xs font-bold text-stone-400">
                  AjarMikro • BSKAP 046/2025
                </span>
              </div>

              <div className="my-auto py-2">
                <h2 className="text-xl sm:text-3xl font-extrabold text-ink leading-tight">
                  {activeSlide.title}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-stone-500 mt-1">
                  {activeSlide.subtitle}
                </p>

                {safeSlide === 0 && (
                  <div className="mt-4 inline-flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-ink">
                      👩‍🏫 {state.penyusun}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-ink">
                      🏫 {state.sekolah}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-sage">
                      ⏱ {state.alokasi}
                    </span>
                  </div>
                )}

                {safeSlide === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                    <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs">
                      <div className="text-xs font-extrabold uppercase text-sage mb-1">
                        🎯 Tujuan Pembelajaran
                      </div>
                      <p className="text-xs sm:text-sm text-ink leading-relaxed">{state.tp}</p>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 shadow-2xs">
                      <div className="text-xs font-extrabold uppercase text-amber-800 mb-1">
                        💡 Pertanyaan Pemantik
                      </div>
                      <p className="text-xs sm:text-sm font-serif italic text-ink leading-relaxed">
                        &ldquo;{state.pemantik}&rdquo;
                      </p>
                    </div>
                  </div>
                )}

                {safeSlide === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
                    {mapelData.materi.slice(0, 6).map((m, i) => {
                      const isActive = m === state.topikMateri;
                      return (
                        <div
                          key={m}
                          className={`p-3 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 ${
                            isActive
                              ? "bg-cobalt text-white border-cobalt font-bold"
                              : "bg-white text-ink border-stone-200"
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-lg font-extrabold text-xs flex items-center justify-center shrink-0 tabular-nums ${
                              isActive ? "bg-white/20 text-white" : "bg-cream text-cobalt"
                            }`}
                          >
                            {i + 1}
                          </span>
                          <span>{m}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {safeSlide === 3 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200">
                      <div className="text-xs font-extrabold text-cobalt mb-1">1. Pendahuluan</div>
                      <p className="text-[11px] sm:text-xs text-stone-700 line-clamp-5">
                        {state.pendahuluan}
                      </p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-terracotta/30">
                      <div className="text-xs font-extrabold text-terracotta mb-1">
                        2. Kegiatan Inti
                      </div>
                      <p className="text-[11px] sm:text-xs text-ink line-clamp-5">{state.inti}</p>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-white border border-stone-200">
                      <div className="text-xs font-extrabold text-sage mb-1">
                        3. Penutup &amp; Refleksi
                      </div>
                      <p className="text-[11px] sm:text-xs text-stone-700 line-clamp-5">
                        {state.penutup}
                      </p>
                    </div>
                  </div>
                )}

                {safeSlide === 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
                    <div className="p-3 rounded-xl bg-white border border-stone-200">
                      <div className="text-xs font-bold text-cobalt">
                        📚 Sumber Belajar (Konten)
                      </div>
                      <p className="text-[11px] text-stone-600 mt-1">{state.difKonten}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-stone-200">
                      <div className="text-xs font-bold text-sage">⚙️ Cara Eksplorasi (Proses)</div>
                      <p className="text-[11px] text-stone-600 mt-1">{state.difProses}</p>
                    </div>
                    <div className="p-3 rounded-xl bg-white border border-stone-200">
                      <div className="text-xs font-bold text-terracotta">
                        🎨 Unjuk Karya (Produk)
                      </div>
                      <p className="text-[11px] text-stone-600 mt-1">{state.difProduk}</p>
                    </div>
                  </div>
                )}

                {safeSlide === 5 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div className="p-4 rounded-2xl bg-white border border-stone-200">
                      <div className="text-xs font-extrabold text-cobalt mb-1">
                        📝 Tantangan Karya (Asesmen)
                      </div>
                      <p className="text-xs text-stone-700 leading-relaxed">
                        {state.asesmenSumatif}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                      <div className="text-xs font-extrabold text-sage mb-1">🌱 Refleksi Diri</div>
                      <p className="text-xs text-stone-700 leading-relaxed">{state.refleksi}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-400 border-t border-stone-200/70 pt-2">
                <span>{state.sekolah}</span>
                <span>Dimensi: {state.profilLulusan.slice(0, 3).join(", ")}</span>
              </div>
            </div>

            {/* Slide Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)}
                  className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-ink font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  ← Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % totalSlides)}
                  className="px-4 py-2 rounded-xl bg-ink hover:bg-stone-800 text-white font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Berikutnya →
                </button>
              </div>

              <div id="slide-dots" className="flex items-center gap-1.5">
                {slidesMeta.map((slideItem, idx) => (
                  <button
                    key={slideItem.tag}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === safeSlide ? "w-7 bg-terracotta" : "w-2.5 bg-stone-300 hover:bg-stone-400"
                    }`}
                  />
                ))}
              </div>

              <span id="slide-counter" className="text-xs font-bold text-stone-500 tabular-nums">
                Slide {safeSlide + 1} / {totalSlides}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="no-print flex justify-between items-center max-w-4xl mx-auto pt-2">
        <button
          type="button"
          onClick={onEditStep3}
          className="px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-700 font-semibold text-sm hover:bg-stone-100 transition cursor-pointer"
        >
          ← Edit Skenario &amp; Asesmen
        </button>
      </div>
    </section>
  );
}
