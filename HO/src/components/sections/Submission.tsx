import { EVENT_CONFIG } from "@/config/event";
import { Card } from "@/components/ui/Card";

export function Submission() {
  return (
    <section
      id="submission"
      aria-labelledby="submission-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--cyan)] uppercase">
          MISSION 4
        </p>
        <h2
          id="submission-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          The Getaway
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Card accent="cyan">
            <h3 className="font-display text-lg font-bold text-[var(--cyan)] uppercase">
              Submission Guidelines
            </h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-[var(--muted)]">
              {EVENT_CONFIG.submission.guidelines.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card accent="pink">
            <h3 className="font-display text-lg font-bold text-[var(--pink)] uppercase">
              Judging Criteria
            </h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm text-[var(--muted)]">
              {EVENT_CONFIG.submission.judgingCriteria.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
