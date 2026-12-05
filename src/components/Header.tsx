interface HeaderProps {
  onScrollToTop: () => void;
  onReset: () => void;
  onJumpToPreview: () => void;
}

export function Header({ onScrollToTop, onReset, onJumpToPreview }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 bg-cream/90 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onScrollToTop}
          className="flex items-center gap-3 cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-xl"
        >
          <div className="w-10 h-10 rounded-xl bg-terracotta text-white flex items-center justify-center shadow-sm rotate-[-3deg] shrink-0">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M8 7h6" />
              <path d="M8 11h8" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-ink whitespace-nowrap">
                AjarMikro
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sage/15 text-sage border border-sage/25 whitespace-nowrap">
                BSKAP 046/H/KR/2025
              </span>
            </div>
            <p className="text-xs text-stone-500 hidden sm:block">
              Studio Modul Ajar &amp; Slide Pembelajaran Kurikulum Nasional
            </p>
          </div>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="px-3 py-2 text-xs sm:text-sm font-medium text-stone-600 hover:text-ink hover:bg-stone-200/60 rounded-xl transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            title="Reset Formulir"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span className="hidden md:inline">Reset</span>
          </button>
          <button
            type="button"
            onClick={onJumpToPreview}
            className="px-3.5 py-2 text-xs sm:text-sm font-semibold bg-ink text-white hover:bg-stone-800 rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <svg
              className="w-4 h-4 text-mustard"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span>Pratinjau &amp; Ekspor</span>
          </button>
        </div>
      </div>
    </header>
  );
}
