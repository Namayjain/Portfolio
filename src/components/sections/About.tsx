"use client";

import { Section } from "@/components/ui/Section";

export const About = () => {
  return (
    <Section id="about">
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Me</span>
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
      </div>
    </Section>
  );
};
