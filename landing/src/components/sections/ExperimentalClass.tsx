"use client";

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { experimental } from "@/lib/content";
import { links, tokens } from "@/lib/tokens";

export function ExperimentalClass() {
  return (
    <section
      id="aula-experimental"
      className="relative py-20 sm:py-28 bg-paper-2/50 border-y border-ink/10"
    >
      <div className="container-narrow">
        <div className="max-w-3xl">
          <FadeUp>
            <Eyebrow>{experimental.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 font-serif text-display-lg text-ink text-balance">
              {experimental.headline}
            </h2>
          </FadeUp>
          <FadeUp delay={0.16}>
            <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-prose">
              {experimental.subhead}
            </p>
          </FadeUp>
        </div>

        {/* Timeline */}
        <div className="relative mt-14 max-w-3xl">
          <motion.div
            aria-hidden
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: tokens.ease.editorial }}
            className="absolute left-[15px] sm:left-[19px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-sage via-sage/40 to-transparent"
          />
          <StaggerGroup staggerDelay={0.12}>
            {experimental.timeline.map((step) => (
              <StaggerItem key={step.title} className="relative pl-12 sm:pl-16 pb-10 last:pb-0">
                <div className="absolute left-0 top-1.5">
                  <span className="relative inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-paper border border-ink/15">
                    <span className="h-2 w-2 rounded-full bg-ink" />
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-sage/30"
                    />
                  </span>
                </div>
                <div className="eyebrow text-ink-soft mb-1">{step.time}</div>
                <h3 className="font-serif text-xl sm:text-2xl text-ink text-balance">
                  {step.title}
                </h3>
                <p className="mt-2 text-ink-soft leading-relaxed">{step.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <FadeUp delay={0.2}>
          <ul className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {experimental.details.map((d) => (
              <li
                key={d.label}
                className="flex items-center gap-3 rounded-card bg-paper border border-ink/10 px-4 py-3"
              >
                <span aria-hidden className="text-lg">{d.icon}</span>
                <span className="text-sm text-ink leading-tight">{d.label}</span>
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Button
              as="a"
              href={links.kiwify}
              target="_blank"
              rel="noopener"
              size="lg"
              withArrow
              trackLabel="experimental_section_kiwify"
              destination="kiwify"
            >
              Agendar aula experimental — R$35
            </Button>
            <p className="text-sm text-ink-soft max-w-xs">
              Pagamento único via Kiwify. Cartão, Pix ou parcelado.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
