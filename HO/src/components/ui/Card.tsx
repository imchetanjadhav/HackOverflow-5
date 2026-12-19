import type { HTMLAttributes, ReactNode } from "react";

export type CardAccent = "pink" | "cyan" | "purple" | "orange";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  accent?: CardAccent;
  children: ReactNode;
}

const ACCENT_BORDER: Record<CardAccent, string> = {
  pink: "border-[rgba(255,46,147,0.35)] hover:border-[var(--pink)] focus-within:border-[var(--pink)]",
  cyan: "border-[rgba(25,227,255,0.3)] hover:border-[var(--cyan)] focus-within:border-[var(--cyan)]",
  purple:
    "border-[rgba(138,63,252,0.35)] hover:border-[var(--purple)] focus-within:border-[var(--purple)]",
  orange:
    "border-[rgba(255,138,61,0.35)] hover:border-[var(--sunset-orange)] focus-within:border-[var(--sunset-orange)]",
};

export function Card({
  accent = "cyan",
  className = "",
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={`hud-panel p-6 transition-colors duration-200 ${ACCENT_BORDER[accent]} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}
