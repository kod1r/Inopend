import { CURRICULUM_DB } from "../data/curriculum";
import type {
  JenjangKey,
  MapelEntry,
  ModuleState,
  PresetKey,
  SlideExportItem,
} from "../types/module";

export function createInitialModuleState(): ModuleState {
  return {
    jenjang: "SMA/MA",
    fase: "Fase F",
    mapel: "Fisika",
    penyusun: "Drs. Bagus Pratama, M.Pd.",
    sekolah: "SMA Negeri 3 Bandung",
    tahun: "2025/2026 • Ganjil",
    alokasi: "2 JP (2 × 45 Menit)",
    elemenFokus: "Pemahaman Fisika",
    topikMateri: "Kalor, teori kinetik gas, dan hukum termodinamika (terkait perubahan iklim)",
    tp: "Murid mampu menganalisis konsep kalor, perpindahan energi termal, dan hukum-hukum termodinamika melalui penyelidikan fenomena pemanasan global serta merancang solusi efisiensi energi dalam kehidupan sehari-hari.",
    bermakna: "Pemahaman tentang keseimbangan energi kalor dan hukum termodinamika membantu manusia menjelaskan fenomena efek rumah kaca serta merancang teknologi ramah lingkungan.",
    pemantik: "Mengapa suhu permukaan Bumi terus meningkat dalam beberapa dekade terakhir, dan bagaimana hukum termodinamika menjelaskan mekanisme perangkap panas di atmosfer?",
    profilLulusan: ["Keimanan & Ketakwaan", "Penalaran Kritis", "Kreativitas", "Kolaborasi", "Komunikasi"],
    deepLearning: ["Berkesadaran (Mindful)", "Bermakna (Meaningful)", "Menggembirakan (Joyful)"],
    difKonten: "Menyediakan sumber belajar multimoda: artikel ilmiah populer, simulasi interaktif efek rumah kaca, dan infografis data suhu global sesuai kesiapan baca murid.",
    difProses: "Kelompok eksplorasi bekerja dengan panduan bertahap (scaffolding) menggunakan lembar pengamatan, sementara kelompok mahir melakukan analisis kuantitatif efisiensi termal.",
    difProduk: "Murid bebas menyajikan hasil analisis solusi mitigasi perubahan iklim dalam bentuk poster infografis, video penjelasan singkat, atau prototipe rancangan isolator panas sederhana.",
    modelBelajar: "Inkuiri & Eksplorasi",
    pendahuluan: "1. Pendidik membuka kelas dengan salam, doa bersama, dan mengecek kesiapan emosional murid (Berkesadaran).\n2. Apersepsi: Menampilkan foto perbandingan tutupan es kutub tahun 1985 dan 2025, lalu mengajukan pertanyaan pemantik.\n3. Menyampaikan tujuan pembelajaran, alur aktivitas, dan kesepakatan kelas.",
    inti: "1. Orientasi & Merumuskan Masalah (Memahami): Murid mengamati simulasi interaksi radiasi matahari dengan gas rumah kaca dan merumuskan pertanyaan penyelidikan.\n2. Penyelidikan & Eksplorasi (Mengaplikasi): Dalam kelompok heterogen, murid menguji laju kenaikan suhu pada wadah tertutup vs terbuka dan menghubungkannya dengan Hukum I & II Termodinamika.\n3. Pengolahan Data & Diskusi: Murid membandingkan data hasil pengamatan dengan konsep kapasitas kalor dan perpindahan energi.\n4. Presentasi & Refleksi Kritis (Merefleksi): Setiap kelompok memaparkan temuan dan rancangan aksi hemat energi, diikuti umpan balik konstruktif.",
    penutup: "1. Murid bersama pendidik menyimpulkan prinsip utama kalor dan termodinamika dalam keseimbangan iklim Bumi.\n2. Refleksi singkat (3-2-1: 3 hal dipahami, 2 hal menarik, 1 pertanyaan lanjutan).\n3. Penyampaian agenda pertemuan berikutnya dan doa penutup.",
    asesmenAwal: "Kuis diagnostik singkat 3 soal pilihan ganda/isian singkat mengenai konsep dasar suhu, kalor, dan perubahan wujud untuk memetakan kesiapan awal murid.",
    asesmenFormatif: "Observasi keaktifan diskusi kelompok, penilaian lembar kerja penyelidikan (LKPD), dan umpan balik lisan saat presentasi.",
    asesmenSumatif: "Penilaian produk proyek mini (infografis/laporan analisis termodinamika perubahan iklim) menggunakan rubrik ketepatan konsep, penalaran kritis, dan komunikasi.",
    refleksi: "Murid menuliskan pemahaman baru dan komitmen aksi hemat energi; Pendidik mengevaluasi ketercapaian diferensiasi dan efektivitas alokasi waktu.",
    sarpras: "Laptop/Proyektor, Simulasi PhET Greenhouse Effect, Termometer, Wadah Kaca, Lampu Pemanas, LKPD Cetak/Digital.",
  };
}

