/**
 * Icon — Standardised lucide-react wrapper.
 *
 * Ensures consistent sizing, stroke width, and aria semantics across
 * all icon usages in the project. Refer to DESIGN.md for icon principles:
 * icons render in `rounded.full` circles at 32–40px for interactive use.
 *
 * Usage:
 *   <Icon name={ArrowRight} />
 *   <Icon name={Github} size="md" className="text-accent-blue" />
 *   <Icon name={Menu} label="Open navigation menu" />   ← accessible title
 */

import React from "react";
import type { LucideProps, LucideIcon } from "lucide-react";

// ─── Size Tokens ──────────────────────────────────────────────────────────────
// Mapped to DESIGN.md spacing / component sizes.
const ICON_SIZES = {
  xs:  12,   // micro labels, inline badges
  sm:  14,   // caption-level inline icons
  md:  16,   // default — body-level buttons and links
  lg:  20,   // headline-level, contact icons
  xl:  24,   // section headers, hero elements
  xxl: 32,   // feature callouts
  "3xl": 40, // circular icon buttons (button-icon-circular spec)
  "4xl": 48, // spotlight cards, decorative
} as const;

type IconSize = keyof typeof ICON_SIZES;

// ─── Stroke Tokens ────────────────────────────────────────────────────────────
const ICON_STROKE = {
  thin:    1.25,
  regular: 1.5,   // default — Lucide's visual weight on dark canvas
  medium:  1.75,
  bold:    2.0,
} as const;

type IconStroke = keyof typeof ICON_STROKE;

// ─── Component Props ──────────────────────────────────────────────────────────
interface IconProps extends Omit<LucideProps, "size" | "strokeWidth" | "name"> {
  /** Lucide icon component (not rendered string — import the component). */
  name: LucideIcon;
  /** Named size token from the design system. Default: "md" (16px). */
  size?: IconSize | number;
  /** Named stroke width token. Default: "regular" (1.5). */
  strokeWeight?: IconStroke | number;
  /** Accessible label. If provided, renders aria-label and removes aria-hidden. */
  label?: string;
}

export const Icon: React.FC<IconProps> = ({
  name: LucideComponent,
  size         = "md",
  strokeWeight = "regular",
  label,
  className = "",
  ...rest
}) => {
  const resolvedSize   = typeof size         === "number" ? size         : ICON_SIZES[size];
  const resolvedStroke = typeof strokeWeight === "number" ? strokeWeight : ICON_STROKE[strokeWeight];

  const accessibilityProps = label
    ? { "aria-label": label, role: "img" as const }
    : { "aria-hidden": true as const };

  return (
    <LucideComponent
      size={resolvedSize}
      strokeWidth={resolvedStroke}
      className={className}
      {...accessibilityProps}
      {...rest}
    />
  );
};

// ─── Circular Icon Button Container ───────────────────────────────────────────
// Wraps an Icon in a 40px circle surface per DESIGN.md button-icon-circular spec.
interface IconButtonProps {
  children: React.ReactNode;
  className?: string;
  label: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  href?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({
  children,
  className = "",
  label,
  onClick,
  href,
}) => {
  const baseClass =
    "inline-flex items-center justify-center w-[40px] h-[40px] rounded-full " +
    "bg-surface-1 border border-hairline text-ink " +
    "hover:bg-surface-2 hover:border-hairline-soft " +
    "transition-all duration-300 active:scale-95 " +
    "focus-visible:ring-2 focus-visible:ring-accent-blue/50 " +
    className;

  if (href) {
    return (
      <a
        href={href}
        aria-label={label}
        className={baseClass}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={baseClass}
    >
      {children}
    </button>
  );
};

export { ICON_SIZES, ICON_STROKE };
export type { IconSize, IconStroke };
