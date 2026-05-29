export const tokens = {
  color: {
    ink: "#1B2A4E",
    inkSoft: "#2F3E63",
    inkDeep: "#0E1A38",
    sage: "#9DB39D",
    sageDeep: "#6E8A6E",
    sageSoft: "#C4D2C4",
    paper: "#FBF8F1",
    paper2: "#F1ECDF",
    paper3: "#E8E1CF",
    terracotta: "#C97A3F",
    terracottaDeep: "#A85F2A",
    terracottaSoft: "#E2A878",
    terracottaGlow: "#F2C8A1",
    inkNight: "#08122A",
  },
  ease: {
    editorial: [0.22, 1, 0.36, 1] as const,
  },
  duration: {
    micro: 0.15,
    base: 0.3,
    page: 0.6,
  },
} as const;

export const links = {
  kiwify: process.env.NEXT_PUBLIC_KIWIFY_URL || "https://pay.kiwify.com.br/Ri0qReh",
  whatsapp: (msg: string) =>
    `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5562991549148"}?text=${encodeURIComponent(msg)}`,
  instagram: "https://instagram.com/noahsphonicsark",
  facebook: "https://facebook.com/noahsphonicsark",
  email: "mailto:mcste33@yahoo.ie",
} as const;
