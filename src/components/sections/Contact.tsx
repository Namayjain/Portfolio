"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { Mail, Phone, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Contact = () => {
  return (
    <Section id="contact" className="min-h-[80vh] flex flex-col justify-center pb-0">
      <div className="w-full text-center flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Let&apos;s Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Together</span>
          </h2>
          <p className="text-muted-foreground mb-12 text-lg">
            Whether you have an idea for a project or just want to chat, feel free to reach out. 
            I&apos;m currently open to new opportunities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="mailto:namayjain2@gmail.com"
              className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors w-full sm:w-auto min-w-[200px] justify-center group"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-medium">Say Hello</span>
            </a>
            
            <a
              href="https://drive.google.com/file/d/1Z-Ffg1VA1jsu5epPBpP9l5zvNH0AtfN_/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-6 py-4 bg-primary text-primary-foreground rounded-2xl hover:scale-105 transition-transform w-full sm:w-auto min-w-[200px] justify-center"
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">Resume</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a href="https://github.com/Namayjain" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1">
              <FaGithub className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/namay-jain-140b5625a/" target="_blank" rel="noreferrer" className="p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1">
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="mailto:namayjain2@gmail.com" className="p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1">
              <Mail className="w-6 h-6" />
            </a>
            <a href="tel:+919713401147" className="p-3 bg-white/5 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all hover:-translate-y-1">
              <Phone className="w-6 h-6" />
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Footer */}
      <div className="w-full py-6 mt-auto border-t border-white/5 text-center text-muted-foreground text-sm flex flex-col md:flex-row items-center justify-between px-6">
        <p>© {new Date().getFullYear()} Namay Jain. All rights reserved.</p>
        <p className="flex items-center gap-1 mt-2 md:mt-0">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </Section>
  );
};
