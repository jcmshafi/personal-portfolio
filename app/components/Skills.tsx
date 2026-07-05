"use client";

import React, { useState } from "react";
import * as Icons from "./Icons";

interface SkillItem {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: "Frontend & Languages",
      icon: <Icons.Laptop className="text-violet-400" size={18} />,
      skills: [
        { name: "React.js", level: 95 },
        { name: "Next.js", level: 92 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript (ES6+)", level: 95 },
        { name: "C++ / Java", level: 80 },
        { name: "Redux / Context API", level: 88 },
      ],
    },
    {
      title: "Backend & Databases",
      icon: <Icons.Briefcase className="text-cyan-400" size={18} />,
      skills: [
        { name: "Node.js", level: 86 },
        { name: "Express.js", level: 88 },
        { name: "MongoDB (Mongoose)", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "GraphQL", level: 75 },
        { name: "RESTful APIs", level: 92 },
      ],
    },
    {
      title: "Styling & Motion",
      icon: <Icons.Sparkles className="text-indigo-400" size={18} />,
      skills: [
        { name: "Tailwind CSS", level: 95 },
        { name: "Shadcn UI", level: 90 },
        { name: "Material UI", level: 85 },
        { name: "Framer Motion", level: 80 },
        { name: "Three.js / React Three Fiber", level: 78 },
        { name: "TanStack Query", level: 88 },
      ],
    },
    {
      title: "Tools & Concepts",
      icon: <Icons.FileText className="text-violet-400" size={18} />,
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Agile / Scrum", level: 85 },
        { name: "Data Structures & Algorithms", level: 82 },
        { name: "OOP & System Design", level: 84 },
        { name: "Playwright / Vitest", level: 78 },
        { name: "Chrome DevTools & Debugging", level: 88 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Skills
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Arsenal
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        {/* Tab Buttons (Mobile Switcher / Desktop Layout) */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(index)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold border transition-all duration-300 ${
                activeCategory === index
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 border-indigo-500 text-white shadow-[0_4px_15px_rgba(99,102,241,0.3)]"
                  : "bg-zinc-900/60 border-white/5 text-zinc-400 hover:text-white hover:border-white/10"
              }`}
            >
              {cat.icon}
              {cat.title}
            </button>
          ))}
        </div>

        {/* Active Category Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {categories[activeCategory].skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                  {skill.name}
                </span>
                <span className="text-xs font-bold text-zinc-500 group-hover:text-indigo-300 transition-colors">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress Bar Container */}
              <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-white/5">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400 rounded-full transition-all duration-1000 ease-out group-hover:brightness-110"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Overall Tech Badges Quick View */}
        <div className="mt-16 text-center">
          <p className="text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-6">
            Other Tools & Libraries
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-3xl mx-auto">
            {["Axios", "Firebase", "Redux Toolkit", "Auth.js", "Three.js", "Vitest", "Playwright", "Chrome DevTools", "Agile/Scrum", "Git", "GitHub", "REST APIs", "Mongoose"].map((tool, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-zinc-900/60 border border-white/5 text-zinc-400 hover:text-white hover:border-white/15 transition-all duration-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
