"use client";

import React, { useState } from "react";
import ProjectModal, { ProjectData } from "./ProjectModal";
import * as Icons from "./Icons";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projectsData: ProjectData[] = [
    {
      id: "3dots",
      name: "3 Dots Headwear",
      category: "3D E-Commerce Platform",
      tech: ["React.js", "Three.js", "React Three Fiber (R3F)", "Node.js", "Express.js", "MongoDB", "Redux"],
      shortDesc: "An immersive e-commerce platform allowing users to customize headwear in real-time in 3D, manage cart orders, and checkout securely.",
      longDesc: "Built a fully functional MERN stack e-commerce application integrated with React Three Fiber (R3F) and Three.js. The main feature is an interactive, responsive 3D cap customization tool that lets customers pick textures, colors, visors, eyelets, and input custom embroidery text, showing immediate results. It features secure customer accounts, dynamic pricing calculators, and Chase Bank payment integration.",
      liveLink: "https://3dotsheadwear.com",
      githubLink: "https://github.com/jcmshafi",
      challenges: "Synchronizing the heavy real-time 3D canvas render thread with React's state machine without causing input delays, maintaining visual fidelity of fabric textures (mesh patterns, leather, cotton) on a mobile screen, and coordinating secure payments with custom pricing variations.",
      improvements: "Integrate Augmented Reality (AR) to let users virtually try on caps using their camera, build a fully custom 3D embroidery preview renderer, and optimize bundle sizing to reduce initial load weight of Three.js assets.",
      graphic: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover">
          <rect width="400" height="200" fill="#09090b" />
          <g transform="translate(10, 10)" stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="30" x2="380" y2="30" />
            <line x1="0" y1="90" x2="380" y2="90" />
            <line x1="0" y1="150" x2="380" y2="150" />
          </g>
          {/* cap drawing */}
          <g transform="translate(200, 100)">
            {/* cap back */}
            <path d="M-60,0 C-60,-60 60,-60 60,0 Z" fill="none" stroke="url(#cyan-grad-svg)" strokeWidth="2.5" />
            {/* cap front lines */}
            <path d="M-60,0 C-30,-50 30,-50 60,0" fill="none" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" />
            <path d="M0,-55 L0,0" fill="none" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" />
            {/* cap visor */}
            <path d="M-55,5 C-70,30 70,30 55,5 Z" fill="none" stroke="url(#cyan-grad-svg)" strokeWidth="2.5" />
            {/* text customization indicator */}
            <text x="0" y="-15" fill="#a5b4fc" fontSize="9" fontWeight="bold" textAnchor="middle" letterSpacing="1">CUSTOM TEXT</text>
            <circle cx="0" cy="-45" r="3" fill="#38bdf8" />
            {/* color selectors */}
            <g transform="translate(-140, 20)">
              <circle cx="0" cy="0" r="6" fill="#ec4899" />
              <circle cx="18" cy="0" r="6" fill="#8b5cf6" />
              <circle cx="36" cy="0" r="6" fill="#06b6d4" />
              <circle cx="54" cy="0" r="6" fill="#10b981" />
            </g>
            <text x="-140" y="8" fill="#52525b" fontSize="8" fontWeight="bold">SELECT FABRIC</text>
          </g>
          <defs>
            <linearGradient id="cyan-grad-svg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      id: "hotel",
      name: "Hotel Booking",
      category: "Full-Stack Reservation Portal",
      tech: ["Next.js", "TypeScript", "Auth.js", "MongoDB", "Mongoose", "Tailwind CSS"],
      shortDesc: "A complete room booking web platform featuring secure authentication, calendar reservation, search, and dynamic filter controls.",
      longDesc: "Developed a comprehensive full-stack hotel booking platform using Next.js App Router for server-rendered page assets and optimized SEO performance. Features secure customer accounts via Auth.js (supporting OAuth and credentials), user profile dashboards, advanced filter and search controls (price, amenities, availability), and a dynamic checkout/booking booking system.",
      liveLink: "https://hotel-booking-hz5k.vercel.app/",
      githubLink: "https://github.com/jcmshafi",
      challenges: "Preventing race conditions where multiple users try to book the same room on overlapping dates, optimizing geo-search filters to query hotels rapidly, and managing session tokens across Next.js Server Components and Client Components securely.",
      improvements: "Integrate a real-time reservation notifications engine using WebSockets, add secure online payments (Stripe/PayPal), and build an admin reporting panel to display visual statistics on monthly occupancy rates.",
      graphic: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover">
          <rect width="400" height="200" fill="#09090b" />
          <g transform="translate(10, 10)" stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="30" x2="380" y2="30" />
            <line x1="0" y1="90" x2="380" y2="90" />
            <line x1="0" y1="150" x2="380" y2="150" />
          </g>
          {/* Hotel dashboard mockup */}
          <g transform="translate(60, 40)" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5">
            <rect width="280" height="120" rx="6" />
            {/* Header */}
            <line x1="0" y1="25" x2="280" y2="25" />
            <circle cx="15" cy="12.5" r="4" fill="#a5b4fc" stroke="none" />
            <line x1="30" y1="12.5" x2="80" y2="12.5" stroke="#3f3f46" strokeWidth="2" />
            {/* Left Image box */}
            <rect x="15" y="38" width="80" height="68" rx="4" stroke="url(#violet-cyan-grad)" />
            {/* Right text lines */}
            <line x1="110" y1="48" x2="250" y2="48" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
            <line x1="110" y1="62" x2="210" y2="62" stroke="#52525b" strokeWidth="1.5" />
            <line x1="110" y1="74" x2="180" y2="74" stroke="#52525b" strokeWidth="1.5" />
            {/* Booking badge */}
            <rect x="110" y="88" width="60" height="18" rx="4" fill="rgba(6, 182, 212, 0.15)" stroke="none" />
            <text x="140" y="100" fill="#22d3ee" fontSize="7" fontWeight="bold" textAnchor="middle">RESERVED</text>
            <text x="250" y="100" fill="#a5b4fc" fontSize="9" fontWeight="bold" textAnchor="end">$189/night</text>
          </g>
          <defs>
            <linearGradient id="violet-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      id: "devpulse",
      name: "DevPulse",
      category: "REST API Backend",
      tech: ["TypeScript", "Express 5", "PostgreSQL", "Node.js", "JWT", "bcrypt", "tsx"],
      shortDesc: "A robust issue-tracking backend API built with TypeScript, Express, and PostgreSQL, supporting RBAC authorization and JWT credentials.",
      longDesc: "DevPulse is a TypeScript, Express, and PostgreSQL REST API built for tracking software issues. It supports user registration and login with secure bcrypt password hashing, JWT-based credentials authentication, contributor and maintainer role authorizations, full CRUD operations on software issues, server-side filtering (by status, type) and sorting (newest/oldest), standard JSON error handlers, and auto-initialization of tables on cold starts.",
      liveLink: "https://a2devpulse-steel.vercel.app/",
      githubLink: "https://github.com/jcmshafi/a2devpulse",
      challenges: "Developing type-safe JWT payloads mapped directly into custom Express Request interfaces, managing relative foreign-key deletion cascades when purging user profiles, and managing database connection pool boundaries in serverless server cold starts.",
      improvements: "Implement dynamic migrations and type-safety schemas using Prisma ORM, set up active status notification alerts with NodeMailer, and build a matching frontend React dashboard to visually explore the API endpoints.",
      graphic: (
        <svg viewBox="0 0 400 200" className="w-full h-full object-cover">
          <rect width="400" height="200" fill="#09090b" />
          <g transform="translate(10, 10)" stroke="rgba(255,255,255,0.03)" strokeWidth="1">
            <line x1="0" y1="30" x2="380" y2="30" />
            <line x1="0" y1="90" x2="380" y2="90" />
            <line x1="0" y1="150" x2="380" y2="150" />
          </g>
          {/* API Server & Database mockup */}
          <g transform="translate(80, 40)" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5">
            {/* Database cylinders */}
            <g transform="translate(160, 20)">
              {/* Cylinder 1 (Top) */}
              <ellipse cx="40" cy="15" rx="30" ry="10" stroke="url(#violet-cyan-grad)" />
              <path d="M10,15 L10,35 A30,10 0 0,0 70,35 L70,15" stroke="url(#violet-cyan-grad)" />
              {/* Cylinder 2 (Middle) */}
              <path d="M10,35 L10,55 A30,10 0 0,0 70,55 L70,35" stroke="url(#violet-cyan-grad)" />
              {/* Cylinder 3 (Bottom) */}
              <path d="M10,55 L10,75 A30,10 0 0,0 70,75 L70,55" stroke="url(#violet-cyan-grad)" />
              <text x="40" y="48" fill="#a5b4fc" fontSize="7" fontWeight="bold" stroke="none" textAnchor="middle">POSTGRES</text>
            </g>
            {/* Server Card */}
            <g transform="translate(10, 25)">
              <rect width="110" height="60" rx="6" stroke="rgba(255,255,255,0.15)" />
              <line x1="0" y1="20" x2="110" y2="20" stroke="rgba(255,255,255,0.08)" />
              {/* LED signals */}
              <circle cx="15" cy="10" r="3" fill="#10b981" stroke="none" />
              <circle cx="27" cy="10" r="3" fill="#6366f1" stroke="none" />
              <text x="45" y="13" fill="#ffffff" fontSize="8" fontWeight="bold" stroke="none">EXPRESS API</text>
              {/* Code line shapes */}
              <line x1="15" y1="32" x2="70" y2="32" stroke="#3f3f46" strokeWidth="2" />
              <line x1="15" y1="42" x2="95" y2="42" stroke="#3f3f46" strokeWidth="2" />
              <line x1="15" y1="50" x2="50" y2="50" stroke="#06b6d4" strokeWidth="2" />
            </g>
            {/* Network arrows */}
            <path d="M125,55 L155,55" stroke="#3f3f46" strokeDasharray="3,3" />
            <polygon points="155,55 150,52 150,58" fill="#3f3f46" stroke="none" />
          </g>
          <defs>
            <linearGradient id="violet-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      )
    }
  ];

  const handleOpenModal = (project: ProjectData) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
            Portfolio
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured Projects
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full" />
        </div>

        {/* Project Deck Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="flex flex-col rounded-2xl bg-zinc-900/30 border border-white/5 overflow-hidden hover:border-white/10 hover:bg-zinc-900/50 hover:-translate-y-1 transition-all duration-300 group shadow-lg"
            >
              {/* Graphic Banner Area */}
              <div className="h-44 bg-zinc-900 relative overflow-hidden border-b border-white/5 flex items-center justify-center">
                {project.graphic}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-white uppercase tracking-wider">
                    Quick View
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.shortDesc}
                  </p>
                </div>

                {/* Tags & Action */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-medium text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-[10px] font-medium text-indigo-400">
                        +{project.tech.length - 3} More
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleOpenModal(project)}
                    className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl border border-white/5 hover:border-indigo-500/30 bg-white/5 hover:bg-indigo-500/10 text-xs font-bold text-white group-hover:text-indigo-400 transition-all duration-300"
                  >
                    View Details
                    <Icons.ExternalLink size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project details modal injection */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={selectedProject}
      />
    </section>
  );
}
