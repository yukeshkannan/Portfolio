"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const targetEl = (e.target as Element)?.closest ? (e.target as Element) : (e.target as Node)?.parentElement;
      const isInteractive = Boolean(
        targetEl?.closest?.("a, button, [role='button'], input, textarea, select, [data-interactive='true']")
      );
      setIsHovered(isInteractive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, isVisible]);

  if (prefersReducedMotion || !isVisible) return null;

  return (
    <>
      {/* Precision Micro-Center Dot */}
      <motion.div
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
          scale: isHovered ? 0.6 : 1,
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 1200, damping: 40, mass: 0.05 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-brand-accent pointer-events-none z-50 hidden md:block shadow-[0_0_8px_#8B5CF6]"
      />

      {/* Smooth Spring Ambient Follower Ring */}
      <motion.div
        animate={{
          x: mousePos.x - 14,
          y: mousePos.y - 14,
          scale: isHovered ? 1.4 : 1,
          borderColor: isHovered ? "#4FD1C5" : "rgba(139, 92, 246, 0.4)",
          backgroundColor: isHovered ? "rgba(79, 209, 197, 0.08)" : "rgba(0,0,0,0)",
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 25,
          mass: 0.15,
        }}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border border-brand-accent/40 pointer-events-none z-50 hidden md:block backdrop-blur-[0.5px]"
      />
    </>
  );
}
