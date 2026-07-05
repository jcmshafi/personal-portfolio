"use client";

import React from "react";
import * as Icons from "./Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="border-t border-white/5 bg-zinc-950 py-12 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
        
        {/* Left Column - Copyright */}
        <div className="space-y-1">
          <p className="text-sm font-bold bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent tracking-wide">
            SHAFIUJJAMAN SHAFI
          </p>
          <p className="text-xs text-zinc-500">
            © {currentYear} Personal Portfolio. All rights reserved.
          </p>
        </div>

        {/* Middle Column - Quick Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-zinc-400">
          {["home", "about", "skills", "experience", "projects", "contact"].map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={(e) => handleScrollTo(e, section)}
              className="hover:text-white transition-colors capitalize"
            >
              {section}
            </a>
          ))}
        </div>

        {/* Right Column - Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/jcmshafi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
            aria-label="GitHub Profile"
          >
            <Icons.GitHub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/shafiujjaman-shafi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-white transition-colors"
            aria-label="LinkedIn Profile"
          >
            <Icons.LinkedIn size={18} />
          </a>
          <a
            href="mailto:jcmshafi96@gmail.com"
            className="text-zinc-500 hover:text-white transition-colors"
            aria-label="Send Email"
          >
            <Icons.Mail size={18} />
          </a>
          <a
            href="https://wa.me/8801680697757"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-emerald-400 transition-colors"
            aria-label="WhatsApp Chat"
          >
            <Icons.WhatsApp size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
