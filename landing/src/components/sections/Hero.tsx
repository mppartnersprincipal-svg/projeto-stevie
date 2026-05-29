"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";
import { hero } from "@/lib/content";
import { links, tokens } from "@/lib/tokens";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-32 md:pt-36 pb-28 md:pb-40 overflow-hidden paper-texture"
    >
      {/* Warm radial wash behind the hero — gives the section a "lit from inside" feel */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 10%, rgba(201,122,63,0.18), transparent 70%), radial-gradient(50% 40% at 5% 30%, rgba(157,179,157,0.20), transparent 65%)",
        }}
      />

      {/* parallax decorative waves — pushed below content, faded top */}
      <Parallax
        range={[-20, 20]}
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 pointer-events-none opacity-60"
      >
        <Image
          src="/illustrations/waves.svg"
          alt=""
          fill
          className="object-cover object-bottom"
          aria-hidden
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-paper to-transparent"
        />
      </Parallax>

      <div className="container-narrow relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT — copy column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: tokens.ease.editorial }}
              className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-paper/70 backdrop-blur-sm px-3.5 py-1.5"
            >
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-terracotta animate-pulse-ring" />
                <span className="relative inline-block h-2 w-2 rounded-full bg-terracotta" />
              </span>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </motion.div>

            <SplitTextReveal
              text={hero.headline}
              as="h1"
              mode="char"
              staggerChar={0.015}
              delay={0.15}
              className="mt-6 font-serif text-display-xl text-ink text-balance"
              highlight={hero.headlineHighlight}
              highlightClassName="underline-warm italic"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: tokens.ease.editorial, delay: 0.85 }}
              className="mt-6 text-lg sm:text-xl text-ink-soft leading-relaxed max-w-prose text-balance"
            >
              {hero.subhead}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: tokens.ease.editorial, delay: 1.05 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center"
            >
              <Magnetic strength={0.18}>
                <Button
                  as="a"
                  href={links.kiwify}
                  target="_blank"
                  rel="noopener"
                  size="lg"
                  withArrow
                  trackLabel="hero_kiwify"
                  destination="kiwify"
                >
                  {hero.ctaPrimary}
                </Button>
              </Magnetic>
              <Button
                as="a"
                href="#metodo"
                variant="ghost"
                size="lg"
                trackLabel="hero_metodo"
                destination="anchor"
              >
                {hero.ctaSecondary}
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft"
            >
              {hero.trust.map((t, i) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden
                    className={`inline-block h-1.5 w-1.5 rounded-full ${
                      i % 2 === 0 ? "bg-terracotta" : "bg-sage-deep"
                    }`}
                  />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* RIGHT — editorial book card stack */}
          <div className="lg:col-span-5 relative perspective-card hidden lg:block">
            <HeroVisual />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="hidden md:flex absolute bottom-2 left-1/2 -translate-x-1/2 items-center gap-2 text-xs text-ink-soft/80"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={18} strokeWidth={1.5} />
          </motion.span>
          Continue lendo
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Hero visual — layered editorial book card with phoneme tiles.
 * Stays inside the brand: paper card, ink frame, sage + terracotta accents.
 * NOT a colorful "kids ESL" composition.
 */
function HeroVisual() {
  return (
    <div className="relative aspect-[4/5] w-full">
      {/* terracotta blob behind */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.4, ease: tokens.ease.editorial }}
        className="absolute -right-6 top-8 h-[78%] w-[78%] rounded-[40%] bg-terracotta/35 blur-2xl"
      />

      {/* sage soft blob */}
      <motion.div
        aria-hidden
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.55, ease: tokens.ease.editorial }}
        className="absolute -left-10 bottom-2 h-[55%] w-[55%] rounded-full bg-sage/45 blur-3xl"
      />

      {/* main card — paper with ink frame, slightly tilted */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: -2.5 }}
        transition={{ duration: 0.8, delay: 0.45, ease: tokens.ease.editorial }}
        className="absolute left-[6%] top-[6%] w-[80%] aspect-[3/4] rounded-card bg-paper-2 border border-ink/15 shadow-editorial-lifted overflow-hidden"
      >
        <div className="paper-texture h-full p-6 flex flex-col">
          <div className="text-[10px] uppercase tracking-[0.2em] text-ink-soft font-medium">
            Phonics · Set 1
          </div>
          <div className="mt-2 font-serif text-3xl text-ink">cat</div>
          <div className="mt-1 flex gap-1.5 font-serif text-ink-soft">
            {["c", "a", "t"].map((s) => (
              <span
                key={s}
                className="relative inline-block min-w-[1.5rem] text-center after:absolute after:left-1 after:right-1 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-terracotta"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-auto">
            <div className="h-px w-full bg-ink/10" />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {hero.visualSounds.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.06, duration: 0.4 }}
                  className="inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-ink/15 bg-paper px-2 font-serif text-sm text-ink"
                >
                  {s}
                </motion.span>
              ))}
            </div>
            <p className="mt-3 font-serif italic text-sm text-ink-soft leading-snug">
              {hero.visualCaption}
            </p>
          </div>
        </div>
      </motion.div>

      {/* secondary card behind, peeking */}
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: 3 }}
        animate={{ opacity: 1, y: 0, rotate: 4 }}
        transition={{ duration: 0.8, delay: 0.65, ease: tokens.ease.editorial }}
        className="absolute right-[2%] bottom-[8%] w-[58%] aspect-[3/4] rounded-card bg-paper-3 border border-ink/15 shadow-editorial-lifted overflow-hidden"
        style={{ transformOrigin: "center" }}
      >
        <div className="paper-texture h-full p-5 flex flex-col">
          <div className="text-[10px] uppercase tracking-[0.2em] text-ink-soft font-medium">
            Red Words
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {["the", "said", "you", "was"].map((w) => (
              <span
                key={w}
                className="rounded-md border border-terracotta/40 bg-terracotta/10 px-2 py-1 text-center font-serif text-sm text-terracotta-deep"
              >
                {w}
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between text-[10px] text-ink-soft">
            <span>Week 3</span>
            <span className="font-serif italic">Stephen</span>
          </div>
        </div>
      </motion.div>

      {/* logo mark sticker — floating slowly */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1, ease: tokens.ease.editorial }}
        className="absolute -top-2 right-2 h-20 w-20 rounded-full bg-paper border border-ink/15 shadow-editorial-lifted flex items-center justify-center animate-soft-float"
      >
        <Image
          src="/logo-mark.svg"
          width={48}
          height={48}
          alt=""
          aria-hidden
          className="opacity-90"
        />
      </motion.div>
    </div>
  );
}
