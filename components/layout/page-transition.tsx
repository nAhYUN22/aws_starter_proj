"use client";

import { motion } from "framer-motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex min-h-dvh w-full max-w-[1200px] flex-col px-4 pb-14 pt-8 sm:px-8 sm:pt-10"
    >
      {children}
    </motion.main>
  );
}
