"use client";

import React from "react";
import * as Icons from "./Icons";

interface WorkExperience {
  role: string;
  company: string;
  duration: string;
  location: string;
  bullets: string[];
}

export default function Experience() {
  const experiences: WorkExperience[] = [
    {
      role: "Frontend Developer",
      company: "Ghapfy Ltd",
      duration: "Apr 2025 – Sep 2025",
      location: "Dhaka, Bangladesh",
      bullets: [
        "Optimized client-side and server-side performance using Next.js Server-Side Rendering (SSR) and data pre-fetching.",
        "Implemented secure QR code-based authentication flows and session state validation.",
        "Designed and delivered fully responsive, mobile-first components in compliance with strict UI/UX design specifications.",
      ],
    },
    {
      role: "Frontend Developer",
      company: "3 DOTS HEADWEAR USA LLC",
      duration: "Nov 2024 – Jul 2025",
      location: "Remote (USA)",
      bullets: [
        "Architected an e-commerce catalog featuring real-time 3D cap customizers using Three.js and React Three Fiber (R3F).",
        "Developed dynamic pricing engines based on cap customization properties (fabrics, custom text, thread structures).",
        "Constructed a robust administrative back-office dashboard to manage products, live inventories, and orders.",
        "Integrated secure merchant payment gateways (Chase Bank) for encrypted card processing.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-zinc-950/30 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            History
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-zinc-800 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-8 md:pl-12 group">
              
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-zinc-950 border-2 border-indigo-500 group-hover:bg-indigo-400 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(99,102,241,0.8)] transition-all duration-300 z-10" />

              {/* Date Indicator (Left on Desktop, Top on Mobile) */}
              <div className="md:absolute md:-left-32 md:w-24 md:text-right md:top-1 text-xs font-bold text-zinc-500 group-hover:text-indigo-400 transition-colors uppercase tracking-wider mb-2 md:mb-0">
                {exp.duration}
              </div>

              {/* Card Container */}
              <div className="p-6 md:p-8 rounded-2xl bg-zinc-900/30 border border-white/5 group-hover:border-white/10 group-hover:bg-zinc-900/50 transition-all duration-300 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-zinc-400 mt-1">
                      <span className="font-semibold text-zinc-300">{exp.company}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-xs">
                        <Icons.MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2 text-zinc-400 text-xs sm:text-sm leading-relaxed">
                      <span className="text-indigo-500 shrink-0 select-none mt-1">✦</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
