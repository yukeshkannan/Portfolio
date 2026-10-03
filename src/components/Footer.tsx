"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-bg py-10 sm:py-12 px-4 sm:px-6 md:px-12 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6">
        {/* Name and Copyright */}
        <div className="text-center md:text-left">
          <span className="font-display font-medium text-sm text-brand-text-primary block">
            {PORTFOLIO_CONFIG.name}
          </span>
          <span className="font-sans text-xs text-brand-text-muted mt-1 block">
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
              className="text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={PORTFOLIO_CONFIG.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={`mailto:${PORTFOLIO_CONFIG.email}`}
              className="text-brand-text-muted hover:text-brand-accent transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>

          <span className="h-4 w-px bg-brand-border/80 hidden sm:inline" />

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="w-12 h-12 bg-brand-accent p-[3.5px] flex items-center justify-center cursor-pointer shadow-lg transition-all duration-300 hover:shadow-[0_0_18px_rgba(139,92,246,0.65)] active:scale-95 group shrink-0"
            aria-label="Back to top"
          >
            {/* Inner White Box */}
            <div className="bg-white w-full h-full relative overflow-hidden">
              {/* Primary Icon (Slides up and out on hover) */}
              <ArrowUp
                size={20}
                className="text-brand-accent absolute inset-0 m-auto transition-transform duration-600 ease-in-out group-hover:-translate-y-12"
              />
              {/* Secondary Icon (Slides up and in on hover) */}
              <ArrowUp
                size={20}
                className="text-brand-accent absolute inset-0 m-auto transition-transform duration-600 ease-in-out translate-y-12 group-hover:translate-y-0"
              />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
