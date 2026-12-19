import { EVENT_CONFIG } from "@/config/event";
import { Card } from "@/components/ui/Card";

export function Timeline() {
  return (
    <section
      id="timeline"
      aria-labelledby="timeline-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--purple)] uppercase">
          MISSION 3
        </p>
        <h2
          id="timeline-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          The Heist
        </h2>

        <div className="mt-8 grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-widest text-[var(--cyan)] uppercase">
              Operation Schedule
            </h3>
            <ol className="mt-4 space-y-4">
              {EVENT_CONFIG.schedule.map((item) => (
                <li key={item.id}>
                  <Card accent="purple" className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold tracking-widest text-[var(--pink)] uppercase">
                        {item.day}
                      </span>
                      <span className="font-display text-xs tabular-nums text-[var(--cyan)]">
                        {item.time}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-bold text-[var(--text)]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {item.description}
                    </p>
                  </Card>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
              Fixers &amp; Mentors
            </h3>
            <div className="mt-4 space-y-4">
              {EVENT_CONFIG.mentors.map((mentor) => (
                <Card key={mentor.id} accent="orange" className="flex items-center gap-4 p-5">
                  <div
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-[var(--bg)] font-display text-xs text-[var(--muted)]"
                  >
                    {mentor.photo === "[PHOTO]" ? "IMG" : mentor.photo}
                  </div>
                  <div>
                    <h4 className="font-display text-base font-bold text-[var(--text)]">
                      {mentor.name}
                    </h4>
                    <p className="text-xs text-[var(--cyan)]">{mentor.title}</p>
                    <p className="text-xs text-[var(--muted)]">{mentor.company}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
