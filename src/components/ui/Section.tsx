"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  delay?: number;
}

export const Section = ({ id, className, children, delay = 0 }: SectionProps) => {
  return (
    <section id={id} className={cn("relative min-h-screen py-24 flex items-center justify-center", className)}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut", delay }}
        className="w-full max-w-6xl mx-auto px-6 z-10 relative"
      >
        {children}
      </motion.div>
    </section>
  );
};
