"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { trackCtaClick } from "@/lib/analytics";

type Variant = "primary" | "ghost" | "outline" | "inverted";
type Size = "sm" | "md" | "lg";

export type ButtonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  trackLabel?: string;
  destination?: "kiwify" | "whatsapp" | "anchor";
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium rounded-button transition-all duration-200 ease-editorial select-none focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm min-w-[44px]",
  md: "h-12 px-6 text-[15px] min-w-[44px]",
  lg: "h-14 px-7 text-base sm:text-lg min-w-[44px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-paper hover:bg-ink-deep hover:-translate-y-0.5 hover:shadow-editorial-lifted active:translate-y-0",
  ghost:
    "bg-transparent text-ink hover:bg-paper-2 hover:-translate-y-0.5 active:translate-y-0",
  outline:
    "border border-ink/15 bg-paper text-ink hover:border-ink/40 hover:-translate-y-0.5 active:translate-y-0",
  inverted:
    "bg-paper text-ink hover:bg-paper-2 hover:-translate-y-0.5 hover:shadow-editorial-lifted active:translate-y-0",
};

export function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  trackLabel,
  destination,
  fullWidth = false,
  className = "",
  children,
  as = "button",
  href,
  target,
  rel,
  type = "button",
  onClick,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const cls = [
    base,
    sizes[size],
    variants[variant],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (trackLabel && destination) trackCtaClick(trackLabel, destination);
    onClick?.(e);
  };

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          size={size === "lg" ? 20 : 18}
          strokeWidth={2}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (as === "a") {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.985 }}
        className={`group ${cls}`}
        onClick={handleClick}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.985 }}
      className={`group ${cls}`}
      onClick={handleClick}
    >
      {content}
    </motion.button>
  );
}
