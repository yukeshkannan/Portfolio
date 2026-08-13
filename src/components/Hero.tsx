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
      className="min-h-screen flex items-center justify-center pt-28 pb-20 px-6 overflow-hidden bg-brand-bg relative w-full"
    >
      {/* Dynamic React Three Fiber 3D Background */}
      <ThreeBackground />

      {/* Overlay vignette/fade layers optimized for typography contrast and depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1)_0%,rgba(0,0,0,0.85)_100%)] pointer-events-none z-1" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg/70 pointer-events-none z-1" />
      <div className="absolute inset-0 bg-brand-bg/25 pointer-events-none z-1" />

      {/* Main Single Column Center Layout Content */}
      <div className="max-w-4xl w-full mx-auto relative z-10 flex flex-col items-center justify-center text-center pt-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center w-full"
        >
          {/* Giant Centered Name with premium hover-glow micro-interaction */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-black text-6xl sm:text-8xl lg:text-9xl text-white tracking-wide uppercase leading-[0.95] mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)] hover:drop-shadow-[0_0_30px_rgba(255,255,255,0.22)] transition-all duration-700 cursor-default select-none"
          >
            {PORTFOLIO_CONFIG.fullName}
          </motion.h1>

          {/* Premium Centered Job Role with refined tracking */}
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs sm:text-sm md:text-base lg:text-lg text-white tracking-[0.26em] uppercase font-extrabold select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
          >
            {PORTFOLIO_CONFIG.role}
          </motion.p>
        </motion.div>
      </div>

      {/* Bouncing Mouse Scroll Down Indicator at Bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center justify-center gap-3 select-none pointer-events-none">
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
