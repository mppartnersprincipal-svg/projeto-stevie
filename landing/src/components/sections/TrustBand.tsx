"use client";

import { motion } from "framer-motion";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { trustBand } from "@/lib/content";

/**
 * Dark editorial credentials band.
 * Sits right after the Hero — gives the page contrast / rhythm
 * and surfaces Stephen's UK credentials before the pain points.
 */
export function TrustBand() {
  return (
    <section className="relative bg-ink-night text-paper ink-texture overflow-hidden">
      {/* terracotta + sage glow seams at the top and bottom of the dark band */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-terracotta/55 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sage/40 to-transparent"
      />

      {/* radial warm wash */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          background:
            "radial-gradient(50% 60% at 80% 0%, rgba(201,122,63,0.18), transparent 70%), radial-gradient(40% 50% at 5% 100%, rgba(157,179,157,0.12), transparent 65%)",
        }}
      />

      <div className="container-narrow relative py-16 sm:py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-6">
            <FadeUp>
              <Eyebrow tone="paper">{trustBand.eyebrow}</Eyebrow>
            </FadeUp>
            <SplitTextReveal
              text={trustBand.headline}
              as="h2"
              mode="char"
              inViewOnly
              staggerChar={0.012}
              delay={0.05}
              className="mt-4 font-serif text-display-md sm:text-display-lg text-paper text-balance"
              highlight="britânico"
              highlightClassName="text-terracotta-soft italic"
            />
          </div>

          <StaggerGroup
            staggerDelay={0.1}
            className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-paper/10 rounded-card overflow-hidden border border-paper/10"
          >
            {trustBand.stats.map((s, i) => (
              <StaggerItem key={s.label}>
                <div className="bg-ink-night h-full px-4 py-6 flex flex-col items-start justify-center">
                  <span
                    className={`font-serif text-stat-xl leading-none ${
                      i % 2 === 0 ? "text-terracotta-soft" : "text-paper"
                    }`}
                  >
                    {s.value}
                  </span>
                  <span className="mt-3 text-[11px] leading-snug uppercase tracking-[0.16em] text-paper/65">
                    {s.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>

      {/* Marquee strip — credentials repeating */}
      <div
        aria-hidden
        className="relative overflow-hidden border-t border-paper/10 bg-ink-night/60 py-5"
      >
        <motion.div
          aria-hidden
          className="flex whitespace-nowrap will-change-transform animate-marquee-slow"
        >
          {[...trustBand.marquee, ...trustBand.marquee].map((label, i) => (
            <span
              key={`${label}-${i}`}
              className="inline-flex items-center gap-4 px-6 font-serif italic text-paper/55"
            >
              <span className="text-terracotta">✦</span>
              {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
