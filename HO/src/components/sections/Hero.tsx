import { EVENT_CONFIG } from "@/config/event";
import { Button } from "@/components/ui/Button";
import { WantedStars } from "@/components/ui/WantedStars";

export function Hero() {
  return (
    <section
      id="prologue"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="scanlines pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="hud-panel max-w-4xl p-6 sm:p-10">
          <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--cyan)] uppercase">
            PROLOGUE // Welcome to {EVENT_CONFIG.fictionalCity}
          </p>

          <h1
            id="hero-heading"
            className="neon-title mt-4 font-display text-4xl font-black tracking-tight text-[var(--text)] uppercase sm:text-6xl lg:text-7xl"
          >
            {EVENT_CONFIG.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-[var(--muted)] sm:text-xl">
            {EVENT_CONFIG.tagline}
          </p>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-4 sm:grid-cols-4">
            <div>
              <dt className="font-display text-[11px] tracking-widest text-[var(--muted)] uppercase">
                Dates
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {EVENT_CONFIG.dates}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[11px] tracking-widest text-[var(--muted)] uppercase">
                Duration
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {EVENT_CONFIG.duration}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[11px] tracking-widest text-[var(--muted)] uppercase">
                Mode
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {EVENT_CONFIG.mode}
              </dd>
            </div>
            <div>
              <dt className="font-display text-[11px] tracking-widest text-[var(--muted)] uppercase">
                Venue
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text)]">
                {EVENT_CONFIG.venue}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <WantedStars />

            <div className="flex flex-wrap items-center gap-4">
              <Button
                href={EVENT_CONFIG.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Start Mission
              </Button>
              <Button href="#tracks" variant="secondary">
                Explore Districts
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
