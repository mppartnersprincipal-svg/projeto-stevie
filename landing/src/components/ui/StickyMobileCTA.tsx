"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./Button";
import { links } from "@/lib/tokens";

export function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const trigger = window.innerHeight * 0.7;
      setShow(window.scrollY > trigger);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-ink/10 bg-paper/95 backdrop-blur-md safe-bottom px-4 pt-3"
        >
          <Button
            as="a"
            href={links.kiwify}
            target="_blank"
            rel="noopener"
            size="lg"
            fullWidth
            withArrow
            trackLabel="sticky_mobile_kiwify"
            destination="kiwify"
          >
            Aula experimental — R$35
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
