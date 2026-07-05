"use client";

import React, { useRef } from "react";
import * as Icons from "./Icons";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm print:p-0 print:bg-transparent">
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl print:border-none print:bg-white print:text-black print:max-h-full print:rounded-none print:shadow-none">
        
        {/* Modal Header - Hidden in Print */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-zinc-950/50 print:hidden">
          <div className="flex items-center gap-2">
            <Icons.FileText className="text-indigo-400" size={20} />
            <h3 className="text-lg font-semibold text-white">Shafiujjaman Shafi - Resume</h3>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/file/d/1tAQWqBT_er7rlwvR1ZV-kMNmgvusPM9Q/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
            >
              <Icons.Download size={14} />
              Download PDF
            </a>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-white/10 hover:bg-white/5 text-zinc-300 hover:text-white rounded-lg transition-colors"
            >
              <Icons.FileText size={14} />
              Print Web version
            </button>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Icons.Close size={20} />
            </button>
          </div>
        </div>

        {/* Modal Content - Scrollable area */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 bg-white text-zinc-900 font-sans print:overflow-visible print:p-0">
          <div ref={resumeRef} className="max-w-[800px] mx-auto text-sm leading-relaxed text-zinc-800 print:text-black">
            
            {/* Header */}
            <div className="text-center mb-6">
              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 mb-1">Shafiujjaman Shafi</h1>
              <p className="text-base font-semibold text-indigo-600 tracking-wide uppercase mb-2">Full-Stack Software Engineer</p>
              <p className="text-xs text-zinc-500">Tongi, Gazipur, Bangladesh</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-xs text-zinc-600">
                <span className="flex items-center gap-1">
                  <Icons.Phone size={12} /> +880 1680-697757
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Icons.Mail size={12} /> jcmshafi96@gmail.com
                </span>
                <span>•</span>
                <a href="https://linkedin.com/in/shafiujjaman-shafi" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 hover:underline">
                  linkedin.com/in/shafiujjaman-shafi
                </a>
                <span>•</span>
                <a href="https://github.com/jcmshafi" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-600 hover:underline">
                  github.com/jcmshafi
                </a>
              </div>
            </div>

            {/* Summary */}
            <section className="mb-6">
              <h2 className="text-base font-bold text-zinc-900 border-b-2 border-zinc-200 pb-1 mb-2 uppercase tracking-wide">Summary</h2>
              <p className="text-zinc-700 text-[13px] leading-relaxed">
                Full-Stack Software Engineer experienced in building scalable, performance-focused web applications using React.js, Next.js, TypeScript, and the MERN stack, with strong expertise in server-side rendering, static optimization, SEO-driven architecture, clean code, and responsive user interfaces.
              </p>
            </section>

            {/* Technical Skills */}
            <section className="mb-6">
              <h2 className="text-base font-bold text-zinc-900 border-b-2 border-zinc-200 pb-1 mb-2 uppercase tracking-wide">Technical Skills</h2>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-[13px]">
                <div>
                  <p className="mb-1"><strong className="text-zinc-900">Programming:</strong> JavaScript (ES6+), TypeScript, C++, Java</p>
                  <p className="mb-1"><strong className="text-zinc-900">Frontend:</strong> Next.js, React.js, Context API/Redux, TanStack Query</p>
                  <p className="mb-1"><strong className="text-zinc-900">Styling:</strong> Tailwind CSS, Shadcn UI, Material UI, Framer Motion</p>
                  <p className="mb-1"><strong className="text-zinc-900">Concepts:</strong> Agile / Scrum, OOP, Data Structures & Algorithms, System Design</p>
                </div>
                <div>
                  <p className="mb-1"><strong className="text-zinc-900">Backend:</strong> Node.js, Express.js, GraphQL, Axios, RESTful APIs</p>
                  <p className="mb-1"><strong className="text-zinc-900">Database:</strong> MongoDB (Mongoose), MySQL</p>
                  <p className="mb-1"><strong className="text-zinc-900">Testing & Debug:</strong> Playwright, Vitest, Chrome DevTools, VS Code Debugger</p>
                  <p className="mb-1"><strong className="text-zinc-900">Languages:</strong> Bengali (Native), English (Conversational), Arabic (Basic)</p>
                </div>
              </div>
            </section>

            {/* Experience */}
            <section className="mb-6">
              <h2 className="text-base font-bold text-zinc-900 border-b-2 border-zinc-200 pb-1 mb-3 uppercase tracking-wide">Experience</h2>
              
              <div className="mb-4">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-zinc-900 text-[14px]">Frontend Developer</h3>
                  <span className="text-xs text-zinc-500 font-semibold">Apr 2025 – Sep 2025</span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="italic text-zinc-700 font-medium">Ghapfy Ltd</span>
                  <span className="text-xs text-zinc-400">Dhaka, Bangladesh</span>
                </div>
                <ul className="list-disc pl-5 text-[13px] text-zinc-700 space-y-1">
                  <li>Optimized performance using server-side rendering (SSR) and efficient API integration.</li>
                  <li>Implemented QR code–based login and secure authentication workflows.</li>
                  <li>Delivered responsive, mobile-first UI following clean UX standards.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-zinc-900 text-[14px]">Frontend Developer</h3>
                  <span className="text-xs text-zinc-500 font-semibold">Nov 2024 – Jul 2025</span>
                </div>
                <div className="flex justify-between items-baseline mb-2">
                  <span className="italic text-zinc-700 font-medium">3 DOTS HEADWEAR USA LLC</span>
                  <span className="text-xs text-zinc-400">Remote</span>
                </div>
                <ul className="list-disc pl-5 text-[13px] text-zinc-700 space-y-1">
                  <li>Built an e-commerce platform with real-time 3D cap customization using Three.js and React Three Fiber (R3F).</li>
                  <li>Implemented dynamic pricing and integrated Chase Bank for secure payments.</li>
                  <li>Developed an admin dashboard for product, inventory, and order management.</li>
                </ul>
              </div>
            </section>

            {/* Projects */}
            <section className="mb-6">
              <h2 className="text-base font-bold text-zinc-900 border-b-2 border-zinc-200 pb-1 mb-3 uppercase tracking-wide">Projects</h2>
              
              <div className="mb-4">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-zinc-900 text-[14px]">3 Dots Headwear</h3>
                  <a href="https://3dotsheadwear.com" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 font-semibold hover:underline">
                    Live: 3dotsheadwear.com
                  </a>
                </div>
                <p className="italic text-xs text-zinc-500 mb-1">MERN Stack, React Three Fiber, Three.js</p>
                <ul className="list-disc pl-5 text-[13px] text-zinc-700 space-y-1">
                  <li>Implemented dynamic pricing with secure authentication for general and business users, including password recovery.</li>
                  <li>Built an admin dashboard for product, inventory, and order management, and integrated Chase Bank for secure payments.</li>
                </ul>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-zinc-900 text-[14px]">Hotel Booking</h3>
                  <div className="flex gap-2">
                    <a href="https://github.com/jcmshafi" target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-500 hover:underline">
                      GitHub
                    </a>
                    <span className="text-xs text-zinc-300">|</span>
                    <a href="https://hotel-booking-hz5k.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 font-semibold hover:underline">
                      Live Demo
                    </a>
                  </div>
                </div>
                <p className="italic text-xs text-zinc-500 mb-1">Next.js, TypeScript, Auth.js, MongoDB (Mongoose)</p>
                <ul className="list-disc pl-5 text-[13px] text-zinc-700 space-y-1">
                  <li>Built a full-stack hotel booking platform with secure authentication, user profiles, advanced search/filtering, and end-to-end booking functionality.</li>
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="mb-4">
              <h2 className="text-base font-bold text-zinc-900 border-b-2 border-zinc-200 pb-1 mb-2 uppercase tracking-wide">Education</h2>
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="font-bold text-zinc-900 text-[14px]">B.Sc. in Computer Science and Engineering</h3>
                  <p className="text-zinc-700 text-[13px]">Independent University, Bangladesh</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-zinc-500 font-semibold">Graduated 2024</span>
                  <p className="text-xs text-zinc-400">Dhaka, Bangladesh</p>
                </div>
              </div>
            </section>

          </div>
        </div>

      </div>

      {/* Print Specific CSS Stylesheet injection */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          /* Print only the resume content container */
          .print\\:overflow-visible,
          .print\\:overflow-visible * {
            visibility: visible;
          }
          .print\\:overflow-visible {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            padding: 0 !important;
            margin: 0 !important;
            background: white !important;
            color: black !important;
          }
          /* Hide print buttons and backdrops */
          .print\\:hidden {
            display: none !important;
          }
          /* Setup page sizes and margins */
          @page {
            size: letter;
            margin: 0.5in;
          }
        }
      `}</style>
    </div>
  );
}