export function getMapelData(jenjang: JenjangKey, fase: string, mapel: string): MapelEntry {
  const jenjangObj = CURRICULUM_DB[jenjang];
  const faseKeys = Object.keys(jenjangObj.fases);
  const safeFase = jenjangObj.fases[fase] ? fase : faseKeys[0];
  const mapelObj = jenjangObj.fases[safeFase].mapel;
  const mapelKeys = Object.keys(mapelObj);
  const safeMapel = mapelObj[mapel] ? mapel : mapelKeys[0];
  return mapelObj[safeMapel];
}

export function buildAutoTP(jenjang: JenjangKey, topik: string) {
  const lower = topik.toLowerCase();
  if (jenjang === "PAUD") {
    return {
      tp: `Melalui kegiatan bermain seraya belajar tentang ${lower}, murid mampu mengenal, mengeksplorasi, dan menceritakan pengalamannya dengan rasa ingin tahu dan gembira.`,
      bermakna: `Pengalaman langsung bersama lingkungan sekitar menumbuhkan rasa syukur, kemandirian, dan kepekaan murid sejak dini.`,
      pemantik: `Apa yang kamu lihat dan rasakan saat bermain dengan ${lower} hari ini?`,
    };
  }
  if (jenjang === "SD/MI") {
    return {
      tp: `Melalui pengamatan dan diskusi kelompok, murid mampu mengidentifikasi konsep dasar ${lower} serta menerapkannya untuk menyelesaikan persoalan sederhana dalam kehidupan sehari-hari dengan tepat.`,
      bermakna: `Memahami ${lower} membantu murid mengenali fenomena di rumah dan sekolah secara lebih cerdas dan bertanggung jawab.`,
      pemantik: `Pernahkah kalian menemukan contoh ${lower} di sekitar rumah? Bagaimana cara kerjanya?`,
    };
  }
  return {
    tp: `Murid mampu menganalisis konsep dan prinsip ${lower} melalui kegiatan penyelidikan kolaboratif serta menyajikan solusi atau karya aplikatif yang relevan dengan kehidupan nyata.`,
    bermakna: `Penguasaan konsep ${lower} membekali murid dengan kemampuan bernalar kritis dan memecahkan tantangan kontekstual di masyarakat.`,
    pemantik: `Bagaimana peran konsep ${lower} dalam menjelaskan fenomena atau tantangan nyata yang kita hadapi saat ini?`,
  };
}

export function buildAutoDiferensiasi(topik: string) {
  const lower = topik.toLowerCase();
  return {
    difKonten: `Menyediakan bahan bacaan ringkas bergambar, kartu konsep, serta video/simulasi interaktif terkait ${lower} sesuai tingkat kesiapan murid.`,
    difProses: `Pendampingan bertahap (scaffolding) dengan lembar panduan terstruktur bagi murid yang memerlukan bimbingan, dan tantangan eksplorasi mandiri bagi murid yang sudah mahir.`,
    difProduk: `Murid memilih format penyajian hasil pemahaman tentang ${lower}: peta konsep visual, laporan pengamatan singkat, presentasi lisan, atau model karya sederhana.`,
  };
}

