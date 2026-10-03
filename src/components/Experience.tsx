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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-5 sm:pb-6 border-b border-white/[0.08] mb-6 sm:mb-8 gap-3 sm:gap-4 text-left">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#4FD1C5] font-semibold block mb-1">
              Career
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight">
              Experience
            </h2>
          </div>
          <span className="font-mono text-xs text-zinc-500">
            2025 — Present
          </span>
        </div>

        {/* Minimal & Punchy Experience Cards */}
        <div className="flex flex-col gap-4 sm:gap-5">
          {experiences.map((exp, index) => {
            const isCurrent = exp.isCurrent;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                className="group relative rounded-2xl bg-[#0c0c11] border border-white/[0.08] hover:border-white/[0.2] p-5 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 text-left"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/[0.06]">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-brand-accent transition-colors flex items-center gap-2">
                      <span>{exp.role}</span>
                      <ArrowUpRight
                        size={18}
                        className="text-zinc-600 group-hover:text-brand-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </h3>
                    <div className="text-sm font-medium text-[#4FD1C5] mt-1">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:self-center">
                    {isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Current
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.07]">
                        {exp.type}
                      </span>
                    )}
                    <span className="font-mono text-xs text-zinc-400">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* 1-Line Impact Summary */}
                <p className="text-sm sm:text-base text-zinc-300 font-sans font-light mt-4 leading-relaxed">
                  {exp.summary}
                </p>

                {/* Minimal Tech Pills */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-zinc-400 group-hover:text-zinc-300 transition-colors"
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
