"use client";

import React from "react";
import * as Icons from "./Icons";
import Image from "next/image";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const handleScrollToContact = () => {
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      window.scrollTo({
        top: contactSec.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background glow effects */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-violet-600/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse duration-5000 pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Intro Text (Left Column) */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-wide">
            <Icons.Sparkles size={14} className="animate-spin-slow" />
            Available for Freelance & Remote Work
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Shafiujjaman Shafi
              </span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-300 tracking-wide">
              Full-Stack Software Engineer
            </h2>
          </div>

          <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed">
            I build scalable, performance-driven web applications using React.js, Next.js, and the MERN stack. I specialize in crafting secure authentication, 3D interactive interfaces, and pixel-perfect responsive designs.
          </p>

          {/* Core CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              onClick={onOpenResume}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 text-white hover:opacity-95 transition-all duration-300 shadow-[0_4px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.5)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <Icons.FileText size={18} />
              View & Download Resume
            </button>
            <button
              onClick={handleScrollToContact}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-sm font-semibold border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 pt-4">
            <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/jcmshafi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-900 border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-zinc-400 hover:text-indigo-400 transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <Icons.GitHub size={18} />
              </a>
              <a
                href="https://linkedin.com/in/shafiujjaman-shafi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-900 border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-zinc-400 hover:text-indigo-400 transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <Icons.LinkedIn size={18} />
              </a>
              <a
                href="mailto:jcmshafi96@gmail.com"
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-900 border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-zinc-400 hover:text-indigo-400 transition-all duration-300"
                aria-label="Send Email"
              >
                <Icons.Mail size={18} />
              </a>
              <a
                href="https://wa.me/8801680697757"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center bg-zinc-900 border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/10 text-zinc-400 hover:text-indigo-400 transition-all duration-300"
                aria-label="Contact on WhatsApp"
              >
                <Icons.WhatsApp size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Interactive Illustration (Right Column) */}
        <div className="lg:col-span-5 flex justify-center items-center relative select-none">
          <div className="w-72 h-72 sm:w-96 sm:h-96 relative flex items-center justify-center">
            {/* Outer rotating/glowing border rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-violet-500/20 animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-indigo-500/10 animate-spin-reverse-slow" />
            
            {/* Main Glowing Circle */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(99,102,241,0.15)] group">
              
              {/* Animated Inner Gradients */}
              <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 via-transparent to-cyan-500 opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
              
              {/* User Official Profile Photograph */}
              <Image
                src="/profile.jpg"
                alt="Shafiujjaman Shafi"
                width={384}
                height={384}
                className="w-full h-full object-cover object-top z-10 transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </div>
            
            {/* Dynamic floating tags */}
            <div className="absolute -top-2 -right-2 bg-zinc-900/80 border border-white/5 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg shadow-black/40 hover:scale-105 transition-transform duration-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Next.js & SSR
            </div>
            <div className="absolute bottom-4 -left-6 bg-zinc-900/80 border border-white/5 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg shadow-black/40 hover:scale-105 transition-transform duration-300">
              <span className="w-2 h-2 rounded-full bg-violet-400" />
              Three.js & 3D
            </div>
            <div className="absolute -bottom-2 right-4 bg-zinc-900/80 border border-white/5 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg shadow-black/40 hover:scale-105 transition-transform duration-300">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              MERN Stack
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
