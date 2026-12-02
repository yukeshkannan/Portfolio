"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PROJECTS_DATA, ProjectItem } from "@/data/projects";
import ProjectMockup from "@/components/ProjectMockup";

function ProjectCard({ project, index, totalCount }: { project: ProjectItem; index: number; totalCount: number }) {
  const isLoneLastLg = index === totalCount - 1 && totalCount % 2 === 1;
  const isLarge = index % 4 === 0 || index % 4 === 3 || isLoneLastLg;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`w-full group h-full ${
        isLoneLastLg
          ? "md:col-span-2 lg:col-span-3"
          : isLarge
          ? "md:col-span-2"
          : "md:col-span-1"
      }`}
    >
      <Link
        href={`/projects/${project.id}`}
        className="flex flex-col w-full cursor-pointer h-full"
      >
        {/* Card Wrapper (Unified background, border, shadow, and lift transition) */}
        <div className={`relative w-full h-full overflow-hidden rounded-[20px] bg-[#0c0c10]/90 border border-brand-border/30 hover:border-brand-accent/30 hover:shadow-[0_20px_40px_rgba(139,92,246,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col ${isLarge ? "md:flex-row" : ""}`}>
          
          {/* Image Container with overflow hidden to clip zoom */}
          <div className={`relative overflow-hidden shrink-0 ${isLarge ? "w-full md:w-[58%] aspect-[16/11] md:aspect-auto" : "w-full aspect-[16/11]"}`}>
            <ProjectMockup
              projectId={project.id}
              themeColor={project.themeColor}
              image={project.image}
              title={project.title}
            />
            {/* Subtle dark overlay on hover */}
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          {/* Details Section inside the card container */}
          <div className={`p-5 sm:p-6 text-left flex flex-col justify-between flex-grow ${isLarge ? "md:p-8 md:w-[42%]" : ""}`}>
            <div className="flex flex-col justify-center h-full">
              <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-brand-accent transition-colors duration-250 tracking-tight leading-snug">
                {project.title}
              </h3>
              
              {/* Show project description only on large cards */}
              {isLarge && (
                <p className="text-xs text-brand-text-muted mt-2 sm:mt-3 line-clamp-3 md:line-clamp-4 leading-relaxed font-sans font-light">
                  {project.description}
                </p>
              )}

              {/* Show tech tags as badges in large cards */}
              {isLarge && project.tech && (
                <div className="flex flex-wrap gap-1.5 mt-3 sm:mt-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="font-mono text-[9px] px-2 py-0.5 rounded bg-brand-bg text-brand-text-muted border border-brand-border/60">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            {/* Micro-interaction sliding height container */}
            <div className="relative overflow-hidden h-5 mt-4 shrink-0">
              {/* Normal State: Category (Slides up on desktop hover, shows on mobile) */}
              <div className="transform group-hover:-translate-y-5 transition-all duration-300 ease-in-out opacity-100 group-hover:opacity-0 flex items-center justify-between">
                <span className="font-sans text-xs font-semibold text-brand-text-muted">
                  {project.displayCategory || project.category}
                </span>
                <span className="font-mono text-[11px] text-brand-accent/80 md:hidden flex items-center gap-1">
                  View ↗
                </span>
              </div>
              
              {/* Hover State: Show Project action (Fades in on hover) */}
              <div className="absolute inset-0 transform translate-y-5 group-hover:translate-y-0 transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 hidden md:flex items-center">
                <span className="font-mono text-xs font-semibold text-brand-accent flex items-center gap-1.5">
                  Show project <span className="tracking-tighter">──→</span>
                </span>
              </div>
            </div>
          </div>

        </div>
      </Link>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Web Development" | "System Design">("All");

  const projects = PROJECTS_DATA;
  const filteredProjects = projects.filter(p => filter === "All" || p.category === filter);

  // Filter counts
  const totalCount = projects.length;
  const webCount = projects.filter(p => p.category === "Web Development").length;
  const sysCount = projects.filter(p => p.category === "System Design").length;

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-left">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-brand-text-primary mb-3 sm:mb-4 tracking-tight">
            Projects
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* Filter Section with sleek responsive pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-10 sm:mb-16 text-left select-none font-mono text-xs sm:text-sm border-b border-brand-border/60 pb-5 sm:pb-6">
          <span className="text-brand-text-muted text-xs mr-1 hidden sm:inline">Filter:</span>
          
          {/* All */}
          <button
            onClick={() => setFilter("All")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "All"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold shadow-[0_0_12px_rgba(79,209,197,0.12)]"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            All <sup className="text-[9px] opacity-75">{totalCount.toString().padStart(2, '0')}</sup>
          </button>

          {/* Web Development */}
          <button
            onClick={() => setFilter("Web Development")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "Web Development"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold shadow-[0_0_12px_rgba(79,209,197,0.12)]"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            Web Apps <sup className="text-[9px] opacity-75">{webCount.toString().padStart(2, '0')}</sup>
          </button>

          {/* System Design */}
          <button
            onClick={() => setFilter("System Design")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "System Design"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold shadow-[0_0_12px_rgba(79,209,197,0.12)]"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            System Design <sup className="text-[9px] opacity-75">{sysCount.toString().padStart(2, '0')}</sup>
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} totalCount={filteredProjects.length} />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
