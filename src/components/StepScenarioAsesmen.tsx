import { MODEL_BELAJAR_OPTIONS } from "../data/curriculum";
import type { ModuleState } from "../types/module";

interface StepScenarioAsesmenProps {
  state: ModuleState;
  onUpdateField: <K extends keyof ModuleState>(key: K, value: ModuleState[K]) => void;
  onChangeModelAndGenerate: (model: string) => void;
  onRegenerateScenario: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function StepScenarioAsesmen({
  state,
  onUpdateField,
  onChangeModelAndGenerate,
  onRegenerateScenario,
  onPrev,
  onNext,
}: StepScenarioAsesmenProps) {
  return (
    <section id="panel-step-3" className="step-panel space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Langkah Kegiatan Pembelajaran */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
                Bagian D • Pengalaman Belajar
              </span>
              <h2 className="text-xl font-extrabold text-ink mt-0.5">
                Skenario &amp; Langkah Pembelajaran
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <select
                id="select-model-belajar"
                value={state.modelBelajar}
                onChange={(e) => onChangeModelAndGenerate(e.target.value)}
                className="rounded-xl border border-stone-300 bg-cream px-3 py-1.5 text-xs font-bold text-ink outline-none"
                aria-label="Model Pembelajaran"
              >
                {MODEL_BELAJAR_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === "Pedagogi Genre (Literasi)"
                      ? "Model: Pedagogi Genre"
                      : `Model: ${opt}`}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onRegenerateScenario}
                className="px-3 py-1.5 rounded-xl bg-sage/15 text-sage hover:bg-sage/25 text-xs font-bold transition cursor-pointer whitespace-nowrap"
              >
                ✨ Susun Ulang
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="input-pendahuluan"
              className="flex items-center justify-between text-xs font-bold text-stone-700 mb-1.5"
            >
              <span>1. Kegiatan Pendahuluan (Berkesadaran &amp; Apersepsi)</span>
              <span className="text-[11px] font-normal text-stone-400">± 15% Alokasi Waktu</span>
            </label>
            <textarea
              id="input-pendahuluan"
              rows={3}
              value={state.pendahuluan}
              onChange={(e) => onUpdateField("pendahuluan", e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm leading-relaxed focus:border-terracotta outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="input-inti"
              className="flex items-center justify-between text-xs font-bold text-stone-700 mb-1.5"
            >
              <span>2. Kegiatan Inti (Memahami, Mengaplikasi, Merefleksi)</span>
              <span className="text-[11px] font-normal text-stone-400">± 70% Alokasi Waktu</span>
            </label>
            <textarea
              id="input-inti"
              rows={6}
              value={state.inti}
              onChange={(e) => onUpdateField("inti", e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm leading-relaxed focus:border-terracotta outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="input-penutup"
              className="flex items-center justify-between text-xs font-bold text-stone-700 mb-1.5"
            >
              <span>3. Kegiatan Penutup (Penguatan &amp; Tindak Lanjut)</span>
              <span className="text-[11px] font-normal text-stone-400">± 15% Alokasi Waktu</span>
            </label>
            <textarea
              id="input-penutup"
              rows={3}
              value={state.penutup}
              onChange={(e) => onUpdateField("penutup", e.target.value)}
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm leading-relaxed focus:border-terracotta outline-none"
            />
          </div>
        </div>

        {/* Right Column: Asesmen & Refleksi */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200/90 shadow-card flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="border-b border-stone-100 pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-cobalt">
                Bagian E • Evaluasi &amp; Tindak Lanjut
              </span>
              <h2 className="text-xl font-extrabold text-ink mt-0.5">Asesmen &amp; Refleksi</h2>
            </div>

            <div>
              <label
                htmlFor="input-asesmen-awal"
                className="block text-xs font-bold text-stone-700 mb-1"
              >
                Asesmen Awal (Diagnostik Kognitif &amp; Non-Kognitif)
              </label>
              <textarea
                id="input-asesmen-awal"
                rows={2}
                value={state.asesmenAwal}
                onChange={(e) => onUpdateField("asesmenAwal", e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-cobalt outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-asesmen-formatif"
                className="block text-xs font-bold text-stone-700 mb-1"
              >
                Asesmen Formatif (Proses &amp; Observasi)
              </label>
              <textarea
                id="input-asesmen-formatif"
                rows={2}
                value={state.asesmenFormatif}
                onChange={(e) => onUpdateField("asesmenFormatif", e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-cobalt outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-asesmen-sumatif"
                className="block text-xs font-bold text-stone-700 mb-1"
              >
                Asesmen Sumatif (Ketercapaian TP)
              </label>
              <textarea
                id="input-asesmen-sumatif"
                rows={2}
                value={state.asesmenSumatif}
                onChange={(e) => onUpdateField("asesmenSumatif", e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-cobalt outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-refleksi"
                className="block text-xs font-bold text-stone-700 mb-1"
              >
                Refleksi Murid &amp; Pendidik
              </label>
              <textarea
                id="input-refleksi"
                rows={2}
                value={state.refleksi}
                onChange={(e) => onUpdateField("refleksi", e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-cobalt outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="input-sarpras"
                className="block text-xs font-bold text-stone-700 mb-1"
              >
                Sarana, Prasarana &amp; Sumber Belajar
              </label>
              <input
                type="text"
                id="input-sarpras"
                value={state.sarpras}
                onChange={(e) => onUpdateField("sarpras", e.target.value)}
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-cobalt outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onPrev}
              className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 font-semibold text-sm hover:bg-stone-100 transition cursor-pointer whitespace-nowrap"
            >
              ← Kembali
            </button>
            <button
              type="button"
              onClick={onNext}
              className="px-5 py-2.5 rounded-xl bg-terracotta hover:bg-[#c55b35] text-white font-bold text-sm shadow-sm transition flex items-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Lihat Pratinjau &amp; Ekspor</span>
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
