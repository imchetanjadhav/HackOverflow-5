import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-[var(--pink)] text-white border border-[var(--pink)] hover:bg-[#e0247f] shadow-[0_0_20px_rgba(255,46,147,0.35)]",
  secondary:
    "bg-transparent text-[var(--cyan)] border border-[var(--cyan)] hover:bg-[rgba(25,227,255,0.12)]",
  ghost:
    "bg-transparent text-[var(--text)] border border-white/15 hover:border-[var(--purple)] hover:bg-[rgba(138,63,252,0.12)]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-xs font-bold tracking-widest uppercase transition-colors duration-200 rounded-sm";

export function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`.trim();

  if (typeof props.href === "string") {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
