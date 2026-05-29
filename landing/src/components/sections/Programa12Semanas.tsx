import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/FadeUp";
import { programa12 } from "@/lib/content";
import { links } from "@/lib/tokens";

export function Programa12Semanas() {
  return (
    <section id="programa-12-semanas" className="relative py-20 sm:py-28">
      <div className="container-narrow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <Eyebrow>{programa12.eyebrow}</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.08}>
              <h2 className="mt-4 font-serif text-display-md text-ink text-balance">
                {programa12.headline}
              </h2>
            </FadeUp>
            <FadeUp delay={0.16}>
              <p className="mt-6 text-lg text-ink-soft leading-relaxed">
                {programa12.subhead}
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <StaggerGroup staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {programa12.pillars.map((p) => (
                <StaggerItem key={p.title}>
                  <div className="rounded-card bg-paper-2 border border-ink/10 p-5">
                    <div className="eyebrow text-ink-soft">{p.title}</div>
                    <p className="mt-2 text-ink leading-snug">{p.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <FadeUp delay={0.3}>
              <div className="mt-8 rounded-card border border-ink/10 bg-paper p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl sm:text-3xl text-ink">
                      {programa12.pricing.headline}
                    </p>
                    <p className="mt-2 text-sm text-ink-soft max-w-md">
                      {programa12.pricing.sub}
                    </p>
                  </div>
                  <Button
                    as="a"
                    href={links.whatsapp(programa12.whatsappMessage)}
                    target="_blank"
                    rel="noopener"
                    variant="outline"
                    size="md"
                    withArrow
                    trackLabel="programa12_whatsapp"
                    destination="whatsapp"
                  >
                    {programa12.cta}
                  </Button>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
