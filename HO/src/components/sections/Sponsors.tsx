import { EVENT_CONFIG } from "@/config/event";
import { Card } from "@/components/ui/Card";

export function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--purple)] uppercase">
          SPONSORS
        </p>
        <h2
          id="sponsors-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          The Backers
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EVENT_CONFIG.sponsors.map((sponsor) => (
            <Card key={sponsor.id} accent="purple" className="flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-sm border border-[var(--cyan)] px-2 py-0.5 font-display text-[10px] font-bold tracking-widest text-[var(--cyan)] uppercase">
                  {sponsor.tier} Tier
                </span>
                <div className="mt-4 flex h-20 items-center justify-center rounded-sm border border-white/15 bg-white/5 px-4">
                  <span className="font-display text-sm font-bold text-[var(--text)]">
                    {sponsor.logo}
                  </span>
                </div>
              </div>
              <p className="mt-4 font-display text-base font-bold text-[var(--text)]">
                {sponsor.name}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
