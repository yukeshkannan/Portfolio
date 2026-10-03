"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";
import dynamic from "next/dynamic";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

// Dynamically import the WebGL Canvas wrapper to avoid SSR window/document context errors
const ThreeBackground = dynamic(() => import("./ThreeBackground"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#0D1321]/20 backdrop-blur-sm" />
});

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  // Entry animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 overflow-hidden bg-brand-bg relative w-full"
    >
      {/* Dynamic React Three Fiber 3D Background */}
      <ThreeBackground />

      {/* Subtle depth vignette that protects typography legibility while letting 3D shapes shine */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)] pointer-events-none z-1" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-transparent to-brand-bg/40 pointer-events-none z-1" />

      {/* Main Single Column Center Layout Content */}
      <div className="max-w-4xl w-full mx-auto relative z-10 flex flex-col items-center justify-center text-center pt-4 sm:pt-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center w-full"
        >
          {/* Giant Centered Name with premium hover-glow micro-interaction */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight sm:tracking-wide uppercase leading-[0.95] mb-4 sm:mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] hover:drop-shadow-[0_0_30px_rgba(255,255,255,0.22)] transition-all duration-700 cursor-default select-none"
          >
            {PORTFOLIO_CONFIG.fullName}
          </motion.h1>

          {/* Premium Centered Job Role with refined tracking */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-[10.5px] sm:text-xs md:text-sm lg:text-base text-zinc-300 tracking-[0.14em] sm:tracking-[0.22em] md:tracking-[0.26em] uppercase font-bold select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] max-w-[290px] sm:max-w-xl md:max-w-3xl leading-relaxed"
          >
            {PORTFOLIO_CONFIG.role}
          </motion.p>

          {/* Quick Action CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none z-20"
          >
            {/* 1. Explore Projects Button */}
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById("projects");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="relative group w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-xl bg-brand-accent hover:bg-brand-accent/90 text-white font-mono text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.55)] active:scale-95 flex items-center justify-center gap-2 cursor-pointer border border-brand-accent/50"
            >
              <span>Explore Projects</span>
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
            </a>

            {/* 2. Download Resume / CV Button */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group w-full sm:w-auto px-6 py-3.5 sm:py-3 rounded-xl border border-white/15 bg-black/50 hover:bg-[#0f1420] hover:border-[#4FD1C5]/60 text-white font-mono text-xs md:text-sm font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_25px_rgba(79,209,197,0.2)] active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer backdrop-blur-md"
            >
              <svg 
                className="w-4 h-4 text-[#4FD1C5] group-hover:scale-110 transition-transform" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="12" y1="18" x2="12" y2="12" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              <span>Download CV</span>
              <span className="text-[#4FD1C5] text-[11px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bouncing Mouse Scroll Down Indicator at Bottom */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center justify-center gap-2.5 select-none pointer-events-none">
        <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-brand-text-muted/80 drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]">
          scroll
        </span>
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{
            duration: 2.0,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-[22px] h-[36px] rounded-full border border-brand-border flex justify-center pt-2 bg-brand-bg/30 backdrop-blur-[1px] shadow-[0_0_12px_rgba(0,0,0,0.1)]"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [-6, 12],
                    opacity: [0, 1, 1, 0]
                  }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.2, 0.8, 1]
            }}
            className="text-brand-accent flex items-center justify-center"
          >
            <svg
              className="w-3 h-3 drop-shadow-[0_0_4px_rgba(139,92,246,0.5)] text-brand-accent"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.0"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
