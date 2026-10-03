"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SnappedDetails {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: string;
}

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [snappedElement, setSnappedElement] = useState<SnappedDetails | null>(null);
  const [isOverPhone, setIsOverPhone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const checkPhoneElement = (el: Element | null) => {
      return Boolean(el?.closest?.(".iphone-no-cursor, [data-no-cursor='true']"));
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const targetEl = (e.target as Element)?.closest ? (e.target as Element) : (e.target as Node)?.parentElement;
      if (checkPhoneElement(targetEl as Element)) {
        setIsOverPhone(true);
        setSnappedElement(null);
      } else {
        setIsOverPhone(false);
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const targetEl = (e.target as Element)?.closest ? (e.target as Element) : (e.target as Node)?.parentElement;
      // Never snap or draw cyan border over the iPhone simulator elements
      if (checkPhoneElement(targetEl as Element)) {
        setIsOverPhone(true);
        setSnappedElement(null);
        return;
      }

      setIsOverPhone(false);

      const target = (targetEl as Element)?.closest?.("a, button, [role='button'], .magnetic-snap");
      if (target) {
        const rect = target.getBoundingClientRect();
        const style = window.getComputedStyle(target);
        
        // Add a small padding offset so the snapping border frames the button beautifully
        const padding = 6; 
        setSnappedElement({
          x: rect.left - padding,
          y: rect.top - padding,
          width: rect.width + padding * 2,
          height: rect.height + padding * 2,
          borderRadius: style.borderRadius || "8px",
        });
      } else {
        setSnappedElement(null);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  const isSnapped = snappedElement !== null;

  return (
    <>
      {/* Inner Glowing Precision Dot (Follows mouse position instantly) */}
      <motion.div
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
          scale: isSnapped || isOverPhone ? 0 : 1, // Hides the dot when snapped or over the phone
          opacity: isOverPhone ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 1200, damping: 40, mass: 0.05 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-brand-accent pointer-events-none z-50 hidden md:block shadow-[0_0_8px_#8B5CF6]"
      />

      {/* Outer Spring Follower (Snaps and morphs around clickable elements) */}
      <motion.div
        animate={{
          x: isSnapped ? snappedElement.x : mousePos.x - 12,
          y: isSnapped ? snappedElement.y : mousePos.y - 12,
          width: isSnapped ? snappedElement.width : 24,
          height: isSnapped ? snappedElement.height : 24,
          borderRadius: isSnapped ? snappedElement.borderRadius : "50%",
          borderColor: isSnapped ? "#4FD1C5" : "rgba(139, 92, 246, 0.35)",
          backgroundColor: isSnapped ? "rgba(79, 209, 197, 0.04)" : "rgba(0,0,0,0)",
          opacity: isOverPhone ? 0 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: isSnapped ? 380 : 260,
          damping: isSnapped ? 26 : 24,
          mass: isSnapped ? 0.7 : 0.12,
        }}
        className="fixed top-0 left-0 border pointer-events-none z-50 hidden md:block"
        style={{
          borderWidth: isSnapped ? "2px" : "1px",
          boxShadow: isSnapped ? "0 0 15px rgba(79, 209, 197, 0.15)" : "none",
        }}
      />
    </>
  );
}