export function buildAutoScenario(model: string, topik: string) {
  const pendahuluan = `1. Pendidik membuka pembelajaran dengan salam hangat, doa bersama, dan mengecek kehadiran serta kesiapan belajar murid (Berkesadaran).\n2. Apersepsi kontekstual: Mengaitkan pengalaman sehari-hari murid dengan topik "${topik}" melalui pertanyaan pemantik.\n3. Menyampaikan tujuan pembelajaran, manfaat nyata materi, dan garis besar aktivitas kelompok.`;

  let inti = "";
  if (model === "Problem Based Learning (PBL)") {
    inti = `1. Orientasi Masalah (Memahami): Pendidik menyajikan studi kasus nyata terkait "${topik}" untuk diamati dan dikritisi murid.\n2. Organisasi Belajar: Murid membentuk kelompok kecil untuk membagi peran penyelidikan.\n3. Penyelidikan Mandiri & Kelompok (Mengaplikasi): Murid mengumpulkan informasi dari berbagai sumber, berdiskusi, dan merumuskan alternatif solusi.\n4. Pengembangan & Penyajian Karya: Kelompok menyusun paparan solusi dan mempresentasikannya di depan kelas.\n5. Analisis & Evaluasi (Merefleksi): Murid bersama pendidik mengevaluasi proses pemecahan masalah dan menarik kesimpulan.`;
  } else if (model === "Project Based Learning (PjBL)") {
    inti = `1. Pertanyaan Mendasar (Memahami): Murid mengeksplorasi tantangan proyek yang berkaitan dengan "${topik}".\n2. Mendesain Perencanaan Proyek: Kelompok merancang langkah kerja, pembagian tugas, dan alat/bahan karya.\n3. Menyusun Jadwal & Pelaksanaan (Mengaplikasi): Murid membuat produk/karya nyata dengan pendampingan diferensiasi dari pendidik.\n4. Menguji Hasil & Presentasi: Murid memamerkan karya dalam galeri berjalan (gallery walk) atau presentasi kelas.\n5. Evaluasi Pengalaman (Merefleksi): Murid merefleksikan tantangan selama pengerjaan proyek dan manfaat produknya.`;
  } else if (model === "Pedagogi Genre (Literasi)") {
    inti = `1. Membangun Konteks (Building Knowledge of the Field): Pendidik dan murid mendiskusikan kosakata kunci dan latar belakang topik "${topik}".\n2. Pemodelan Teks/Konsep (Modelling): Murid membedah contoh model/teks acuan untuk memahami struktur dan kaidahnya.\n3. Konstruksi Terbimbing (Joint Construction): Secara berkelompok, murid menyusun draf analisis/karya dengan bimbingan pendidik.\n4. Konstruksi Mandiri (Independent Construction): Murid menghasilkan karya mandiri secara utuh dan merefleksikan hasilnya.`;
  } else {
    inti = `1. Stimulasi & Identifikasi (Memahami): Murid mengamati fenomena/contoh konkret mengenai "${topik}" dan mengajukan pertanyaan rasa ingin tahu.\n2. Eksplorasi & Pengumpulan Data (Mengaplikasi): Murid melakukan aktivitas pengamatan, percobaan, atau telaah sumber secara kolaboratif.\n3. Pengolahan & Pembuktian: Murid mengolah temuan, mendiskusikannya dalam kelompok, dan memverifikasi dengan konsep utama.\n4. Generalisasi & Komunikasi (Merefleksi): Murid mempresentasikan simpulan hasil eksplorasi dan saling memberikan umpan balik positif.`;
  }

  const penutup = `1. Murid bersama pendidik merangkum poin-poin esensial pembelajaran tentang "${topik}".\n2. Refleksi pembelajaran: Murid menyampaikan bagian yang paling dipahami dan hal yang ingin dieksplorasi lebih lanjut.\n3. Informasi tindak lanjut pertemuan berikutnya dan doa penutup.`;

  return { pendahuluan, inti, penutup };
}

