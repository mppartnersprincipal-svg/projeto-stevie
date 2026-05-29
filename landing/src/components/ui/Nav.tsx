"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { links } from "@/lib/tokens";

const navLinks = [
  { label: "Método", href: "#metodo" },
  { label: "Programa", href: "#programa" },
  { label: "Stephen", href: "#stephen" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-paper/85 backdrop-blur-md border-b border-ink/10 shadow-editorial"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container-narrow flex h-16 sm:h-20 items-center justify-between">
          <Logo height={scrolled ? 40 : 48} className="transition-all duration-300" />

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative text-sm text-ink-soft hover:text-ink transition-colors after:absolute after:left-0 after:bottom-[-4px] after:h-px after:w-0 after:bg-ink hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              as="a"
              href={links.kiwify}
              target="_blank"
              rel="noopener"
              size="sm"
              className="hidden sm:inline-flex"
              trackLabel="nav_kiwify"
              destination="kiwify"
            >
              Aula experimental · R$35
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-button text-ink hover:bg-paper-2 transition-colors"
            >
              <Menu size={22} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[70] w-[88%] max-w-sm bg-paper shadow-2xl flex flex-col"
              role="dialog"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between p-5 border-b border-ink/10">
                <Logo height={40} />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-button hover:bg-paper-2 transition-colors"
                >
                  <X size={22} strokeWidth={1.75} />
                </button>
              </div>
              <nav className="flex flex-col p-6 gap-1" aria-label="Navegação móvel">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="py-4 font-serif text-2xl text-ink border-b border-ink/10 hover:text-ink-deep transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto p-6 safe-bottom">
                <Button
                  as="a"
                  href={links.kiwify}
                  target="_blank"
                  rel="noopener"
                  size="lg"
                  fullWidth
                  withArrow
                  trackLabel="mobile_nav_kiwify"
                  destination="kiwify"
                >
                  Aula experimental — R$35
                </Button>
                <p className="mt-3 text-xs text-ink-soft text-center">
                  50 min · Online via Zoom · Material incluso
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
