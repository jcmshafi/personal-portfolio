"use client";

import React from "react";
import * as Icons from "./Icons";

export interface ProjectData {
  id: string;
  name: string;
  category: string;
  tech: string[];
  shortDesc: string;
  longDesc: string;
  liveLink: string;
  githubLink: string;
  challenges: string;
  improvements: string;
  graphic: React.ReactNode;
}

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData | null;
}

export default function ProjectModal({ isOpen, onClose, project }: ProjectModalProps) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-950 border border-white/10 rounded-2xl overflow-y-auto shadow-2xl flex flex-col scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-900">
        
        {/* Top Graphical Banner */}
        <div className="relative h-48 sm:h-64 border-b border-white/5 bg-zinc-900 overflow-hidden flex items-center justify-center">
          {project.graphic}
          
          {/* Close button inside banner */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 border border-white/10 text-zinc-300 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <Icons.Close size={18} />
          </button>
        </div>

        {/* Modal Info Content */}
        <div className="p-6 md:p-8 space-y-6 flex-1">
          {/* Title & Links */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-4 border-b border-white/5">
            <div>
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                {project.category}
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-1">
                {project.name}
              </h3>
            </div>
            
            {/* Live & Repo Actions */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-zinc-900 hover:bg-zinc-850 border border-white/5 hover:border-white/10 text-zinc-300 hover:text-white transition-all"
              >
                <Icons.GitHub size={14} />
                Client Code
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all"
              >
                <Icons.ExternalLink size={14} />
                Live Demo
              </a>
            </div>
          </div>

          {/* Tech Stack Tags */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Project Overview
              </h4>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {project.longDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-violet-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  Challenges Faced
                </h5>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {project.challenges}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-900/40 border border-white/5 space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Future Enhancements
                </h5>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  {project.improvements}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
