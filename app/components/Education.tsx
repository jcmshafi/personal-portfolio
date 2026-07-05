"use client";

import React from "react";
import * as Icons from "./Icons";

export default function Education() {
  const courses = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (RDBMS)",
    "Software Engineering & Agile",
    "Computer Networks",
    "Operating Systems & Architecture",
  ];

  return (
    <section id="education" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Education
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Academic Background
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        {/* Education Card */}
        <div className="p-6 md:p-10 rounded-3xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900/50 transition-all duration-300 shadow-xl relative overflow-hidden group">
          {/* Top glowing bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500" />
          
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 mb-8">
            <div className="flex gap-4">
              <div className="p-3 rounded-2xl bg-zinc-950 border border-white/5 flex items-center justify-center shrink-0 h-fit group-hover:scale-110 transition-transform">
                <Icons.GraduationCap className="text-indigo-400" size={28} />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                  Bachelor of Science in Computer Science & Engineering
                </h3>
                <p className="text-sm font-semibold text-zinc-300">
                  Independent University, Bangladesh
                </p>
                <p className="text-xs text-zinc-500 flex items-center gap-1">
                  <Icons.MapPin size={12} />
                  Bashundhara, Dhaka, Bangladesh
                </p>
              </div>
            </div>
            
            <div className="text-left md:text-right shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Graduated 2024
              </span>
            </div>
          </div>

          {/* Academic details */}
          <div className="space-y-6 border-t border-white/5 pt-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Key Academic Coursework
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {courses.map((course, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-950/40 border border-white/5 text-xs text-zinc-400 hover:text-white transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    {course}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Focus Areas
              </h4>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                During my B.Sc. studies, I focused on algorithms analysis, object-oriented software engineering paradigms, and design of web-centric distributed databases. I applied these principles practically while building full-stack platforms, leading to a strong foundation in systematic architecture design, optimization, and software development lifecycles.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
