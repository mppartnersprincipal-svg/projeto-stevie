import { Nav } from "@/components/ui/Nav";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import { Hero } from "@/components/sections/Hero";
import { TrustBand } from "@/components/sections/TrustBand";
import { PainPoints } from "@/components/sections/PainPoints";
import { Method } from "@/components/sections/Method";
import { Programa } from "@/components/sections/Programa";
import { Stephen } from "@/components/sections/Stephen";
import { ExperimentalClass } from "@/components/sections/ExperimentalClass";
import { Programa12Semanas } from "@/components/sections/Programa12Semanas";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Footer } from "@/components/sections/Footer";
import { JsonLd } from "@/components/seo/JsonLd";

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <Nav />
      <main>
        <Hero />
        <TrustBand />
        <PainPoints />
        <Method />
        <Programa />
        <Stephen />
        <ExperimentalClass />
        <Programa12Semanas />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
