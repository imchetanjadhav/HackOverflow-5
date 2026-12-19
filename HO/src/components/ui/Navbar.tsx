"use client";

import { useState } from "react";
import { EVENT_CONFIG } from "@/config/event";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { label: "Crew", href: "#about" },
  { label: "Districts", href: "#tracks" },
  { label: "Heist", href: "#timeline" },
  { label: "Stunts", href: "#stunts" },
  { label: "Getaway", href: "#submission" },
  { label: "Score", href: "#prizes" },
  { label: "Backers", href: "#sponsors" },
  { label: "Intel", href: "#faq" },
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[rgba(10,6,20,0.88)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#prologue"
          className="font-display text-sm font-black tracking-widest text-[var(--text)] uppercase sm:text-base"
        >
          <span className="text-[var(--pink)]">//</span> {EVENT_CONFIG.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-display text-xs tracking-wider text-[var(--muted)] uppercase transition-colors hover:text-[var(--cyan)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={EVENT_CONFIG.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="px-4 py-2 text-[11px]"
          >
            Register
          </Button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-white/20 px-3 py-2 font-display text-xs text-[var(--text)] lg:hidden"
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[var(--surface)] px-4 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-sm border border-white/10 px-3 py-2 font-display text-xs tracking-wider text-[var(--text)] uppercase hover:border-[var(--cyan)] hover:text-[var(--cyan)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
