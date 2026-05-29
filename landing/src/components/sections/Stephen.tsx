import { Check } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { Marquee } from "@/components/ui/Marquee";
import { stephen } from "@/lib/content";

export function Stephen() {
  return (
    <section id="stephen" className="relative py-20 sm:py-28">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* portrait placeholder */}
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="relative aspect-[4/5] w-full rounded-card overflow-hidden bg-paper-3 border border-ink/10">
                {/* Placeholder portrait — substituir por foto profissional do Stephen */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-8">
                    <p className="font-serif text-3xl text-ink/40 italic">
                      Stephen
                    </p>
                    <p className="mt-2 text-xs text-ink-soft/60 uppercase tracking-widest">
                      Foto profissional · em breve
                    </p>
                  </div>
                </div>
                {/* corner texture */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-sage/15"
                />
              </div>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <FadeUp>
              <Eyebrow>{stephen.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 font-serif text-display-lg text-ink text-balance">
                {stephen.headline}
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 text-lg text-ink-soft leading-relaxed">
                {stephen.bio}
              </p>
            </FadeUp>

            <StaggerGroup staggerDelay={0.06} className="mt-8 flex flex-col gap-3">
              {stephen.credentials.map((c) => (
                <StaggerItem key={c}>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sage/60 text-sage-deep">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className="text-ink leading-relaxed">{c}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <FadeUp delay={0.3}>
              <p className="mt-8 font-serif text-base text-ink/70 italic">
                Stephen se define em três palavras:{" "}
                <span className="text-ink">{stephen.selfDescription}</span>
              </p>
            </FadeUp>
          </div>
        </div>
      </div>

      <div className="mt-16 sm:mt-20">
        <Marquee items={[...stephen.marquee]} />
      </div>
    </section>
  );
}
