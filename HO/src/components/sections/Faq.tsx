import { EVENT_CONFIG } from "@/config/event";
import { Accordion } from "@/components/ui/Accordion";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <p className="font-display text-xs font-bold tracking-[0.2em] text-[var(--cyan)] uppercase">
          FAQ
        </p>
        <h2
          id="faq-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--text)] uppercase sm:text-4xl"
        >
          Intel
        </h2>

        <div className="mt-8">
          <Accordion items={EVENT_CONFIG.faq} />
        </div>
      </div>
    </section>
  );
}
