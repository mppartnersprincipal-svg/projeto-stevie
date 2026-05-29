# Noah's Phonics Ark — Landing Page

Landing de alta conversão para a aula experimental de R$35 (CTA primário) e o programa de 12 semanas (CTA secundário).

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** com tokens da marca (`tailwind.config.ts`)
- **Fontes:** Fraunces (serif editorial) + Inter (sans), via `next/font`
- **Animações:** Lenis (smooth scroll) + Framer Motion (in-view, hover, parallax)
- **Analytics:** Meta Pixel + GA4 + Vercel Analytics
- **SEO:** OG image dinâmica via `@vercel/og`, sitemap.xml, robots.txt, JSON-LD (EducationalOrganization, Course, FAQPage)

## Como rodar

```bash
pnpm install      # ou npm install / yarn install
cp .env.example .env.local
pnpm dev          # http://localhost:3000
```

Variáveis em `.env.local`:

- `NEXT_PUBLIC_KIWIFY_URL` — link da aula experimental no Kiwify
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — DDI+DDD+número (apenas dígitos)
- `NEXT_PUBLIC_META_PIXEL_ID` — opcional (sem ele, o pixel não carrega)
- `NEXT_PUBLIC_GA4_ID` — opcional
- `NEXT_PUBLIC_SITE_URL` — URL canônica em produção

## Filtro editorial

Toda peça lê `../identidade/design-guide.md` e `../_memoria/preferencias.md`.
Se a página parecer "curso de inglês kids colorido", **está errada** — refazer.

## Estrutura

```
src/
├── app/                  layout, page, robots, sitemap, OG image
├── components/
│   ├── motion/           Lenis, Parallax, SplitTextReveal, FadeUp
│   ├── sections/         Hero, PainPoints, Method, ... (cada seção da LP)
│   ├── seo/              JsonLd
│   └── ui/               Button, Card, Nav, Accordion, Marquee, etc.
├── lib/                  content.ts (copy), tokens.ts, analytics.ts
└── styles/               fonts.ts
```

## Conversion stack

- CTA primário (`Aula experimental — R$35`) aparece em: Nav · Hero · Sticky mobile · seção Aula experimental · CTA Final
- CTA secundário (`Falar com Stephen sobre o programa`) — só na seção Programa 12 Semanas, via WhatsApp pré-preenchido
- Track via Meta Pixel (`InitiateCheckout` no Kiwify, `Lead` no WhatsApp) + GA4 (`cta_click`, `faq_open`)

## Deploy

Pensado para Vercel (preview por push). Variáveis de ambiente no painel.
