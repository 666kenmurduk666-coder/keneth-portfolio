"use client";

import { type FC } from "react";
import { motion, useScroll, useSpring } from "motion/react";

export const ScrollProgress: FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[4px] origin-left bg-gradient-to-r from-aqua via-royal to-coral shadow-[0_0_12px_rgba(234,72,132,0.7)]"
    />
  );
};
