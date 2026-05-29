"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { method } from "@/lib/content";

export function Method() {
  const reduced = useReducedMotion();

  return (
    <section
      id="metodo"
      className="relative py-24 sm:py-32 bg-paper-2/50 overflow-hidden"
    >
      {/* warm and cool corner washes */}
      <div
        aria-hidden
        className="absolute -right-32 -top-20 h-96 w-96 rounded-full bg-terracotta/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sage/20 blur-3xl pointer-events-none"
      />

      <div className="container-narrow relative">
        <div className="max-w-3xl">
          <FadeUp>
            <Eyebrow>{method.eyebrow}</Eyebrow>
          </FadeUp>
          <SplitTextReveal
            text={method.headline}
            as="h2"
            mode="char"
            inViewOnly
            staggerChar={0.012}
            delay={0.05}
            className="mt-4 font-serif text-display-lg text-ink text-balance"
            highlight="pelos sons"
            highlightClassName="italic text-terracotta-deep underline-warm"
          />
          <FadeUp delay={0.2}>
            <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-prose">
              {method.intro}
            </p>
          </FadeUp>
        </div>

        {/* steps */}
        <StaggerGroup
          staggerDelay={0.14}
          className="relative mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          {/* connecting line desktop — warm gradient */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: reduced ? 1 : 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px origin-left bg-gradient-to-r from-sage via-terracotta to-sage"
          />

          {method.steps.map((s, i) => (
            <StaggerItem key={s.n}>
              <article className="group relative h-full">
                <div className="relative mx-auto md:mx-0 flex h-24 w-24 items-center justify-center rounded-full border border-ink/15 bg-paper transition-all duration-500 group-hover:shadow-terracotta-glow group-hover:border-terracotta/40">
                  <span className="font-serif text-2xl text-ink">{s.n}</span>
                  <span
                    aria-hidden
                    className={`absolute -inset-1 rounded-full border transition-colors duration-500 ${
                      i === 1 ? "border-terracotta/45" : "border-sage/50"
                    }`}
                  />
                  {/* shimmer ring on hover */}
                  <span
                    aria-hidden
                    className="absolute -inset-3 rounded-full border border-terracotta/0 group-hover:border-terracotta/30 group-hover:scale-110 transition-all duration-700 ease-editorial"
                  />
                </div>
                <h3 className="mt-7 font-serif text-2xl text-ink text-balance">
                  {s.title}
                </h3>
                <p className="mt-3 text-ink-soft leading-relaxed">{s.desc}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <FadeUp delay={0.3}>
          <aside className="mt-20 relative rounded-card border border-ink/10 bg-paper p-7 sm:p-9 max-w-3xl overflow-hidden shadow-editorial">
            <div
              aria-hidden
              className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-terracotta via-terracotta/70 to-sage-deep"
            />
            <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-terracotta-deep border border-terracotta/30">
              <span aria-hidden>✦</span> Fundamento
            </span>
            <p className="font-serif text-lg sm:text-xl text-ink italic leading-relaxed text-balance">
              {method.callout}
            </p>
          </aside>
        </FadeUp>
      </div>
    </section>
  );
}
