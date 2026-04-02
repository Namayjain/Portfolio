"use client";

import { Section } from "@/components/ui/Section";

export const About = () => {
  return (
    <Section id="about">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Me</span>
          </h2>
          <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
            <p>
              I&apos;m a Full Stack Web Developer with a strong foundation in modern web technologies. 
              My journey began with a curiosity for how things work on the internet, which quickly turned 
              into a passion for building clean, user-centric applications.
            </p>
            <p>
              With over a year of professional experience, including a 6-month internship at APPSIMPACT Technologies 
              and my current role as a Junior Software Developer at SkyEdge Technologies, I&apos;ve honed my skills 
              in React, Rails, and JavaScript. I thrive in environments where I can solve real-world problems and deliver 
              high-quality software.
            </p>
            <p>
              I believe in a practical, minimalist approach to design and architecture. No clutter, just fast, 
              scalable, and intuitive experiences.
            </p>
          </div>
        </div>
        
        {/* Decorative Element / Portrait placeholder */}
        <div className="relative aspect-square md:aspect-auto md:h-[500px] w-full rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-50" />
          {/* We can place an image here later if needed, otherwise it remains a sleek geometric element */}
          <div className="w-32 h-32 md:w-64 md:h-64 rounded-full border border-white/20 bg-white/5 animate-pulse" style={{ animationDuration: "3s" }} />
          <div className="absolute w-40 h-40 md:w-80 md:h-80 rounded-full border border-white/5" />
        </div>
      </div>
    </Section>
  );
};
