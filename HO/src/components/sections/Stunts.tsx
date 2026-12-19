import { EVENT_CONFIG } from "@/config/event";

export function Stunts() {
  return (
    <section
      id="stunts"
      aria-labelledby="stunts-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--sunset-orange)] uppercase">
          SIDE MISSIONS
        </p>
        <h2
          id="stunts-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          Stunts
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
          High-risk bonus challenges across the weekend. Focus or hover any stunt card to
          inspect the challenge preview.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_CONFIG.stunts.map((stunt, index) => (
            <article
              key={stunt.id}
              tabIndex={0}
              className="hud-panel group flex flex-col justify-between p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--pink)] focus:-translate-y-1 focus:border-[var(--pink)] focus:outline-none"
            >
              <div>
                <div className="flex h-24 items-center justify-center rounded-sm border border-white/10 bg-[rgba(10,6,20,0.85)] transition-colors group-hover:border-[var(--cyan)] group-focus:border-[var(--cyan)]">
                  <span className="font-display text-xs tracking-widest text-[var(--cyan)] uppercase">
                    STUNT 0{index + 1} PREVIEW
                  </span>
                </div>

                <p className="mt-4 font-display text-[11px] font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
                  {stunt.category}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-[var(--text)]">
                  {stunt.name}
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {stunt.description}
                </p>
              </div>

              <div className="mt-5 border-t border-white/10 pt-3">
                <p className="font-display text-[11px] tracking-widest text-[var(--muted)] uppercase">
                  Reward
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[var(--pink)]">
                  {stunt.reward}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
