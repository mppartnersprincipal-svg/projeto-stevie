"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  intensity?: number; // degrees
  glare?: boolean;
};

/**
 * Subtle 3D tilt on hover. Stays editorial — small rotation, no shadow drama.
 * Adds an optional warm glare highlight that follows the cursor.
 */
export function TiltCard({
  children,
  className,
  intensity = 5,
  glare = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rx = useTransform(my, [0, 1], [intensity, -intensity]);
  const ry = useTransform(mx, [0, 1], [-intensity, intensity]);

  const sRx = useSpring(rx, { stiffness: 200, damping: 22, mass: 0.6 });
  const sRy = useSpring(ry, { stiffness: 200, damping: 22, mass: 0.6 });

  const glareXPct = useTransform(mx, (v) => v * 100);
  const glareYPct = useTransform(my, (v) => v * 100);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareXPct}% ${glareYPct}%, rgba(201,122,63,0.18), transparent 55%)`;

  const handleMove = (e: React.MouseEvent) => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: sRx,
        rotateY: sRy,
        transformStyle: "preserve-3d",
      }}
      className={`relative ${className ?? ""}`}
    >
      {children}
      {glare && !reduced && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ backgroundImage: glareBg }}
        />
      )}
    </motion.div>
  );
}
