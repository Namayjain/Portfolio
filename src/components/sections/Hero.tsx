"use client";

import { motion } from "framer-motion";
import { Background3D } from "@/components/ui/Background3D";
import { ArrowRight, Download } from "lucide-react";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <Background3D />
      
      <div className="z-10 text-center px-4 max-w-4xl max-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span className="px-3 py-1 text-sm font-medium border border-white/10 rounded-full bg-white/5 backdrop-blur-sm text-muted-foreground inline-block mb-4">
            Available for new opportunities
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Hi, I&apos;m <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Namay Jain</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Full Stack Web Developer crafting modern, high-performance web experiences with React, Next.js, and Rails.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <a
            href="#projects"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-xl font-medium transition-transform hover:scale-105"
          >
            View Projects <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#contact"
            className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-8 py-3 rounded-xl font-medium transition-all hover:bg-white/10 hover:scale-105"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="text-sm">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-1 h-8 rounded-full bg-gradient-to-b from-muted-foreground to-transparent"
        />
      </motion.div>
    </section>
  );
};
