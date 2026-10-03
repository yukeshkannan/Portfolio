"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "home", href: "/#home", id: "home", code: "01", label: "// home" },
  { name: "tech stack", href: "/#tech-stack", id: "tech-stack", code: "02", label: "// expertise" },
  { name: "projects", href: "/#projects", id: "projects", code: "03", label: "// projects" },
  { name: "experience", href: "/#experience", id: "experience", code: "04", label: "// experience" },
  { name: "contact", href: "/#contact", id: "contact", code: "05", label: "// contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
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

  // Intersection Observer to trace currently visible viewport section
  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["home", "tech-stack", "projects", "experience", "contact"];
    const visibleSections: Record<string, boolean> = {};
    let observer: IntersectionObserver;

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleSections[entry.target.id] = entry.isIntersecting;
          });

          // Determine active section by finding which visible section's center is closest to the viewport's center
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
          rootMargin: "-20% 0px -40% 0px", // Observe changes across most of the viewport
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

  // Programmatic scroll navigation to hide URL hashes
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
      // Short delay to allow route navigation before scrolling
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
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 border-b border-white/[0.05] backdrop-blur-md py-3.5 sm:py-4 px-4 sm:px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        {/* Brand Logo 'Yukesh._.' */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, "/#home", "home")}
          className="font-mono text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-[#4FD1C5] flex items-center select-none"
        >
          {PORTFOLIO_CONFIG.name}
          <span className="text-white">.</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="text-brand-accent"
          >
            _
          </motion.span>
          <span className="text-white">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === "/" ? activeSection === link.id : false;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                className="group flex flex-col items-center select-none cursor-pointer"
              >
                {/* Index Number */}
                <span
                  className={`font-mono text-[9px] tracking-widest transition-colors duration-250 ${
                    isActive ? "text-brand-accent font-bold" : "text-brand-text-muted group-hover:text-white"
                  }`}
                >
                  {link.code}
                </span>
                {/* Double-slashed Label */}
                <span
                  className={`font-mono text-xs md:text-sm tracking-wide mt-0.5 transition-colors duration-250 ${
                    isActive ? "text-[#4FD1C5] font-semibold" : "text-brand-text-muted group-hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl border border-white/10 bg-[#0c0c11] text-brand-text-primary hover:text-white hover:border-[#4FD1C5]/40 active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-sm"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X size={20} className="text-[#4FD1C5]" /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen / Sliding Drawer Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="fixed inset-0 top-[61px] z-40 bg-black/95 backdrop-blur-2xl border-b border-white/10 flex flex-col justify-between p-6 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-2 pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#4FD1C5] font-semibold mb-2">
                Navigation
              </span>

              {navLinks.map((link, idx) => {
                const isActive = pathname === "/" ? activeSection === link.id : false;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.id)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.2 }}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                      isActive
                        ? "bg-[#4FD1C5]/10 border-[#4FD1C5]/40 text-white shadow-[0_0_15px_rgba(79,209,197,0.15)]"
                        : "bg-white/[0.02] border-white/[0.06] text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs ${isActive ? "text-[#4FD1C5] font-bold" : "text-brand-accent"}`}>
                        {link.code}
                      </span>
                      <span className="font-mono text-sm uppercase tracking-wider font-semibold">
                        {link.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className={`transition-transform ${isActive ? "text-[#4FD1C5] translate-x-0.5 -translate-y-0.5" : "text-zinc-600"}`}
                    />
                  </motion.a>
                );
              })}
            </div>

            {/* Mobile Drawer Bottom Quick Action */}
            <div className="pt-6 border-t border-white/[0.08] flex flex-col gap-3">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 px-4 rounded-xl bg-brand-accent hover:bg-brand-accent/90 text-white font-mono text-xs font-semibold tracking-wider uppercase text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.35)]"
              >
                <span>Download Resume</span>
                <span>↗</span>
              </a>
              <span className="font-mono text-[9px] text-zinc-500 text-center tracking-widest uppercase">
                {PORTFOLIO_CONFIG.email}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
