import { Instagram, Facebook, Mail, MessageCircle, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { footer } from "@/lib/content";
import { links } from "@/lib/tokens";

export function Footer() {
  return (
    <footer className="relative bg-paper-2 border-t border-ink/10">
      <div className="container-narrow py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo height={56} />
            <p className="mt-5 text-sm text-ink-soft leading-relaxed max-w-md">
              {footer.about}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow text-ink-soft mb-4">Contato</div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-sage-deep" strokeWidth={1.75} />
                <span className="text-ink">{footer.contact.city}</span>
              </li>
              <li>
                <a
                  href={links.whatsapp("Olá, vi a página da Noah's Phonics Ark e quero saber mais.")}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 text-ink hover:text-ink-deep transition-colors"
                >
                  <MessageCircle size={16} className="text-sage-deep" strokeWidth={1.75} />
                  {footer.contact.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={links.email}
                  className="inline-flex items-center gap-2 text-ink hover:text-ink-deep transition-colors"
                >
                  <Mail size={16} className="text-sage-deep" strokeWidth={1.75} />
                  {footer.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="eyebrow text-ink-soft mb-4">Encontre-nos</div>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={links.instagram}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 text-ink hover:text-ink-deep transition-colors"
                >
                  <Instagram size={16} className="text-sage-deep" strokeWidth={1.75} />
                  @noahsphonicsark
                </a>
              </li>
              <li>
                <a
                  href={links.facebook}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 text-ink hover:text-ink-deep transition-colors"
                >
                  <Facebook size={16} className="text-sage-deep" strokeWidth={1.75} />
                  Noah's Phonics Ark
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="editorial-divider mt-14" />

        <p className="mt-6 text-xs text-ink-soft">{footer.legal}</p>
      </div>
    </footer>
  );
}
