import { EVENT_CONFIG } from "@/config/event";

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-black tracking-wider text-[var(--text)] uppercase">
              {EVENT_CONFIG.name}
            </p>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Organized by {EVENT_CONFIG.organizers} · {EVENT_CONFIG.venue}
            </p>
            <p className="mt-3 text-sm text-[var(--text)]">
              Contact:{" "}
              <a
                href={`mailto:${EVENT_CONFIG.contactEmail}`}
                className="text-[var(--cyan)] underline-offset-4 hover:underline"
              >
                {EVENT_CONFIG.contactEmail}
              </a>
            </p>
          </div>

          <div>
            <h2 className="font-display text-xs font-bold tracking-widest text-[var(--pink)] uppercase">
              Comms Channels
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {EVENT_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] transition-colors hover:text-[var(--cyan)]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xs font-bold tracking-widest text-[var(--sunset-orange)] uppercase">
              Credits &amp; Licenses
            </h2>
            <p className="mt-3 text-sm text-[var(--muted)]">
              Typography: Orbitron &amp; Inter (SIL OFL 1.1). All third-party asset
              licenses are tracked in{" "}
              <code className="text-[var(--text)]">docs/ASSETS.md</code>.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-[var(--muted)]">
          <p>{EVENT_CONFIG.legalDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
