"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-bg py-10 sm:py-12 px-4 sm:px-6 md:px-12 border-t border-zinc-200 dark:border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        {/* Name and Copyright */}
        <div className="text-center md:text-left">
          <span className="font-display font-medium text-sm text-zinc-950 dark:text-brand-text-primary block">
            {PORTFOLIO_CONFIG.name}
          </span>
          <span className="font-sans text-xs text-zinc-600 dark:text-brand-text-muted mt-1 block">
            © {new Date().getFullYear()} {PORTFOLIO_CONFIG.fullName}. All rights reserved.
          </span>
        </div>

        {/* Social Icons & Back to Top */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-brand-accent dark:text-brand-text-muted dark:hover:text-brand-accent transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-brand-accent dark:text-brand-text-muted dark:hover:text-brand-accent transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="text-zinc-500 hover:text-brand-accent dark:text-brand-text-muted dark:hover:text-brand-accent transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          <span className="h-4 w-px bg-zinc-200 dark:bg-brand-border/80 hidden sm:inline" />

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/25 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0 shadow-sm dark:shadow-none"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
