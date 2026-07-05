"use client";

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeModal from "./components/ResumeModal";

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030014] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      
      {/* Navigation Header */}
      <Navbar />

      {/* Main Single Page Layout */}
      <main className="relative">
        
        {/* Sections Grid */}
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        
        <About />
        
        <Skills />
        
        <Experience />
        
        <Education />
        
        <Projects />
        
        <Contact />

      </main>

      {/* Bottom Footer */}
      <Footer />

      {/* Global Interactive Resume View Modal */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

    </div>
  );
}
