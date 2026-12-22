"use client";

export function Hero() {
  return (
    <section className="px-4 pt-12 pb-8 md:pt-16 md:pb-10">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Memorial Video Studio
        </div>

        <h1 className="mt-5 font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-charcoal leading-[1.08] tracking-tight text-balance">
          Honor a life with a timeless video tribute.
        </h1>

        <p className="mx-auto mt-4 max-w-xl text-base md:text-lg text-stone leading-relaxed text-balance">
          Turn cherished photographs into a dignified, music-synced Celebration
          of Life reel in minutes. Preview it free before you ever pay.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-stone">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold" /> No account required
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold" /> Watermarked preview free
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-gold" /> Ready in under 2 minutes
          </span>
        </div>
      </div>
    </section>
  );
}