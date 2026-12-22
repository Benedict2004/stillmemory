"use client";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-hairline/80 bg-alabaster/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* StillMemory Logo — Concept 01: The Eternal Spark */}
        <a href="/" className="flex items-center gap-3 group">
          <svg
            width="30"
            height="30"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="text-gold transition-transform duration-300 group-hover:scale-105"
          >
            {/* Outer cinematic frame */}
            <rect
              x="3"
              y="3"
              width="30"
              height="30"
              rx="2"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            {/* Inner framed mat */}
            <rect
              x="8.5"
              y="8.5"
              width="19"
              height="19"
              rx="1"
              stroke="currentColor"
              strokeWidth="1.25"
            />
            {/* Corner bevel lines */}
            <line x1="3" y1="3" x2="8.5" y2="8.5" stroke="currentColor" strokeWidth="1.25" />
            <line x1="33" y1="3" x2="27.5" y2="8.5" stroke="currentColor" strokeWidth="1.25" />
            <line x1="3" y1="33" x2="8.5" y2="27.5" stroke="currentColor" strokeWidth="1.25" />
            <line x1="33" y1="33" x2="27.5" y2="27.5" stroke="currentColor" strokeWidth="1.25" />
            {/* Central four-point eternal spark */}
            <path
              d="M18 12.2C18.65 15.1 20.9 17.35 23.8 18C20.9 18.65 18.65 20.9 18 23.8C17.35 20.9 15.1 18.65 12.2 18C15.1 17.35 17.35 15.1 18 12.2Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </svg>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-tight text-charcoal">
              Still<span className="text-gold">Memory</span>
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-stone">
              Memorial Video Studio
            </span>
          </div>
        </a>

        <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-1 text-[11px] font-medium text-stone">
          Celebration of Life
        </span>
      </div>
    </header>
  );
}