"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type FadeInProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function FadeIn({ id, className, children }: FadeInProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
