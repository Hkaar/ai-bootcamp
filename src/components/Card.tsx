/**
 * Card — Surface container component.
 *
 * Implements all card patterns from DESIGN.md §Components/Cards:
 *  - surface-1:        elevation 1 charcoal card (default)
 *  - surface-2:        elevation 2 featured card
 *  - gradient-violet:  gradient-spotlight-card — violet (most common)
 *  - gradient-magenta: gradient-spotlight-card — magenta
 *  - gradient-orange:  gradient-spotlight-card — sunset orange
 *  - gradient-coral:   gradient-spotlight-card — coral pink
 *
 * DESIGN.md rule: gradient spotlight cards use rounded-xxl (30px), surface
 * cards use rounded-xl (20px). Cards are NOT section backgrounds.
 *
 * Gradient backgrounds are defined in globals.css @layer components so they
 * work as Tailwind utility classes without any inline styles.
 */

import React from "react";

// ─── Variant Map ──────────────────────────────────────────────────────────────
// Base styles are split from variant so className merging doesn't duplicate them.

const CARD_BASE = "relative overflow-hidden transition-all duration-300";

const CARD_BORDER = "border border-hairline";

const CARD_VARIANTS = {
  // ── Surface cards (elevation 1 & 2) ────────────────────────────────────────
  "surface-1":
    `${CARD_BORDER} bg-surface-1 text-ink rounded-xl p-lg ` +
    "hover:border-hairline-soft hover:shadow-depth-2",

  "surface-2":
    `${CARD_BORDER} bg-surface-2 text-ink rounded-xl p-lg ` +
    "hover:border-hairline hover:shadow-depth-2",

  // ── Gradient spotlight cards (Framer signature) ─────────────────────────────
  // background class defined in globals.css @layer components
  "gradient-violet":  "bg-spotlight-violet  text-ink rounded-xxl p-xl",
  "gradient-magenta": "bg-spotlight-magenta text-ink rounded-xxl p-xl",
  "gradient-orange":  "bg-spotlight-orange  text-ink rounded-xxl p-xl",
  "gradient-coral":   "bg-spotlight-coral   text-ink rounded-xxl p-xl",
} as const;

type CardVariant = keyof typeof CARD_VARIANTS;

// ─── Padding Override ─────────────────────────────────────────────────────────
// Some callers need zero padding (e.g. image-bleed cards). Use className="p-0".

// ─── Component Props ──────────────────────────────────────────────────────────
interface CardProps {
  /** Visual variant. Default: "surface-1". */
  variant?: CardVariant;
  children?: React.ReactNode;
  className?: string;
  /** Renders as a clickable article element for project cards. */
  as?: "div" | "article" | "section" | "li";
  onClick?: React.MouseEventHandler;
  id?: string;
  role?: string;
  "aria-label"?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────
export const Card: React.FC<CardProps> = ({
  variant   = "surface-1",
  children,
  className = "",
  as: Tag   = "div",
  ...props
}) => {
  return (
    <Tag
      className={[CARD_BASE, CARD_VARIANTS[variant], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {/* Content layer — sits above any decorative pseudo-elements */}
      <div className="relative z-10 h-full">{children}</div>
    </Tag>
  );
};

export { CARD_VARIANTS };
export type { CardVariant };
