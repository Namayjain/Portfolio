"use client";

import { Section } from "@/components/ui/Section";
import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss, SiHtml5, SiFramer, 
  SiRubyonrails, SiPython, SiFlask, SiNodedotjs, 
  SiGit, SiGithub, SiAppwrite, SiIpfs, SiMysql, SiMongodb
} from "react-icons/si";
import { FaRobot, FaAws, FaCss3Alt, FaBrain, FaServer, FaBolt, FaFire, FaDatabase } from "react-icons/fa";

const skillsData = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
      { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
      { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]" },
      { name: "Framer Motion", icon: SiFramer, color: "text-white" },
      { name: "Stimulus.js", icon: FaBolt, color: "text-[#75D8D5]" },
      { name: "Hotwire", icon: FaFire, color: "text-[#FF4A3C]" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Ruby on Rails", icon: SiRubyonrails, color: "text-[#CC0000]" },
      { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
      { name: "Flask", icon: SiFlask, color: "text-white" },
      { name: "Node.js", icon: SiNodedotjs, color: "text-[#339933]" },
      { name: "MySQL", icon: SiMysql, color: "text-[#4479A1]" },
      { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
      { name: "REST API", icon: FaServer, color: "text-purple-400" },
    ],
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", icon: SiGit, color: "text-[#F05032]" },
      { name: "GitHub", icon: SiGithub, color: "text-white" },
      { name: "AWS", icon: FaAws, color: "text-[#FF9900]" },
      { name: "Appwrite", icon: SiAppwrite, color: "text-[#F02E65]" },
      { name: "IPFS", icon: SiIpfs, color: "text-[#65C2CB]" },
      { name: "Machine Learning", icon: FaRobot, color: "text-purple-400" },
      { name: "GenAI", icon: FaBrain, color: "text-[#10A37F]" },
      { name: "RAG", icon: FaDatabase, color: "text-[#FFD700]" },
    ],
  },
];

export const Skills = () => {
  return (
    <Section id="skills" className="bg-transparent">
      <div className="w-full">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-16 text-center">
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-600">Arsenal</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillsData.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-purple-500/10 hover:bg-white/[0.04] hover:border-purple-500/30 transition-all shadow-[0_0_15px_rgba(147,51,234,0.05)] hover:shadow-[0_0_30px_rgba(147,51,234,0.15)]"
            >
              <h3 className="text-xl font-bold mb-6 pb-4 border-b border-white/10 text-center">{group.category}</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex flex-col items-center gap-2 group cursor-pointer"
                    >
                      <div className="w-14 h-14 flex items-center justify-center bg-white/[0.03] border border-white/10 rounded-2xl group-hover:bg-white/[0.08] transition-colors">
                        <Icon className={`w-6 h-6 ${skill.color} transition-transform group-hover:scale-110`} />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};
