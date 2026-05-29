import { Eyebrow } from "@/components/ui/Eyebrow";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { socialProof } from "@/lib/content";

export function SocialProof() {
  return (
    <section
      id="prova"
      className="relative py-20 sm:py-24 bg-paper-2/40 border-y border-ink/10"
    >
      <div className="container-narrow">
        <div className="max-w-2xl">
          <FadeUp>
            <Eyebrow>{socialProof.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 font-serif text-display-md text-ink text-balance">
              {socialProof.headline}
            </h2>
          </FadeUp>
        </div>

        <StaggerGroup
          staggerDelay={0.08}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 border border-ink/10 rounded-card overflow-hidden"
        >
          {socialProof.metrics.map((m) => (
            <StaggerItem key={m.label}>
              <div className="bg-paper px-6 py-8 h-full">
                <p className="font-serif text-4xl sm:text-5xl text-ink leading-none tracking-tight">
                  {m.value}
                </p>
                <p className="mt-3 text-sm text-ink-soft leading-snug">{m.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <FadeUp delay={0.2}>
          <p className="mt-10 max-w-2xl text-base sm:text-lg text-ink-soft italic font-serif leading-relaxed text-balance">
            {socialProof.note}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
