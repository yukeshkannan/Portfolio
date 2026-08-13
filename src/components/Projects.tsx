"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PROJECTS_DATA, ProjectItem } from "@/data/projects";
import ProjectMockup from "@/components/ProjectMockup";

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const isLarge = index % 4 === 0 || index % 4 === 3;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`w-full group h-full ${isLarge ? "md:col-span-2" : "md:col-span-1"}`}
    >
      <Link
        href={`/projects/${project.id}`}
        className="flex flex-col w-full cursor-pointer h-full"
      >
        {/* Card Wrapper (Unified background, border, shadow, and lift transition) */}
        <div className={`relative w-full h-full overflow-hidden rounded-[20px] bg-[#0c0c10]/90 border border-brand-border/30 hover:border-brand-accent/30 hover:shadow-[0_20px_40px_rgba(139,92,246,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col ${isLarge ? "md:flex-row" : ""}`}>
          
          {/* Image Container with overflow hidden to clip zoom */}
          <div className={`relative overflow-hidden shrink-0 ${isLarge ? "w-full md:w-[58%] aspect-[16/11] md:aspect-auto" : "w-full aspect-[16/11]"}`}>
            <ProjectMockup projectId={project.id} themeColor={project.themeColor} />
            {/* Subtle dark overlay on hover */}
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          {/* Details Section inside the card container */}
          <div className={`p-6 text-left flex flex-col justify-between flex-grow ${isLarge ? "md:p-8 md:w-[42%]" : ""}`}>
            <div className="flex flex-col justify-center h-full">
              <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-brand-accent transition-colors duration-250 tracking-tight leading-snug">
                {project.title}
              </h3>
              
              {/* Show project description only on large cards */}
              {isLarge && (
                <p className="text-xs text-brand-text-muted mt-3 line-clamp-3 md:line-clamp-4 leading-relaxed font-sans font-light">
                  {project.description}
                </p>
              )}

              {/* Show tech tags as badges in large cards */}
              {isLarge && project.tech && (
                <div className="flex flex-wrap gap-1.5 mt-4">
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
              {/* Normal State: Category (Slides up and fades out on hover) */}
              <div className="transform group-hover:-translate-y-5 transition-all duration-300 ease-in-out opacity-100 group-hover:opacity-0 flex items-center">
                <span className="font-sans text-xs font-semibold text-brand-text-muted">
                  {project.displayCategory || project.category}
                </span>
              </div>
              
              {/* Hover State: Show Project action (Fades in and slides up from below on hover) */}
              <div className="absolute inset-0 transform translate-y-5 group-hover:translate-y-0 transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 flex items-center">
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
    <section id="projects" className="py-32 px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-left">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-brand-text-primary mb-4 tracking-tight">
            Projects
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* Filter Section matching tamalsen.dev exact typography */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-16 text-left select-none font-mono text-sm border-b border-brand-border/60 pb-6">
          <span className="text-brand-text-muted">Filter by</span>
          
          {/* All */}
          <button
            onClick={() => setFilter("All")}
            className={`transition-colors duration-250 flex items-center gap-1 cursor-pointer ${
              filter === "All" ? "text-brand-accent font-semibold" : "text-brand-text-muted hover:text-white"
            }`}
          >
            All <sup className="text-[10px] text-brand-text-muted/70">{totalCount.toString().padStart(2, '0')}</sup>
          </button>
          
          <span className="text-brand-border/80">/</span>

          {/* Web Development */}
          <button
            onClick={() => setFilter("Web Development")}
            className={`transition-colors duration-250 flex items-center gap-1 cursor-pointer ${
              filter === "Web Development" ? "text-brand-accent font-semibold" : "text-brand-text-muted hover:text-white"
            }`}
          >
            Web Development <sup className="text-[10px] text-brand-text-muted/70">{webCount.toString().padStart(2, '0')}</sup>
          </button>

          <span className="text-brand-border/80">/</span>

          {/* System Design */}
          <button
            onClick={() => setFilter("System Design")}
            className={`transition-colors duration-250 flex items-center gap-1 cursor-pointer ${
              filter === "System Design" ? "text-brand-accent font-semibold" : "text-brand-text-muted hover:text-white"
            }`}
          >
            System Design <sup className="text-[10px] text-brand-text-muted/70">{sysCount.toString().padStart(2, '0')}</sup>
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
