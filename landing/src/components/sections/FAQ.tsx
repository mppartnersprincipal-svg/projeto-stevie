import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion } from "@/components/ui/Accordion";
import { FadeUp } from "@/components/motion/FadeUp";
import { faq } from "@/lib/content";

export function FAQ() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-narrow">
        <div className="max-w-3xl">
          <FadeUp>
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 font-serif text-display-lg text-ink text-balance">
              {faq.headline}
            </h2>
          </FadeUp>
        </div>

        <FadeUp delay={0.16}>
          <div className="mt-12 max-w-3xl">
            <Accordion items={faq.items.map((it) => ({ q: it.q, a: it.a }))} />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
