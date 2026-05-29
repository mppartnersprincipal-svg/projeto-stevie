import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { fontSans, fontSerif } from "@/styles/fonts";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://noahsphonicsark.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Noah's Phonics Ark — Literacia em inglês para crianças bilíngues brasileiras",
    template: "%s · Noah's Phonics Ark",
  },
  description:
    "Programa premium de literacia em inglês para crianças de 7 a 11 anos. Systematic Synthetic Phonics britânica com Stephen McCormack — PGCE Cardiff Met, QTS UK, 15 anos de ensino. Aula experimental por R$35.",
  keywords: [
    "phonics britânico",
    "literacia em inglês",
    "Systematic Synthetic Phonics",
    "leitura em inglês para crianças",
    "criança bilíngue",
    "Stephen McCormack",
    "Noah's Phonics Ark",
  ],
  authors: [{ name: "Stephen McCormack" }],
  creator: "Stephen McCormack",
  publisher: "Noah's Phonics Ark",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Noah's Phonics Ark",
    title: "Noah's Phonics Ark — Literacia em inglês para crianças bilíngues",
    description:
      "Leitura de verdade pelos sons, com método britânico nativo. Aula experimental por R$35.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noah's Phonics Ark — Literacia em inglês para crianças bilíngues",
    description:
      "Systematic Synthetic Phonics britânica para crianças bilíngues brasileiras. Aula experimental por R$35.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fontSerif.variable} ${fontSans.variable}`}>
      <body>
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-button"
        >
          Pular para o conteúdo
        </a>
        <LenisProvider>
          <ScrollProgress />
          {children}
        </LenisProvider>
        <Analytics />

        {META_PIXEL_ID ? (
          <>
            <Script id="meta-pixel" strategy="afterInteractive">
              {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${META_PIXEL_ID}');
                fbq('track', 'PageView');
              `}
            </Script>
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                height="1"
                width="1"
                style={{ display: "none" }}
                src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
                alt=""
              />
            </noscript>
          </>
        ) : null}

        {GA4_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA4_ID}', { anonymize_ip: true });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
