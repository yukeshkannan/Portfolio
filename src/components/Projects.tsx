"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { PROJECTS_DATA, ProjectItem } from "@/data/projects";
import ProjectMockup from "@/components/ProjectMockup";

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.25 }}
      className="w-full h-full group"
    >
      <div className="relative w-full h-full overflow-hidden rounded-2xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.2] hover:-translate-y-1 transition-all duration-300 flex flex-col shadow-sm dark:shadow-none">
        {/* Equal 16:10 Preview Container */}
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className="relative w-full aspect-[16/10] overflow-hidden shrink-0 block cursor-pointer border-b border-zinc-100 dark:border-white/[0.06]"
          >
            <ProjectMockup
              projectId={project.id}
              themeColor={project.themeColor}
              image={project.image}
              title={project.title}
            />
            <div className="absolute inset-0 bg-black/5 dark:bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </a>
        ) : (
          <div className="relative w-full aspect-[16/10] overflow-hidden shrink-0 border-b border-zinc-100 dark:border-white/[0.06]">
            <ProjectMockup
              projectId={project.id}
              themeColor={project.themeColor}
              image={project.image}
              title={project.title}
            />
          </div>
        )}

        {/* Details & Direct Action Section */}
        <div className="p-5 sm:p-6 text-left flex flex-col justify-between flex-grow gap-4">
          <div className="flex flex-col">
            <span className="font-mono text-[11px] text-teal-700 dark:text-[#4FD1C5] font-medium tracking-wide mb-1.5">
              {project.displayCategory}
            </span>

            <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-white group-hover:text-brand-accent transition-colors duration-250 tracking-tight leading-snug">
              {project.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2.5 line-clamp-3 leading-relaxed font-sans">
              {project.description}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {project.tech.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.03] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.07]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Uniform Direct Demo / GitHub Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-100 dark:border-white/[0.06] mt-auto">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/90 text-white font-mono text-[11px] font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <span>View Demo</span>
                <ExternalLink size={12} />
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.09] border border-zinc-200 dark:border-white/[0.1] text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white font-mono text-[11px] font-medium transition-colors cursor-pointer"
              >
                <Github size={13} />
                <span>GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<"All" | "Web Development" | "System Design">("All");

  const projects = PROJECTS_DATA;
  const filteredProjects = projects.filter((p) => filter === "All" || p.category === filter);

  const totalCount = projects.length;
  const webCount = projects.filter((p) => p.category === "Web Development").length;
  const sysCount = projects.filter((p) => p.category === "System Design").length;

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-7xl w-full mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 text-left">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-zinc-950 dark:text-brand-text-primary mb-3 sm:mb-4 tracking-tight">
            Projects
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-8 sm:mb-12 text-left select-none font-mono text-xs sm:text-sm border-b border-zinc-200 dark:border-brand-border/60 pb-4 sm:pb-5">
          <span className="text-zinc-500 dark:text-brand-text-muted text-xs mr-1 hidden sm:inline">Filter:</span>

          <button
            onClick={() => setFilter("All")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-200 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "All"
                ? "bg-teal-50 border-teal-500/40 text-teal-700 dark:bg-[#4FD1C5]/10 dark:border-[#4FD1C5]/40 dark:text-[#4FD1C5] font-semibold"
                : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 dark:border-brand-border/40 dark:bg-brand-card/40 dark:text-brand-text-muted dark:hover:text-white dark:hover:border-brand-border/80"
            }`}
          >
            All <sup className="text-[9px] opacity-75">{totalCount.toString().padStart(2, "0")}</sup>
          </button>

          <button
            onClick={() => setFilter("Web Development")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-200 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "Web Development"
                ? "bg-teal-50 border-teal-500/40 text-teal-700 dark:bg-[#4FD1C5]/10 dark:border-[#4FD1C5]/40 dark:text-[#4FD1C5] font-semibold"
                : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 dark:border-brand-border/40 dark:bg-brand-card/40 dark:text-brand-text-muted dark:hover:text-white dark:hover:border-brand-border/80"
            }`}
          >
            Web Apps <sup className="text-[9px] opacity-75">{webCount.toString().padStart(2, "0")}</sup>
          </button>

          <button
            onClick={() => setFilter("System Design")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-200 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "System Design"
                ? "bg-teal-50 border-teal-500/40 text-teal-700 dark:bg-[#4FD1C5]/10 dark:border-[#4FD1C5]/40 dark:text-[#4FD1C5] font-semibold"
                : "border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 hover:border-zinc-300 dark:border-brand-border/40 dark:bg-brand-card/40 dark:text-brand-text-muted dark:hover:text-white dark:hover:border-brand-border/80"
            }`}
          >
            System Design <sup className="text-[9px] opacity-75">{sysCount.toString().padStart(2, "0")}</sup>
          </button>
        </div>

        {/* Equal 2-Column Symmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 items-stretch w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
