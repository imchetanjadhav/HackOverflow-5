"use client";

import { useState } from "react";
import type { FaqItem } from "@/config/event";

interface AccordionProps {
  items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div
            key={item.id}
            className="hud-panel border border-white/15 transition-colors hover:border-[var(--cyan)]"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-sm font-bold tracking-wide text-[var(--text)]"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-display text-lg text-[var(--cyan)]"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-white/10 px-6 py-4 text-sm text-[var(--muted)]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
