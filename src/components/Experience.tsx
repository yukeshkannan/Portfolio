"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

export default function Experience() {
  const experiences = PORTFOLIO_CONFIG.experience;

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 sm:pb-6 border-b border-zinc-200 dark:border-white/[0.08] mb-6 sm:mb-8 gap-3 sm:gap-4 text-left">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-zinc-950 dark:text-white tracking-tight">
              Experience
            </h2>
            <div className="w-12 h-1 bg-brand-accent rounded mt-3" />
          </div>
          <span className="font-mono text-xs text-zinc-500">
            2024 — Present
          </span>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {experiences.map((exp, index) => {
            const isCurrent = exp.isCurrent;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                className="group relative rounded-2xl bg-white dark:bg-[#0c0c11] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] p-5 sm:p-7 transition-colors duration-300 text-left shadow-sm dark:shadow-none"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-zinc-100 dark:border-white/[0.06]">
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-white group-hover:text-brand-accent transition-colors flex items-center gap-2">
                      <span>{exp.role}</span>
                      <ArrowUpRight
                        size={17}
                        className="text-zinc-400 dark:text-zinc-600 group-hover:text-brand-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </h3>
                    <div className="text-sm font-medium text-teal-700 dark:text-[#4FD1C5] mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:self-center">
                    {isCurrent ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 font-mono text-[11px] font-medium">
                        Current
                      </span>
                    ) : (
                      <span className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.07]">
                        {exp.type}
                      </span>
                    )}
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Concise Key Contributions */}
                <ul className="mt-4 flex flex-col gap-2">
                  {exp.highlights.map((highlight, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-sans leading-relaxed">
                      <span className="text-zinc-400 dark:text-zinc-600 select-none mt-0.5">&mdash;</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-zinc-100 dark:border-white/[0.05]">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.02] border border-zinc-200 dark:border-white/[0.06] text-zinc-700 dark:text-zinc-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
