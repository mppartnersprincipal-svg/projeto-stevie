import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { programa } from "@/lib/content";

export function Programa() {
  return (
    <section
      id="programa"
      className="relative py-20 sm:py-28 bg-paper-2/40 border-t border-ink/10 overflow-hidden"
    >
      {/* decorative ark mark in background */}
      <div
        aria-hidden
        className="absolute -right-16 top-12 w-72 opacity-[0.06] pointer-events-none"
      >
        <Image
          src="/logo-mark.svg"
          width={288}
          height={288}
          alt=""
        />
      </div>

      <div className="container-narrow relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <Eyebrow>{programa.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 font-serif text-display-lg text-ink text-balance">
                {programa.headline}
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 text-lg text-ink-soft leading-relaxed">
                {programa.intro}
              </p>
            </FadeUp>
          </div>

          <StaggerGroup
            staggerDelay={0.1}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {programa.pillars.map((p) => (
              <StaggerItem key={p.title}>
                <article className="group h-full rounded-card border border-ink/10 bg-paper p-6 transition-all duration-300 ease-editorial hover:border-ink/25 hover:shadow-editorial-lifted hover:-translate-y-1">
                  <span
                    aria-hidden
                    className="inline-flex h-10 w-10 items-center justify-center rounded-button border border-sage/60 text-sage-deep"
                  >
                    <span className="h-2 w-2 rounded-full bg-sage-deep" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-ink leading-snug text-balance">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                    {p.desc}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
