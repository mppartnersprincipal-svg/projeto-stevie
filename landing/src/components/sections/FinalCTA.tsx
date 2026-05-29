"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/motion/Parallax";
import { FadeUp } from "@/components/motion/FadeUp";
import { finalCta } from "@/lib/content";
import { links } from "@/lib/tokens";

export function FinalCTA() {
  return (
    <section
      id="cta-final"
      className="relative py-24 sm:py-32 bg-ink text-paper overflow-hidden"
    >
      {/* decorative waves bottom */}
      <Parallax
        range={[-20, 20]}
        className="absolute inset-x-0 bottom-0 h-32 sm:h-48 opacity-30 pointer-events-none"
      >
        <Image
          src="/illustrations/waves.svg"
          alt=""
          fill
          className="object-cover [filter:invert(1)]"
          aria-hidden
        />
      </Parallax>

      {/* sage glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-sage/20 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="container-narrow relative">
        <FadeUp>
          <h2 className="font-serif text-display-xl text-paper text-balance max-w-3xl">
            {finalCta.headline}
          </h2>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mt-6 text-lg sm:text-xl text-paper/80 leading-relaxed max-w-2xl text-balance">
            {finalCta.subhead}
          </p>
        </FadeUp>
        <FadeUp delay={0.2}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center">
            <Button
              as="a"
              href={links.kiwify}
              target="_blank"
              rel="noopener"
              variant="inverted"
              size="lg"
              withArrow
              trackLabel="final_cta_kiwify"
              destination="kiwify"
            >
              {finalCta.cta}
            </Button>
            <p className="text-sm text-paper/60 max-w-xs">{finalCta.trust}</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
