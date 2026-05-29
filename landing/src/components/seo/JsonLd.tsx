import { faq } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noahsphonicsark.com";

export function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Noah's Phonics Ark",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.jpeg`,
    description:
      "Programa premium de literacia em inglês para crianças bilíngues brasileiras, baseado em Systematic Synthetic Phonics britânica.",
    founder: {
      "@type": "Person",
      name: "Stephen McCormack",
      jobTitle: "Fundador e professor",
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Cardiff Metropolitan University" },
        { "@type": "CollegeOrUniversity", name: "University College Dublin" },
      ],
      knowsAbout: [
        "Systematic Synthetic Phonics",
        "Structured Literacy",
        "Science of Reading",
        "Primary Education",
      ],
    },
    sameAs: [
      "https://instagram.com/noahsphonicsark",
      "https://facebook.com/noahsphonicsark",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+55-62-99154-9148",
      contactType: "Customer Service",
      areaServed: "BR",
      availableLanguage: ["pt-BR", "en"],
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Goiânia",
      addressRegion: "GO",
      addressCountry: "BR",
    },
  };

  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Aula experimental Noah's Phonics Ark",
    description:
      "50 minutos online via Zoom: diagnóstico de leitura, aula de phonics ao vivo e plano com próximos passos.",
    provider: { "@type": "EducationalOrganization", name: "Noah's Phonics Ark" },
    offers: {
      "@type": "Offer",
      price: "35.00",
      priceCurrency: "BRL",
      availability: "https://schema.org/InStock",
      url: process.env.NEXT_PUBLIC_KIWIFY_URL || "https://pay.kiwify.com.br/Ri0qReh",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "PT50M",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(course) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
