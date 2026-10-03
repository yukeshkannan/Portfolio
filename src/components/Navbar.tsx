"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

const navLinks = [
  { name: "home", href: "/#home", id: "home", code: "01", label: "// home" },
  { name: "tech stack", href: "/#tech-stack", id: "tech-stack", code: "02", label: "// expertise" },
  { name: "projects", href: "/#projects", id: "projects", code: "03", label: "// projects" },
  { name: "experience", href: "/#experience", id: "experience", code: "04", label: "// experience" },
  { name: "contact", href: "/#contact", id: "contact", code: "05", label: "// contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const router = useRouter();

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
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 border-b border-white/[0.05] backdrop-blur-md py-4 px-6 md:px-12 flex justify-between items-center">
      {/* Brand Logo 'Yukesh._.' */}
      <Link
        href="/#home"
        onClick={(e) => handleNavClick(e, "/#home", "home")}
        className="font-mono text-xl md:text-2xl font-bold tracking-tight text-[#4FD1C5] flex items-center select-none"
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

      {/* Navigation Links */}
      <nav className="flex items-center gap-6 md:gap-10 overflow-x-auto scrollbar-none max-w-full pl-4">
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
    </header>
  );
}
