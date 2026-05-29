"use client";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { painPoints } from "@/lib/content";

export function PainPoints() {
  return (
    <section
      id="dor"
      className="relative py-24 sm:py-32 bg-paper border-b border-ink/10 overflow-hidden"
    >
      {/* subtle paper wash with warm seam at the top */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-terracotta/30 to-transparent"
      />
      <div
        aria-hidden
        className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-terracotta/8 blur-3xl pointer-events-none"
      />

      <div className="container-narrow relative">
        <div className="max-w-3xl">
          <FadeUp>
            <Eyebrow>{painPoints.eyebrow}</Eyebrow>
          </FadeUp>
          <SplitTextReveal
            text={painPoints.headline}
            as="h2"
            mode="char"
            inViewOnly
            staggerChar={0.012}
            delay={0.05}
            className="mt-4 font-serif text-display-lg text-ink text-balance"
            highlight="ainda assim"
            highlightClassName="italic text-terracotta-deep underline-warm"
          />
        </div>

        <StaggerGroup
          staggerDelay={0.1}
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 perspective-card"
        >
          {painPoints.items.map((it, i) => {
            const accent = i % 2 === 0 ? "terracotta" : "sage";
            return (
              <StaggerItem key={it.title}>
                <TiltCard intensity={4} glare className="group h-full">
                  <article className="relative h-full rounded-card bg-paper-2 border border-ink/10 p-6 sm:p-8 overflow-hidden transition-all duration-300 ease-editorial hover:border-ink/25 hover:shadow-editorial-deep hover:-translate-y-0.5">
                    {/* left accent bar */}
                    <div
                      className={`absolute left-0 top-7 h-10 w-[3px] rounded-r-full ${
                        accent === "terracotta" ? "bg-terracotta" : "bg-sage-deep"
                      }`}
                    />
                    {/* numeric counter */}
                    <div
                      className={`absolute right-6 top-6 font-serif text-sm leading-none ${
                        accent === "terracotta" ? "text-terracotta" : "text-sage-deep"
                      }`}
                    >
                      0{i + 1}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ink leading-snug text-balance">
                      {it.title}
                    </h3>
                    <p className="mt-3 text-ink-soft leading-relaxed">{it.desc}</p>

                    {/* hairline at the bottom that reveals on hover */}
                    <div
                      aria-hidden
                      className={`absolute left-0 right-0 bottom-0 h-px origin-left scale-x-0 transition-transform duration-500 ease-editorial group-hover:scale-x-100 ${
                        accent === "terracotta" ? "bg-terracotta/55" : "bg-sage-deep/45"
                      }`}
                    />
                  </article>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <FadeUp delay={0.2}>
          <div className="mt-14 max-w-3xl relative pl-6 sm:pl-8">
            <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-terracotta/70 rounded-full" />
            <p className="font-serif text-lg sm:text-xl text-ink/85 italic leading-relaxed text-balance">
              {painPoints.closing}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
