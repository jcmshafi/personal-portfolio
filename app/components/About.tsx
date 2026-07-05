"use client";

import React from "react";
import * as Icons from "./Icons";

export default function About() {
  const hobbies = [
    {
      title: "Photography & Traveling",
      desc: "Capturing visual perspectives and exploring new cultures helps recharge my creative mindset.",
      icon: <Icons.Sparkles size={20} className="text-violet-400" />,
    },
    {
      title: "Chess & Strategy Games",
      desc: "I enjoy analyzing patterns, predicting moves, and solving strategic challenges.",
      icon: <Icons.User size={20} className="text-cyan-400" />,
    },
    {
      title: "UI/UX & 3D Modeling",
      desc: "Experimenting with blender and visual dynamics allows me to build immersive web layouts.",
      icon: <Icons.Laptop size={20} className="text-indigo-400" />,
    },
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-zinc-950/30 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            About Me
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            My Journey & Story
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Biography (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Passion-driven Full-Stack Engineer based in Bangladesh
            </h3>
            
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              My programming journey started back in university, diving into structural coding languages like C++ and Java. As I explored web technologies, I became fascinated by the instant impact of frontend development and the complexity of managing server architectures. This led me to specialize in JavaScript/TypeScript and the MERN/Next.js ecosystem.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              I enjoy building production-grade web applications with a focus on **performance optimization, SEO structure, and secure client-server workflows**. Over the last few years, I've had the opportunity to build custom 3D web configurators using Three.js / React Three Fiber, construct admin inventory management systems, and integrate secure payment solutions like Chase Bank.
            </p>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              For me, coding is not just about writing syntax—it is about designing elegant architectures, solving real-world challenges, and delivering pixel-perfect interfaces that keep users engaged.
            </p>

            {/* Quick stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4">
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/5">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  1.5+
                </span>
                <p className="text-xs text-zinc-500 font-semibold mt-1">Years of Experience</p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/5">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  10+
                </span>
                <p className="text-xs text-zinc-500 font-semibold mt-1">Projects Completed</p>
              </div>
              <div className="col-span-2 sm:col-span-1 p-4 rounded-xl bg-zinc-900/40 border border-white/5 flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  B.Sc.
                </span>
                <p className="text-xs text-zinc-500 font-semibold mt-1">Graduated in CSE</p>
              </div>
            </div>
          </div>

          {/* Hobbies & Personality (Right Column) */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white tracking-wide">
              Outside of Coding
            </h3>
            
            <div className="space-y-4">
              {hobbies.map((hobby, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-5 rounded-xl bg-zinc-900/30 border border-white/5 hover:border-white/10 hover:bg-zinc-900/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-lg bg-zinc-950 border border-white/5 flex items-center justify-center shrink-0 h-fit group-hover:scale-110 transition-transform">
                    {hobby.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-white group-hover:text-indigo-400 transition-colors">
                      {hobby.title}
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {hobby.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Quote block */}
            <div className="p-6 rounded-xl bg-gradient-to-tr from-violet-600/10 via-indigo-600/5 to-cyan-500/10 border border-indigo-500/20 relative overflow-hidden">
              <span className="absolute -top-4 -left-2 text-7xl font-serif text-indigo-500/10 select-none">“</span>
              <p className="text-zinc-300 italic text-xs leading-relaxed relative z-10">
                "The secret of change is to focus all of your energy, not on fighting the old, but on building the new."
              </p>
              <p className="text-right text-[10px] font-bold uppercase text-indigo-400 mt-2">— Socrates</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
