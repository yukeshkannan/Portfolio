"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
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
      <div
        className={`relative w-full h-full overflow-hidden rounded-[20px] bg-[#0c0c10] border border-white/[0.08] hover:border-white/[0.2] hover:-translate-y-1 transition-all duration-300 flex flex-col ${
          isLarge ? "md:flex-row" : ""
        }`}
      >
        {/* Preview Image Container */}
        {project.live ? (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live demo`}
            className={`relative overflow-hidden shrink-0 block cursor-pointer ${
              isLarge ? "w-full md:w-[52%] aspect-[16/11] md:aspect-auto md:min-h-[300px]" : "w-full aspect-[16/10]"
            }`}
          >
            <ProjectMockup
              projectId={project.id}
              themeColor={project.themeColor}
              image={project.image}
              title={project.title}
            />
            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </a>
        ) : (
          <div
            className={`relative overflow-hidden shrink-0 ${
              isLarge ? "w-full md:w-[52%] aspect-[16/11] md:aspect-auto md:min-h-[300px]" : "w-full aspect-[16/10]"
            }`}
          >
            <ProjectMockup
              projectId={project.id}
              themeColor={project.themeColor}
              image={project.image}
              title={project.title}
            />
          </div>
        )}

        {/* Details & Direct Action Section */}
        <div
          className={`p-5 sm:p-6 text-left flex flex-col justify-between flex-grow gap-4 ${
            isLarge ? "md:p-7 md:w-[48%]" : ""
          }`}
        >
          <div className="flex flex-col">
            <span className="font-mono text-[10.5px] text-[#4FD1C5] font-medium tracking-wide mb-1.5">
              {project.displayCategory}
            </span>

            <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-brand-accent transition-colors duration-250 tracking-tight leading-snug">
              {project.title}
            </h3>

            <p className="text-xs sm:text-[13px] text-zinc-400 mt-2.5 line-clamp-3 leading-relaxed font-sans font-light">
              {project.description}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {project.tech.slice(0, isLarge ? 6 : 4).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-white/[0.03] text-zinc-300 border border-white/[0.07]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Direct Demo / GitHub Actions */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/[0.06]">
            {project.live ? (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-accent hover:bg-brand-accent/90 text-white font-mono text-[11px] font-semibold tracking-wide transition-colors cursor-pointer"
              >
                <span>View Demo</span>
                <ExternalLink size={12} />
              </a>
            ) : (
              <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] text-zinc-400 font-mono text-[11px]">
                Architecture Preview
              </span>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] text-zinc-200 hover:text-white font-mono text-[11px] font-medium transition-colors cursor-pointer"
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
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-6xl w-full mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-left">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-brand-text-primary mb-3 sm:mb-4 tracking-tight">
            Projects
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-10 sm:mb-16 text-left select-none font-mono text-xs sm:text-sm border-b border-brand-border/60 pb-5 sm:pb-6">
          <span className="text-brand-text-muted text-xs mr-1 hidden sm:inline">Filter:</span>

          <button
            onClick={() => setFilter("All")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "All"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            All <sup className="text-[9px] opacity-75">{totalCount.toString().padStart(2, "0")}</sup>
          </button>

          <button
            onClick={() => setFilter("Web Development")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "Web Development"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            Web Apps <sup className="text-[9px] opacity-75">{webCount.toString().padStart(2, "0")}</sup>
          </button>

          <button
            onClick={() => setFilter("System Design")}
            className={`py-1.5 px-3 rounded-lg border transition-all duration-250 flex items-center gap-1.5 cursor-pointer text-xs ${
              filter === "System Design"
                ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-[#4FD1C5] font-semibold"
                : "border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border/80"
            }`}
          >
            System Design <sup className="text-[9px] opacity-75">{sysCount.toString().padStart(2, "0")}</sup>
          </button>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch w-full">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                totalCount={filteredProjects.length}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
