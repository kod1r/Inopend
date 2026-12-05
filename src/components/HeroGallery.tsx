import type { PresetKey } from "../types/module";

interface HeroGalleryProps {
  onStartWizard: () => void;
  onLoadPreset: (preset: PresetKey) => void;
}

export function HeroGallery({ onStartWizard, onLoadPreset }: HeroGalleryProps) {
  return (
    <section
      id="hero-section"
      className="no-print border-b border-stone-200/80 bg-gradient-to-b from-cream via-[#F6F1E7] to-cream pt-8 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-stone-200 shadow-xs text-xs font-semibold text-terracotta">
              <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse" />
              Selaras Keputusan Kepala BSKAP No. 046/H/KR/2025
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-ink leading-[1.15] text-balance">
              Susun Modul Ajar &amp; Slide Kelas dalam{" "}
              <span className="font-serif italic font-semibold text-terracotta">
                4 Langkah Praktis
              </span>
              .
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
              Dilengkapi database resmi Capaian Pembelajaran (CP), Elemen, dan Pokok Materi untuk
              jenjang <strong>PAUD, SD/MI, SMP/MTs, hingga SMA/MA</strong>, lengkap dengan 8 Dimensi
              Profil Lulusan &amp; Pembelajaran Mendalam.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartWizard}
                className="px-5 py-3 rounded-2xl bg-terracotta hover:bg-[#c55b35] text-white font-bold text-sm shadow-md shadow-terracotta/20 transition flex items-center gap-2 cursor-pointer"
              >
                <span>Mulai Susun Modul</span>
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
              <div className="text-xs text-stone-500">
                atau pilih template polaroid di samping →
              </div>
            </div>
          </div>

          {/* Right Polaroid Gallery (Preset Examples) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-4">
              {/* Polaroid 1: PAUD */}
              <button
                type="button"
                onClick={() => onLoadPreset("paud")}
                className="polaroid-frame rounded-xl text-left relative rotate-[-2deg] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta"
              >
                <div className="tape-strip" />
                <div className="aspect-square rounded-lg bg-[#FDF0D5] flex items-center justify-center p-3 overflow-hidden border border-amber-200/60">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="52" r="28" fill="#F4A261" opacity="0.25" />
                    <polygon points="50,18 65,45 35,45" fill="#E76F51" />
                    <rect x="32" y="47" width="36" height="32" rx="6" fill="#2A9D8F" />
                    <circle cx="43" cy="60" r="3" fill="#FFF" />
                    <circle cx="57" cy="60" r="3" fill="#FFF" />
                    <path
                      d="M44 68 Q50 74 56 68"
                      stroke="#FFF"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="24" cy="28" r="5" fill="#E9C46A" />
                    <circle cx="78" cy="34" r="4" fill="#E76F51" />
                  </svg>
                </div>
                <div className="mt-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                    PAUD • Fondasi
                  </span>
                  <p className="font-hand text-lg font-bold text-ink leading-tight mt-1 group-hover:text-terracotta transition">
                    Eksplorasi Alam &amp; Sains
                  </p>
                </div>
              </button>

              {/* Polaroid 2: SD */}
              <button
                type="button"
                onClick={() => onLoadPreset("sd")}
                className="polaroid-frame rounded-xl text-left relative rotate-[1.8deg] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta"
              >
                <div className="tape-strip" style={{ background: "rgba(61, 122, 104, 0.35)" }} />
                <div className="aspect-square rounded-lg bg-[#E6F4EA] flex items-center justify-center p-3 overflow-hidden border border-emerald-200/60">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <path
                      d="M50 82 V45"
                      stroke="#3D7A68"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 62 C32 62 28 45 45 45 C48 45 50 52 50 62 Z"
                      fill="#52B788"
                    />
                    <path
                      d="M50 52 C68 52 72 35 55 35 C52 35 50 42 50 52 Z"
                      fill="#40916C"
                    />
                    <circle cx="50" cy="24" r="10" fill="#E2A83B" />
                    <ellipse cx="50" cy="83" rx="22" ry="5" fill="#B7E4C7" />
                  </svg>
                </div>
                <div className="mt-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded">
                    SD • Fase B
                  </span>
                  <p className="font-hand text-lg font-bold text-ink leading-tight mt-1 group-hover:text-terracotta transition">
                    IPAS: Siklus Hidup &amp; Energi
                  </p>
                </div>
              </button>

              {/* Polaroid 3: SMP */}
              <button
                type="button"
                onClick={() => onLoadPreset("smp")}
                className="polaroid-frame rounded-xl text-left relative rotate-[-1.5deg] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta"
              >
                <div className="tape-strip" style={{ background: "rgba(54, 91, 140, 0.32)" }} />
                <div className="aspect-square rounded-lg bg-[#E8F0FE] flex items-center justify-center p-3 overflow-hidden border border-blue-200/60">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <rect x="22" y="25" width="56" height="40" rx="6" fill="#365B8C" />
                    <rect x="27" y="30" width="46" height="30" rx="3" fill="#DBEAFE" />
                    <path
                      d="M35 48 L44 39 L51 45 L63 34"
                      stroke="#D96B43"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M16 70 H84 L78 77 H22 Z" fill="#64748B" />
                  </svg>
                </div>
                <div className="mt-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800 bg-blue-100 px-1.5 py-0.5 rounded">
                    SMP • Fase D
                  </span>
                  <p className="font-hand text-lg font-bold text-ink leading-tight mt-1 group-hover:text-terracotta transition">
                    Informatika: Berpikir Komputasional
                  </p>
                </div>
              </button>

              {/* Polaroid 4: SMA */}
              <button
                type="button"
                onClick={() => onLoadPreset("sma")}
                className="polaroid-frame rounded-xl text-left relative rotate-[2.2deg] group cursor-pointer focus:outline-none focus:ring-2 focus:ring-terracotta"
              >
                <div className="tape-strip" style={{ background: "rgba(217, 107, 67, 0.35)" }} />
                <div className="aspect-square rounded-lg bg-[#FCECE8] flex items-center justify-center p-3 overflow-hidden border border-orange-200/60">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="34"
                      ry="13"
                      transform="rotate(30 50 50)"
                      fill="none"
                      stroke="#D96B43"
                      strokeWidth="2.5"
                    />
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="34"
                      ry="13"
                      transform="rotate(-30 50 50)"
                      fill="none"
                      stroke="#365B8C"
                      strokeWidth="2.5"
                    />
                    <ellipse
                      cx="50"
                      cy="50"
                      rx="34"
                      ry="13"
                      transform="rotate(90 50 50)"
                      fill="none"
                      stroke="#3D7A68"
                      strokeWidth="2.5"
                    />
                    <circle cx="50" cy="50" r="7" fill="#E2A83B" />
                  </svg>
                </div>
                <div className="mt-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-orange-800 bg-orange-100 px-1.5 py-0.5 rounded">
                    SMA • Fase F
                  </span>
                  <p className="font-hand text-lg font-bold text-ink leading-tight mt-1 group-hover:text-terracotta transition">
                    Fisika: Gelombang &amp; Termodinamika
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
