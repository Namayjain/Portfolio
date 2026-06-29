"use client";

import { Section } from "@/components/ui/Section";
import { motion, Reorder } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub, FaYoutube } from "react-icons/fa";
import { useState } from "react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "NFT Marketplace",
    description: "A decentralized NFT platform. Scalable Web3 integration to mint, buy, and sell digital assets with IPFS and Ethereum smart contracts.",
    stack: ["React", "Solidity", "Hardhat", "IPFS", "Pinata"],
    liveUrl: "https://nft-marketplacemp.vercel.app/",
    videoUrl: "https://youtu.be/tUD6DSmyATE",
    githubUrl: null,
    className: "md:col-span-2 lg:col-span-2", // Large Bento box
    color: "from-purple-600/20 to-blue-600/20",
  },
  {
    title: "CryptoZone",
    description: "Real-time cryptocurrency tracker delivering live market stats and interactive charts.",
    stack: ["React", "APIs", "Chart.js"],
    liveUrl: "https://cryptozonebynj.netlify.app/",
    videoUrl: null,
    githubUrl: null,
    className: "md:col-span-1 lg:col-span-1", // Normal box
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Sticky Notes",
    description: "Real-Time Notes Management with auto-save, drag features, and seamless updates.",
    stack: ["ReactJS", "Appwrite"],
    liveUrl: "https://sticky-notes-peach.vercel.app/",
    videoUrl: null,
    githubUrl: null,
    className: "md:col-span-1 lg:col-span-1", // Normal box
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Fake News Detector",
    description: "Content classification AI app with a real-time news GUI interface.",
    stack: ["Python", "Flask", "ML"],
    liveUrl: null,
    videoUrl: null,
    githubUrl: "https://github.com/Namayjain/Fake-News-Detection",
    className: "md:col-span-2 lg:col-span-2", // Large Bento box
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Coal City Construction",
    description: "A modern real estate platform using Next.js and Supabase. Features property listings, upcoming projects, and a responsive admin dashboard with dynamic property details.",
    stack: ["Next.js", "Supabase", "Property Management"],
    liveUrl: "https://coal-city-construction.vercel.app/",
    videoUrl: null,
    githubUrl: null,
    className: "md:col-span-3 lg:col-span-3",
    color: "from-orange-500/20 to-amber-500/20",
    iframeAllowed: false,
  },
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Reorder.Item
      value={project}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        opacity: { duration: 0.5, delay: index * 0.1 },
        y: { duration: 0.5, delay: index * 0.1 },
        layout: { type: "spring", bounce: 0, duration: 0.3 }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group relative flex flex-col justify-end overflow-hidden rounded-3xl bg-white/[0.02] border border-white/10 min-h-[350px] transition-colors transition-shadow duration-500 cursor-grab active:cursor-grabbing",
        project.className,
        isHovered && "border-purple-500/40 shadow-[0_0_40px_rgba(147,51,234,0.15)]"
      )}
    >
      {/* Background Visuals / Iframe Preview */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-background">
        <div className={cn("absolute inset-0 bg-gradient-to-br opacity-50 mix-blend-screen transition-opacity duration-700", project.color, isHovered ? "opacity-20" : "opacity-50")} />

        {/* Live Preview Iframe (renders on hover if liveUrl exists and iframe is allowed) */}
        {project.liveUrl && project.iframeAllowed !== false && (
          <div className={cn(
            "absolute inset-0 transition-all duration-700 w-full h-full transform origin-top",
            isHovered ? "scale-100 opacity-60" : "scale-110 opacity-0"
          )}>
            {/* We mount the iframe only if hovered once, or lazy load it. For UX, mounting on hover is heavy, so we mount and hide. */}
            <iframe
              src={project.liveUrl}
              className="w-[150%] h-[150%] origin-top-left scale-[0.66] pointer-events-none"
              tabIndex={-1}
              aria-hidden="true"
            />
            {/* Overlay to fade out bottom of iframe */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>
        )}

        {(!project.liveUrl || project.iframeAllowed === false) && (
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <FaGithub className="w-32 h-32 text-white/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 flex flex-col gap-4 transform transition-transform duration-500 group-hover:-translate-y-2">
        <div>
          <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-purple-300 transition-colors">{project.title}</h3>
          <p className="text-muted-foreground text-sm font-medium max-w-sm">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-semibold rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links that appear fully on hover or stay subtle */}
        <div className="flex items-center gap-4 pt-4 mt-2 border-t border-white/10 opacity-70 group-hover:opacity-100 transition-opacity">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-purple-400 transition-colors"
            >
              <ExternalLink className="w-4 h-4" /> Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-purple-400 transition-colors"
            >
              <FaGithub className="w-4 h-4" /> Code
            </a>
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-purple-400 transition-colors"
            >
              <FaYoutube className="w-4 h-4" /> Demo
            </a>
          )}
        </div>
      </div>
    </Reorder.Item>
  );
};

export const Projects = () => {
  const [items, setItems] = useState(projects);

  return (
    <Section id="projects" className="py-24">
      <div className="w-full">
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A selection of modern web applications showcasing full-stack capabilities,
            built with focus on design and performance.
          </p>
        </div>

        {/* Bento Grid */}
        <Reorder.Group 
          values={items} 
          onReorder={setItems} 
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6 w-full"
        >
          {items.map((proj, idx) => (
            <ProjectCard key={proj.title} project={proj} index={idx} />
          ))}
        </Reorder.Group>
      </div>
    </Section>
  );
};
