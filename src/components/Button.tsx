/**
 * Button — Primary interactive element.
 *
 * Implements all variants from DESIGN.md §Components/Buttons:
 *  - primary:      white pill on dark canvas (primary CTA)
 *  - secondary:    charcoal pill (secondary navigation actions)
 *  - translucent:  lifted surface pill (used on gradient/busy backgrounds)
 *  - icon:         40px circle (button-icon-circular spec)
 *  - ghost:        text-only with underline animation (editorial inline links)
 *
 * All CTAs are pill-shaped (rounded-pill) per DESIGN.md anti-pattern rule:
 * "Don't square off CTAs — pill or full circle is the brand vocabulary."
 */

import React from "react";

// ─── Variant Definitions ──────────────────────────────────────────────────────
// Extracted to a const to satisfy AGENTS.md "no magic numbers" rule.

const BASE_STYLE =
  "inline-flex items-center justify-center gap-xs font-heading font-medium " +
  "text-button leading-none select-none cursor-pointer " +
  "transition-all duration-[200ms] ease-expo-out " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue/50 " +
  "active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none";

const BUTTON_VARIANTS = {
  /** White pill — primary CTA. Black text on white. */
  primary:
    "bg-primary text-on-primary rounded-pill px-md py-[10px] " +
    "hover:bg-primary/90 hover:shadow-[0_4px_20px_rgba(255,255,255,0.12)]",

  /** Charcoal pill — secondary navigation / sign-in. */
  secondary:
    "bg-surface-1 text-ink rounded-pill px-md py-[10px] " +
    "border border-hairline " +
    "hover:bg-surface-2 hover:border-hairline-soft",

  /** Translucent pill — on gradient/busy backgrounds. */
  translucent:
    "bg-surface-2/80 text-ink rounded-xxl px-md py-[8px] " +
    "border border-hairline/50 backdrop-blur-xs " +
    "hover:bg-surface-2 hover:border-hairline",

  /** 40px circle icon button — per button-icon-circular spec. */
  icon:
    "bg-surface-1 text-ink rounded-full w-[40px] h-[40px] shrink-0 " +
    "border border-hairline p-0 " +
    "hover:bg-surface-2 hover:border-hairline-soft",

  /** Ghost — editorial inline link style with underline on hover. */
  ghost:
    "bg-transparent text-ink-muted rounded-none px-0 py-0 " +
    "hover:text-ink underline-offset-4 hover:underline " +
    "transition-colors",
} as const;

type ButtonVariant = keyof typeof BUTTON_VARIANTS;

// ─── Component Props ──────────────────────────────────────────────────────────
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children?: React.ReactNode;
  className?: string;
  /** Renders as full-width block button. */
  fullWidth?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────
export const Button: React.FC<ButtonProps> = ({
  variant   = "primary",
  children,
  className = "",
  fullWidth = false,
  type      = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      className={[
        BASE_STYLE,
        BUTTON_VARIANTS[variant],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
};

export { BUTTON_VARIANTS };
export type { ButtonVariant };