export function buildPresetState(prev: ModuleState, type: PresetKey): ModuleState {
  let jenjang: JenjangKey = "SMA/MA";
  let fase = "Fase F";
  let mapel = "Fisika";
  let penyusun = "Drs. Bagus Pratama, M.Pd.";
  let sekolah = "SMA Negeri 3 Bandung";
  let alokasi = "2 JP (2 × 45 Menit)";

  if (type === "paud") {
    jenjang = "PAUD";
    fase = "Fondasi";
    mapel = "Dasar-dasar Literasi, Matematika, Sains, Teknologi, Rekayasa, dan Seni";
    penyusun = "Siti Nurhaliza, S.Pd.AUD";
    sekolah = "TK Negeri Pembina Nusantara";
    alokasi = "1 Pertemuan (150 Menit)";
  } else if (type === "sd") {
    jenjang = "SD/MI";
    fase = "Fase B";
    mapel = "Ilmu Pengetahuan Alam dan Sosial (IPAS)";
    penyusun = "Budi Santoso, S.Pd.";
    sekolah = "SD Negeri 01 Menteng";
    alokasi = "2 JP (2 × 35 Menit)";
  } else if (type === "smp") {
    jenjang = "SMP/MTs";
    fase = "Fase D";
    mapel = "Informatika";
    penyusun = "Anisa Rahmawati, S.Kom.";
    sekolah = "SMP Negeri 5 Yogyakarta";
    alokasi = "2 JP (2 × 40 Menit)";
  }

  const data = getMapelData(jenjang, fase, mapel);
  const elemenFokus = data.elemen[0].nama;
  const topikMateri = data.materi[0];
  const tpData = buildAutoTP(jenjang, topikMateri);
  const difData = buildAutoDiferensiasi(topikMateri);
  const scenData = buildAutoScenario(prev.modelBelajar, topikMateri);

  return {
    ...prev,
    jenjang,
    fase,
    mapel,
    penyusun,
    sekolah,
    alokasi,
    elemenFokus,
    topikMateri,
    ...tpData,
    ...difData,
    ...scenData,
  };
}

export function applyDefaultsForCurriculum(
  prev: ModuleState,
  jenjang: JenjangKey,
  faseInput: string,
  mapelInput: string
): ModuleState {
  const fases = CURRICULUM_DB[jenjang].fases;
  const fase = fases[faseInput] ? faseInput : Object.keys(fases)[0];
  const mapelObj = fases[fase].mapel;
  const mapel = mapelObj[mapelInput] ? mapelInput : Object.keys(mapelObj)[0];
  const data = mapelObj[mapel];
  const elemenFokus = data.elemen[0].nama;
  const topikMateri = data.materi[0];
  const tpData = buildAutoTP(jenjang, topikMateri);
  const difData = buildAutoDiferensiasi(topikMateri);
  const scenData = buildAutoScenario(prev.modelBelajar, topikMateri);

  return {
    ...prev,
    jenjang,
    fase,
    mapel,
    elemenFokus,
    topikMateri,
    ...tpData,
    ...difData,
    ...scenData,
  };
}

export function generateMarkdownText(state: ModuleState): string {
  const data = getMapelData(state.jenjang, state.fase, state.mapel);
  const selectedCP = data.elemen.find((e) => e.nama === state.elemenFokus) || data.elemen[0];

  return `# MODUL AJAR KURIKULUM NASIONAL (BSKAP No. 046/H/KR/2025)
## ${state.mapel} — ${state.topikMateri}

### I. IDENTITAS UMUM
- **Satuan Pendidikan:** ${state.sekolah}
- **Nama Penyusun:** ${state.penyusun}
- **Jenjang / Fase:** ${state.jenjang} / ${state.fase}
- **Tahun Ajaran:** ${state.tahun}
- **Alokasi Waktu:** ${state.alokasi}
- **Model Pembelajaran:** ${state.modelBelajar}

### II. CAPAIAN PEMBELAJARAN & TUJUAN
- **Elemen Fokus:** ${selectedCP.nama}
- **Rumusan CP:** ${selectedCP.cp}
- **Tujuan Pembelajaran (TP):** ${state.tp}
- **Pemahaman Bermakna:** ${state.bermakna}
- **Pertanyaan Pemantik:** ${state.pemantik}
- **8 Dimensi Profil Lulusan:** ${state.profilLulusan.join(", ")}
- **Prinsip Pembelajaran Mendalam:** ${state.deepLearning.join(", ")}

### III. PEMBELAJARAN BERDIFERENSIASI
- **Diferensiasi Konten:** ${state.difKonten}
- **Diferensiasi Proses:** ${state.difProses}
- **Diferensiasi Produk:** ${state.difProduk}

### IV. SKENARIO PEMBELAJARAN
#### A. Pendahuluan
${state.pendahuluan}

#### B. Kegiatan Inti
${state.inti}

#### C. Penutup
${state.penutup}

### V. ASESMEN & REFLEKSI
- **Asesmen Awal:** ${state.asesmenAwal}
- **Asesmen Formatif:** ${state.asesmenFormatif}
- **Asesmen Sumatif:** ${state.asesmenSumatif}
- **Refleksi:** ${state.refleksi}
- **Sarana & Sumber Belajar:** ${state.sarpras}
`;
}

