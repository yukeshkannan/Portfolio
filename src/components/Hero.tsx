"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";
import NetworkBackground from "./NetworkBackground";

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 md:px-12 overflow-hidden bg-brand-bg relative w-full"
    >
      {/* Distributed Cloud Nodes Background */}
      <NetworkBackground />

      {/* Main Two-Column Hero Content */}
      <div className="max-w-6xl w-full mx-auto relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Column: Name, Role, CTAs & Quick Links */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1
              variants={itemVariants}
              className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-zinc-950 dark:text-white tracking-tight uppercase leading-[0.95] mb-4 sm:mb-5 select-none"
            >
              {PORTFOLIO_CONFIG.fullName}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="font-mono text-xs sm:text-sm md:text-base text-zinc-600 dark:text-zinc-300 tracking-[0.12em] sm:tracking-[0.16em] uppercase font-semibold select-none max-w-xl leading-relaxed"
            >
              {PORTFOLIO_CONFIG.role}
            </motion.p>

            {/* Quick Action CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none z-20"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("projects");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="group w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-xl bg-brand-accent hover:bg-brand-accent/90 text-white font-mono text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-brand-accent/50"
              >
                <span>View Projects</span>
                <span className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-xl border border-zinc-300 dark:border-white/15 bg-white/80 dark:bg-black/60 hover:bg-zinc-100 dark:hover:bg-[#0f1420] hover:border-zinc-400 dark:hover:border-white/30 text-zinc-900 dark:text-white font-mono text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-200 active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer backdrop-blur-md"
              >
                <span>Download CV</span>
                <span className="text-teal-700 dark:text-[#4FD1C5] text-[11px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
              </a>
            </motion.div>

            {/* Recruiter Quick Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex items-center justify-center lg:justify-start gap-5 text-zinc-500 dark:text-zinc-400 font-mono text-xs"
            >
              <a
                href={PORTFOLIO_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">&bull;</span>
              <a
                href={PORTFOLIO_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-300 dark:text-zinc-700">&bull;</span>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Mail size={14} />
                <span>Email</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Clean Studio Portrait */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[250px] sm:w-[300px] lg:w-[350px] aspect-[4/5] rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.1] bg-zinc-100 dark:bg-[#0c0e14] shadow-xl dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <Image
                src="/yukesh-portrait.jpg"
                alt={PORTFOLIO_CONFIG.fullName}
                fill
                loading="eager"
                sizes="(max-width: 640px) 250px, (max-width: 1024px) 300px, 350px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 dark:from-[#06070a]/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
