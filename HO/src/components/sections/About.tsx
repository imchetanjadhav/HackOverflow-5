import { EVENT_CONFIG } from "@/config/event";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--pink)] uppercase">
          MISSION 1
        </p>
        <h2
          id="about-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          Assemble the Crew
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card accent="cyan" className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold text-[var(--cyan)] uppercase">
              Mission Briefing
            </h3>
            <p className="mt-3 text-base text-[var(--text)]">
              {EVENT_CONFIG.about.summary}
            </p>
            <p className="mt-4 text-sm text-[var(--muted)]">
              <strong className="text-[var(--text)]">Eligibility: </strong>
              {EVENT_CONFIG.about.eligibility}
            </p>

            <h4 className="mt-6 font-display text-xs font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
              Crew Rules
            </h4>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
              {EVENT_CONFIG.about.rules.map((rule, index) => (
                <li key={index}>{rule}</li>
              ))}
            </ul>
          </Card>

          <Card accent="pink" className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="font-display text-xs tracking-widest text-[var(--muted)] uppercase">
                  Team Size
                </p>
                <p className="mt-1 font-display text-2xl font-black text-[var(--text)]">
                  {EVENT_CONFIG.teamSize} Builders
                </p>
              </div>
              <div>
                <p className="font-display text-xs tracking-widest text-[var(--muted)] uppercase">
                  Registration Deadline
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[var(--pink)]">
                  {EVENT_CONFIG.registrationDeadline}
                </p>
              </div>
              <div>
                <p className="font-display text-xs tracking-widest text-[var(--muted)] uppercase">
                  Organizers
                </p>
                <p className="mt-1 text-sm text-[var(--text)]">
                  {EVENT_CONFIG.organizers}
                </p>
              </div>
            </div>

            <Button
              href={EVENT_CONFIG.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full"
            >
              Register Crew
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
