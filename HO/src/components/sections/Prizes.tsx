import { EVENT_CONFIG } from "@/config/event";
import { Card } from "@/components/ui/Card";

export function Prizes() {
  return (
    <section
      id="prizes"
      aria-labelledby="prizes-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--pink)] uppercase">
          FINAL MISSION
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="prizes-heading"
            className="font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
          >
            The Big Score
          </h2>
          <p className="font-display text-lg font-bold text-[var(--sunset-orange)]">
            Total Prize Pool: {EVENT_CONFIG.totalPrizePool}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {EVENT_CONFIG.prizes.map((prize, index) => (
            <Card
              key={prize.id}
              accent={index === 0 ? "pink" : index === 1 ? "cyan" : "purple"}
            >
              <p className="font-display text-xs font-bold tracking-widest text-[var(--muted)] uppercase">
                {prize.place}
              </p>
              <p className="mt-2 font-display text-2xl font-black text-[var(--text)]">
                {prize.amount}
              </p>
              <p className="mt-2 text-sm text-[var(--muted)]">{prize.extras}</p>
            </Card>
          ))}
        </div>

        <Card accent="orange" className="mt-6">
          <h3 className="font-display text-sm font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
            Special Category Prizes
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            {EVENT_CONFIG.specialPrizes.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </Card>

        <div className="mt-12">
          <h3 className="font-display text-sm font-bold tracking-widest text-[var(--cyan)] uppercase">
            Panel of Judges
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_CONFIG.judges.map((judge) => (
              <Card key={judge.id} accent="cyan" className="flex items-center gap-4 p-5">
                <div
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-[var(--bg)] font-display text-xs text-[var(--muted)]"
                >
                  {judge.photo === "[PHOTO]" ? "IMG" : judge.photo}
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[var(--text)]">
                    {judge.name}
                  </h4>
                  <p className="text-xs text-[var(--cyan)]">{judge.title}</p>
                  <p className="text-xs text-[var(--muted)]">{judge.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