export function escapeHtml(str: string | null | undefined): string {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function buildSlidesDataHtml(state: ModuleState): SlideExportItem[] {
  const data = getMapelData(state.jenjang, state.fase, state.mapel);
  const faseLabel = CURRICULUM_DB[state.jenjang].fases[state.fase].label;
  return [
    {
      tag: `${state.jenjang} • ${faseLabel}`,
      title: state.topikMateri,
      subtitle: `Mata Pelajaran: ${state.mapel}`,
      accent: "bg-[#D96B43]",
      body: `
        <div class="mt-4 inline-flex flex-wrap gap-2">
          <span class="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-stone-900">👩‍🏫 ${escapeHtml(state.penyusun)}</span>
          <span class="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-stone-900">🏫 ${escapeHtml(state.sekolah)}</span>
          <span class="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs font-bold text-[#3D7A68]">⏱ ${escapeHtml(state.alokasi)}</span>
        </div>
      `,
    },
    {
      tag: "Tujuan & Arah Belajar",
      title: "Apa yang Akan Kita Pelajari Hari Ini?",
      subtitle: `Elemen: ${state.elemenFokus}`,
      accent: "bg-[#3D7A68]",
      body: `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div class="p-4 rounded-2xl bg-white border border-stone-200 shadow-xs">
            <div class="text-xs font-extrabold uppercase text-[#3D7A68] mb-1">🎯 Tujuan Pembelajaran</div>
            <p class="text-xs sm:text-sm text-stone-900 leading-relaxed">${escapeHtml(state.tp)}</p>
          </div>
          <div class="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 shadow-xs">
            <div class="text-xs font-extrabold uppercase text-amber-800 mb-1">💡 Pertanyaan Pemantik</div>
            <p class="text-xs sm:text-sm font-serif italic text-stone-900 leading-relaxed">"${escapeHtml(state.pemantik)}"</p>
          </div>
        </div>
      `,
    },
    {
      tag: "Peta Lingkup Materi",
      title: `Pokok Bahasan ${state.mapel}`,
      subtitle: "Referensi Keputusan Kepala BSKAP No. 046/H/KR/2025",
      accent: "bg-[#365B8C]",
      body: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
          ${data.materi
            .slice(0, 6)
            .map(
              (m, i) => `
            <div class="p-3 rounded-xl border ${m === state.topikMateri ? "bg-[#365B8C] text-white border-[#365B8C] font-bold" : "bg-white text-stone-900 border-stone-200"} text-xs sm:text-sm flex items-center gap-2.5">
              <span class="w-6 h-6 rounded-lg ${m === state.topikMateri ? "bg-white/20 text-white" : "bg-[#FAF7F2] text-[#365B8C]"} font-extrabold text-xs flex items-center justify-center shrink-0">${i + 1}</span>
              <span>${escapeHtml(m)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `,
    },
    {
      tag: "Aktivitas Kelas",
      title: `Alur Belajar (${state.modelBelajar})`,
      subtitle: state.bermakna,
      accent: "bg-[#D96B43]",
      body: `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          <div class="p-3.5 rounded-2xl bg-white border border-stone-200">
            <div class="text-xs font-extrabold text-[#365B8C] mb-1">1. Pendahuluan</div>
            <p class="text-[11px] sm:text-xs text-stone-700 line-clamp-5">${escapeHtml(state.pendahuluan)}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-orange-50/70 border border-[#D96B43]/30">
            <div class="text-xs font-extrabold text-[#D96B43] mb-1">2. Kegiatan Inti</div>
            <p class="text-[11px] sm:text-xs text-stone-900 line-clamp-5">${escapeHtml(state.inti)}</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-white border border-stone-200">
            <div class="text-xs font-extrabold text-[#3D7A68] mb-1">3. Penutup & Refleksi</div>
            <p class="text-[11px] sm:text-xs text-stone-700 line-clamp-5">${escapeHtml(state.penutup)}</p>
          </div>
        </div>
      `,
    },
    {
      tag: "Pilihan Karya & Dukungan Belajar",
      title: "Belajar Sesuai Gaya & Minatmu",
      subtitle: "Pembelajaran Berdiferensiasi & 8 Dimensi Profil Lulusan",
      accent: "bg-[#3D7A68]",
      body: `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
          <div class="p-3 rounded-xl bg-white border border-stone-200">
            <div class="text-xs font-bold text-[#365B8C]">📚 Sumber Belajar (Konten)</div>
            <p class="text-[11px] text-stone-600 mt-1">${escapeHtml(state.difKonten)}</p>
          </div>
          <div class="p-3 rounded-xl bg-white border border-stone-200">
            <div class="text-xs font-bold text-[#3D7A68]">⚙️ Cara Eksplorasi (Proses)</div>
            <p class="text-[11px] text-stone-600 mt-1">${escapeHtml(state.difProses)}</p>
          </div>
          <div class="p-3 rounded-xl bg-white border border-stone-200">
            <div class="text-xs font-bold text-[#D96B43]">🎨 Unjuk Karya (Produk)</div>
            <p class="text-[11px] text-stone-600 mt-1">${escapeHtml(state.difProduk)}</p>
          </div>
        </div>
      `,
    },
    {
      tag: "Evaluasi & Refleksi",
      title: "Tantangan & Refleksi Akhir",
      subtitle: "Menumbuhkan Pembelajaran Berkesadaran, Bermakna, dan Menggembirakan",
      accent: "bg-[#E2A83B]",
      body: `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
          <div class="p-4 rounded-2xl bg-white border border-stone-200">
            <div class="text-xs font-extrabold text-[#365B8C] mb-1">📝 Tantangan Karya (Asesmen)</div>
            <p class="text-xs text-stone-700 leading-relaxed">${escapeHtml(state.asesmenSumatif)}</p>
          </div>
          <div class="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
            <div class="text-xs font-extrabold text-[#3D7A68] mb-1">🌱 Refleksi Diri</div>
            <p class="text-xs text-stone-700 leading-relaxed">${escapeHtml(state.refleksi)}</p>
          </div>
        </div>
      `,
    },
  ];
}

export function buildStandaloneDeckHtml(state: ModuleState): string {
  const slides = buildSlidesDataHtml(state);
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8"><title>Slide Ajar - ${escapeHtml(state.mapel)}</title>
<script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-stone-900 text-stone-900 min-h-screen flex flex-col items-center justify-center p-6">
  <div id="deck" class="w-full max-w-5xl aspect-video bg-[#FAF7F2] rounded-3xl p-10 flex flex-col justify-between shadow-2xl"></div>
  <div class="mt-5 flex gap-4">
    <button onclick="move(-1)" class="px-5 py-2.5 rounded-xl bg-white text-stone-900 font-bold">← Sebelumnya</button>
    <span id="num" class="text-white font-bold self-center"></span>
    <button onclick="move(1)" class="px-5 py-2.5 rounded-xl bg-orange-600 text-white font-bold">Berikutnya →</button>
  </div>
  <script>
    const slides = ${JSON.stringify(slides)};
    let idx = 0;
    function render() {
      const s = slides[idx];
      document.getElementById('deck').innerHTML = \`
        <div class="flex justify-between items-center">
          <span class="px-3 py-1 rounded-full text-xs font-bold text-white \${s.accent}">\${s.tag}</span>
          <span class="text-xs font-bold text-stone-400">BSKAP No. 046/H/KR/2025</span>
        </div>
        <div>
          <h1 class="text-3xl font-extrabold text-stone-900">\${s.title}</h1>
          <p class="text-sm text-stone-500 mt-1">\${s.subtitle}</p>
          \${s.body}
        </div>
        <div class="text-xs text-stone-400 border-t pt-2 flex justify-between">
          <span>${escapeHtml(state.sekolah)}</span><span>${escapeHtml(state.penyusun)}</span>
        </div>\`;
      document.getElementById('num').textContent = (idx + 1) + ' / ' + slides.length;
    }
    function move(d) { idx = (idx + d + slides.length) % slides.length; render(); }
    document.addEventListener('keydown', e => { if(e.key==='ArrowRight') move(1); if(e.key==='ArrowLeft') move(-1); });
    render();
  </script>
</body></html>`;
}
