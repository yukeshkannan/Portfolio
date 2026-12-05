"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/#home", id: "home" },
  { name: "Projects", href: "/#projects", id: "projects" },
  { name: "Experience", href: "/#experience", id: "experience" },
  { name: "Technical Skills", href: "/#tech-stack", id: "tech-stack" },
  { name: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["home", "projects", "experience", "tech-stack", "contact"];
    const visibleSections: Record<string, boolean> = {};
    let observer: IntersectionObserver;

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleSections[entry.target.id] = entry.isIntersecting;
          });

          let active = "";
          let minDistance = Infinity;
          const middleOfScreen = window.innerHeight / 2;

          sections.forEach((id) => {
            if (visibleSections[id]) {
              const el = document.getElementById(id);
              if (el) {
                const rect = el.getBoundingClientRect();
                const sectionMiddle = rect.top + rect.height / 2;
                const distance = Math.abs(sectionMiddle - middleOfScreen);
                if (distance < minDistance) {
                  minDistance = distance;
                  active = id;
                }
              }
            }
          });

          if (active) {
            setActiveSection(active);
          }
        },
        {
          threshold: 0,
          rootMargin: "-20% 0px -40% 0px",
        }
      );

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push("/");
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 250);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-black/85 border-b border-zinc-200 dark:border-white/[0.06] backdrop-blur-md transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 h-16 flex justify-between items-center">
          {/* Brand Wordmark */}
          <Link
            href="/#home"
            onClick={(e) => handleNavClick(e, "/#home", "home")}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white flex items-center select-none"
          >
            {PORTFOLIO_CONFIG.name}
            <span className="text-brand-accent">.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => {
              const isActive = pathname === "/" ? activeSection === link.id : false;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={`relative py-1 font-sans text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-brand-accent rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#0c0c11] text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/25 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 top-16 z-40 bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10 flex flex-col justify-between p-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2 pt-2">
              {navLinks.map((link) => {
                const isActive = pathname === "/" ? activeSection === link.id : false;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-colors ${
                      isActive
                        ? "bg-zinc-100 border-zinc-300 text-zinc-950 dark:bg-white/[0.06] dark:border-white/[0.18] dark:text-white"
                        : "bg-zinc-50/70 border-zinc-200/80 text-zinc-600 hover:bg-zinc-100 dark:bg-white/[0.02] dark:border-white/[0.06] dark:text-zinc-300 dark:hover:bg-white/[0.04] dark:hover:text-white"
                    }`}
                  >
                    <span className="font-sans text-sm font-medium">{link.name}</span>
                    <ArrowUpRight
                      size={16}
                      className={isActive ? "text-brand-accent" : "text-zinc-400 dark:text-zinc-600"}
                    />
                  </a>
                );
              })}
            </div>

            <div className="pt-6 border-t border-zinc-200 dark:border-white/[0.08] text-center">
              <span className="font-mono text-xs text-zinc-500">
                {PORTFOLIO_CONFIG.email}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
