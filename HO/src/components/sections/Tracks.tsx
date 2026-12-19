import { EVENT_CONFIG } from "@/config/event";
import { Card } from "@/components/ui/Card";

export function Tracks() {
  return (
    <section
      id="tracks"
      aria-labelledby="tracks-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--cyan)] uppercase">
          MISSION 2
        </p>
        <h2
          id="tracks-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          Casing the Joint
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
          Pick your district in {EVENT_CONFIG.fictionalCity} and plan your build around one
          of the core tracks below.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {EVENT_CONFIG.tracks.map((track) => (
            <Card key={track.id} accent={track.accent} className="flex flex-col">
              <span className="font-display text-xs font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
                {track.districtCode}
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[var(--text)]">
                {track.name}
              </h3>
              <p className="mt-3 flex-1 text-sm text-[var(--muted)]">
                {track.description}
              </p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="font-display text-[11px] tracking-widest text-[var(--cyan)] uppercase">
                  Example Target
                </p>
                <p className="mt-1 text-xs text-[var(--text)]">
                  {track.exampleProblem}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
