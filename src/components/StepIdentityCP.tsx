import { CURRICULUM_DB } from "../data/curriculum";
import type { JenjangKey, ModuleState } from "../types/module";
import { getMapelData } from "../utils/moduleLogic";

interface StepIdentityCPProps {
  state: ModuleState;
  onChangeJenjang: (jenjang: JenjangKey) => void;
  onChangeFase: (fase: string) => void;
  onChangeMapel: (mapel: string) => void;
  onUpdateField: <K extends keyof ModuleState>(key: K, value: ModuleState[K]) => void;
  onSelectTopikMateri: (materi: string) => void;
  onNext: () => void;
}

export function StepIdentityCP({
  state,
  onChangeJenjang,
  onChangeFase,
  onChangeMapel,
  onUpdateField,
  onSelectTopikMateri,
  onNext,
}: StepIdentityCPProps) {
  const jenjangEntry = CURRICULUM_DB[state.jenjang];
  const fases = jenjangEntry.fases;
  const faseKeys = Object.keys(fases);
  const currentFase = fases[state.fase] ? state.fase : faseKeys[0];
  const faseEntry = fases[currentFase];
  const mapelKeys = Object.keys(faseEntry.mapel);
  const mapelData = getMapelData(state.jenjang, currentFase, state.mapel);

  return (
    <section id="panel-step-1" className="step-panel space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form: Identitas & Seleksi Kurikulum */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-card space-y-5">
          <div className="border-b border-stone-100 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
              Bagian A • Informasi Umum
            </span>
            <h2 className="text-xl font-extrabold text-ink mt-0.5">
              Identitas Modul &amp; Pemetaan CP
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Pilih Jenjang, Fase, dan Mata Pelajaran untuk memuat CP resmi BSKAP No.
              046/H/KR/2025 secara otomatis.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="select-jenjang"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Jenjang Pendidikan
              </label>
              <select
                id="select-jenjang"
                value={state.jenjang}
                onChange={(e) => onChangeJenjang(e.target.value as JenjangKey)}
                className="w-full rounded-xl border border-stone-300 bg-cream/50 px-3.5 py-2.5 text-sm font-medium focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              >
                {(Object.keys(CURRICULUM_DB) as JenjangKey[]).map((key) => (
                  <option key={key} value={key}>
                    {CURRICULUM_DB[key].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="select-fase"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Fase &amp; Kelas
              </label>
              <select
                id="select-fase"
                value={currentFase}
                onChange={(e) => onChangeFase(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-cream/50 px-3.5 py-2.5 text-sm font-medium focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              >
                {faseKeys.map((key) => (
                  <option key={key} value={key}>
                    {fases[key].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="select-mapel"
              className="block text-xs font-bold text-stone-700 mb-1.5"
            >
              Mata Pelajaran
            </label>
            <select
              id="select-mapel"
              value={state.mapel}
              onChange={(e) => onChangeMapel(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-cream/50 px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
            >
              {mapelKeys.map((key) => (
                <option key={key} value={key}>
                  {key}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label
                htmlFor="input-penyusun"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Nama Penyusun / Guru
              </label>
              <input
                type="text"
                id="input-penyusun"
                value={state.penyusun}
                onChange={(e) => onUpdateField("penyusun", e.target.value)}
                placeholder="Contoh: Rina Kartika, S.Pd."
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="input-sekolah"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Satuan Pendidikan
              </label>
              <input
                type="text"
                id="input-sekolah"
                value={state.sekolah}
                onChange={(e) => onUpdateField("sekolah", e.target.value)}
                placeholder="Contoh: SMA Negeri 3 Bandung"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="input-tahun"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Tahun Ajaran &amp; Semester
              </label>
              <input
                type="text"
                id="input-tahun"
                value={state.tahun}
                onChange={(e) => onUpdateField("tahun", e.target.value)}
                placeholder="2025/2026 • Ganjil"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="input-alokasi"
                className="block text-xs font-bold text-stone-700 mb-1.5"
              >
                Alokasi Waktu
              </label>
              <input
                type="text"
                id="input-alokasi"
                value={state.alokasi}
                onChange={(e) => onUpdateField("alokasi", e.target.value)}
                placeholder="2 JP (2 x 45 Menit)"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-terracotta focus:ring-2 focus:ring-terracotta/20 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Card: Capaian Pembelajaran & Pokok Materi Resmi */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-card flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sage">
                  Dokumen Resmi BSKAP No. 046/H/KR/2025
                </span>
                <h3 id="cp-header-title" className="text-lg sm:text-xl font-extrabold text-ink mt-0.5">
                  {state.mapel} — {faseEntry.label}
                </h3>
              </div>
              <span
                id="cp-lampiran-badge"
                className="px-3 py-1 rounded-full text-xs font-bold bg-sage/10 text-sage border border-sage/20"
              >
                {jenjangEntry.lampiran}
              </span>
            </div>

            {/* Elemen & Rumusan CP List */}
            <div
              id="cp-elements-container"
              className="space-y-3 max-h-[340px] overflow-y-auto pr-1"
            >
              {mapelData.elemen.map((el, idx) => (
                <div
                  key={el.nama}
                  className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 hover:border-sage/40 transition"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded-md bg-sage/15 text-sage font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <h4 className="font-bold text-xs sm:text-sm text-ink">{el.nama}</h4>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed pl-7">{el.cp}</p>
                </div>
              ))}
            </div>

            {/* Pokok-pokok Materi Esensial */}
            <div className="bg-cream rounded-2xl p-4 border border-stone-200/80">
              <div className="flex items-center justify-between mb-2 gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-cobalt flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path d="M9 11l3 3L22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                  Pokok-Pokok Materi Esensial (BSKAP 046/2025)
                </span>
                <span className="text-[11px] text-stone-500">
                  Klik topik untuk pilih fokus materi
                </span>
              </div>
              <div id="step1-materi-chips" className="flex flex-wrap gap-2">
                {mapelData.materi.map((m) => {
                  const active = m === state.topikMateri;
                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onSelectTopikMateri(m)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition text-left cursor-pointer ${
                        active
                          ? "bg-cobalt text-white shadow-xs"
                          : "bg-white text-stone-700 border border-stone-200 hover:border-cobalt/50"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {m}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
            <p className="text-xs text-stone-500">
              Data CP &amp; materi otomatis terbawa ke Langkah 2.
            </p>
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl bg-terracotta hover:bg-[#c55b35] text-white font-bold text-sm shadow-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Lanjut ke Materi &amp; Diferensiasi</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
