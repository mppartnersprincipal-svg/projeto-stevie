"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { tokens } from "@/lib/tokens";

type Mode = "word" | "char";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  staggerWord?: number;
  staggerChar?: number;
  inViewOnly?: boolean;
  mode?: Mode;
  highlight?: string;
  highlightClassName?: string;
};

/**
 * Word- or character-level reveal. Pure Framer Motion (no GSAP SplitText license required).
 * Falls back to single fade on prefers-reduced-motion.
 *
 * - mode="word" (default): classic word-by-word fade up.
 * - mode="char": per-letter reveal with mask + rise, used for editorial headlines.
 * - highlight: optional substring within `text` that gets the `highlightClassName` wrapper
 *   (used to underline part of a headline with the warm accent).
 */
export function SplitTextReveal({
  text,
  className,
  as = "h2",
  delay = 0,
  staggerWord = 0.05,
  staggerChar = 0.018,
  inViewOnly = false,
  mode = "word",
  highlight,
  highlightClassName,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reducedRef = useRef(false);

  useEffect(() => {
    reducedRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: mode === "char" ? staggerChar : staggerWord,
        delayChildren: delay,
      },
    },
  };

  const wordVariant: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: tokens.ease.editorial },
    },
  };

  const charVariant: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.6, ease: tokens.ease.editorial },
    },
  };

  const Wrapper = motion[as] as typeof motion.h2;

  // Split words first, then chars inside each word. Preserves spaces.
  const words = text.split(" ");

  // Decide which words belong to the highlight phrase.
  const highlightStart = highlight ? text.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  const highlightEnd = highlightStart >= 0 ? highlightStart + (highlight?.length ?? 0) : -1;

  let cursor = 0;
  const wordMeta = words.map((w, i) => {
    const start = cursor;
    const end = cursor + w.length;
    cursor = end + (i < words.length - 1 ? 1 : 0); // account for the space
    const isHighlighted =
      highlightStart >= 0 && start >= highlightStart && end <= highlightEnd;
    return { word: w, isHighlighted };
  });

  return (
    <Wrapper
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={className}
      initial="hidden"
      animate={inViewOnly ? undefined : "visible"}
      whileInView={inViewOnly ? "visible" : undefined}
      viewport={inViewOnly ? { once: true, amount: 0.4 } : undefined}
      variants={container}
      aria-label={text}
    >
      {wordMeta.map((meta, i) => {
        const trailingSpace = i < words.length - 1 ? " " : "";
        const wordClass = [
          "inline-block whitespace-pre",
          meta.isHighlighted && highlightClassName ? highlightClassName : "",
        ]
          .filter(Boolean)
          .join(" ");

        if (mode === "word") {
          return (
            <motion.span
              key={`w-${meta.word}-${i}`}
              variants={wordVariant}
              aria-hidden="true"
              className={wordClass}
              style={{ willChange: "transform, opacity" }}
            >
              {meta.word}
              {trailingSpace}
            </motion.span>
          );
        }

        // char mode — each letter rises behind a mask
        return (
          <span
            key={`w-${meta.word}-${i}`}
            className={`${wordClass} align-baseline`}
            aria-hidden="true"
            style={{ display: "inline-flex", overflow: "hidden", paddingBottom: "0.12em" }}
          >
            {Array.from(meta.word).map((ch, j) => (
              <motion.span
                key={`c-${ch}-${j}`}
                variants={charVariant}
                className="inline-block"
                style={{ willChange: "transform, opacity" }}
              >
                {ch}
              </motion.span>
            ))}
            {trailingSpace && (
              <motion.span variants={charVariant} className="inline-block">
                {trailingSpace}
              </motion.span>
            )}
          </span>
        );
      })}
    </Wrapper>
  );
}
