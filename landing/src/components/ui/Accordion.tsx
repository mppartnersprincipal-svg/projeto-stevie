"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { tokens } from "@/lib/tokens";
import { trackFaqOpen } from "@/lib/analytics";

type Item = { q: string; a: React.ReactNode };

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/10 border-t border-b border-ink/10">
      {items.map((it, idx) => {
        const isOpen = open === idx;
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => {
                const next = isOpen ? null : idx;
                setOpen(next);
                if (next !== null) trackFaqOpen(it.q);
              }}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-6 py-5 sm:py-6 text-left transition-colors hover:bg-paper-2/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <span className="font-serif text-lg sm:text-xl text-ink leading-snug text-balance">
                {it.q}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.3, ease: tokens.ease.editorial }}
                className="mt-1 shrink-0 text-ink/60"
                aria-hidden
              >
                <Plus size={22} strokeWidth={1.75} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: tokens.ease.editorial }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-10 text-ink-soft leading-relaxed">
                    {it.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
