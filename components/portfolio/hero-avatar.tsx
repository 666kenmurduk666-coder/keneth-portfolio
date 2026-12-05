"use client";

import { type FC } from "react";
import { motion } from "motion/react";

export const HeroAvatar: FC = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-y-0 right-[5%] z-0 hidden items-center lg:flex"
  >
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
      className="relative w-[min(420px,38vw)]"
    >
      <div className="absolute -inset-10 rounded-full bg-gradient-to-br from-aqua/40 via-royal/30 to-coral/40 blur-3xl" />
      <img
        src="/assets/cyborg-avatar.jpg"
        alt=""
        loading="lazy"
        decoding="async"
        className="float-slow neon-card relative aspect-[4/5] w-full rounded-[2rem] border border-white/20 object-cover object-top shadow-2xl shadow-black/70"
      />
    </motion.div>
  </div>
);
