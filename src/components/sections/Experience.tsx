"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Trainee Software Developer",
    company: "SkyEdge Technologies",
    date: "07/2025 – 06/2026",
    type: "Remote",
    description: "Developing and maintaining modern web applications, implementing scalable architecture and responsive user interfaces.",
  },
  {
    role: "Web Developer Intern",
    company: "AppsImpact Technologies",
    date: "01/2025 – 06/2025",
    type: "Indore",
    description: "Collaborated with the development team to build full-stack features using React and Rails, contributing to real-world projects and problem-solving.",
  }
];

export const Experience = () => {
  return (
    <Section id="experience" className="bg-gradient-to-b from-transparent via-purple-900/5 to-transparent">
      <div className="w-full">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16 text-center">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Experience</span>
        </h2>
        
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 md:-translate-x-1/2" />

          {experiences.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center justify-between mb-12 md:mb-24 w-full ${
                  isEven ? "md:flex-row-reverse" : "md:flex-row"
                } flex-row`}
              >
                {/* Node */}
                <div className="absolute left-[11px] md:left-1/2 w-5 h-5 bg-background border-4 border-primary rounded-full md:-translate-x-1/2 z-10" />

                {/* Empty Space for desktop layout */}
                <div className="hidden md:block md:w-5/12" />

                {/* Content */}
                <div className="w-full md:w-5/12 ml-12 md:ml-0 group">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:bg-white/[0.07] hover:shadow-[0_0_30px_rgba(147,51,234,0.1)]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                      <span className="text-sm font-medium px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20 whitespace-nowrap">
                        {exp.date}
                      </span>
                    </div>
                    <div className="text-purple-300 font-medium mb-3 flex items-center gap-2">
                      {exp.company}
                      <span className="text-xs px-2 py-0.5 bg-white/10 text-muted-foreground rounded-md">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
