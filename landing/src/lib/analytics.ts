"use client";

type FbqWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

export function trackCtaClick(label: string, destination: "kiwify" | "whatsapp" | "anchor") {
  if (typeof window === "undefined") return;
  const w = window as FbqWindow;
  try {
    w.fbq?.("track", destination === "kiwify" ? "InitiateCheckout" : "Lead", {
      content_name: label,
      content_category: destination,
    });
    w.gtag?.("event", "cta_click", {
      cta_label: label,
      destination,
    });
  } catch {
    // swallow analytics errors silently
  }
}

export function trackFaqOpen(question: string) {
  if (typeof window === "undefined") return;
  const w = window as FbqWindow;
  try {
    w.gtag?.("event", "faq_open", { question });
  } catch {
    // ignore
  }
}
