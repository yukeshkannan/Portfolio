"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface SignalBeam {
  axis: "x" | "y";
  trackPos: number;
  head: number;
  dir: 1 | -1;
  length: number;
  speed: number;
  alpha: number;
}

const GRID_SIZE = 64;

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = window.devicePixelRatio || 1;
    let isDark = document.documentElement.classList.contains("dark");

    const syncTheme = () => {
      isDark = document.documentElement.classList.contains("dark");
    };

    const handleResize = () => {
      if (!canvas) return;
      dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("theme-change", syncTheme);

    const isMobile = width < 768;
    const maxBeams = isMobile ? 3 : 6;
    const beams: SignalBeam[] = [];

    const spawnBeam = (): SignalBeam => {
      const axis: "x" | "y" = Math.random() > 0.45 ? "x" : "y";
      const dir: 1 | -1 = Math.random() > 0.5 ? 1 : -1;
      const length = 90 + Math.random() * 80;
      const speed = (1.35 + Math.random() * 0.9) * (isMobile ? 0.85 : 1);

      if (axis === "x") {
        const rows = Math.max(2, Math.floor(height / GRID_SIZE));
        const trackIndex = 1 + Math.floor(Math.random() * Math.max(1, rows - 1));
        return {
          axis,
          trackPos: trackIndex * GRID_SIZE,
          head: dir === 1 ? -20 : width + 20,
          dir,
          length,
          speed,
          alpha: 0.65 + Math.random() * 0.3,
        };
      }

      const cols = Math.max(2, Math.floor(width / GRID_SIZE));
      const trackIndex = 1 + Math.floor(Math.random() * Math.max(1, cols - 1));
      return {
        axis,
        trackPos: trackIndex * GRID_SIZE,
        head: dir === 1 ? -20 : height + 20,
        dir,
        length,
        speed,
        alpha: 0.65 + Math.random() * 0.3,
      };
    };

    // Seed initial staggered beams across viewport so scene feels alive immediately
    for (let i = 0; i < Math.min(3, maxBeams); i++) {
      const b = spawnBeam();
      b.head = b.axis === "x" ? Math.random() * width : Math.random() * height;
      beams.push(b);
    }

    let lastSpawn = performance.now();

    const drawGrid = () => {
      const lineColor = isDark ? "rgba(255, 255, 255, 0.045)" : "rgba(24, 24, 27, 0.048)";
      const tickColor = isDark ? "rgba(59, 130, 246, 0.18)" : "rgba(37, 99, 235, 0.16)";

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();

      for (let x = GRID_SIZE; x < width; x += GRID_SIZE) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = GRID_SIZE; y < height; y += GRID_SIZE) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Subtle architectural crosshairs at grid intersections
      ctx.strokeStyle = tickColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = GRID_SIZE; x < width; x += GRID_SIZE) {
        for (let y = GRID_SIZE; y < height; y += GRID_SIZE) {
          ctx.moveTo(x - 2.5, y + 0.5);
          ctx.lineTo(x + 3.5, y + 0.5);
          ctx.moveTo(x + 0.5, y - 2.5);
          ctx.lineTo(x + 0.5, y + 3.5);
        }
      }
      ctx.stroke();
    };

    const drawBeams = (now: number) => {
      if (!prefersReducedMotion && beams.length < maxBeams && now - lastSpawn > 950) {
        beams.push(spawnBeam());
        lastSpawn = now;
      }

      for (let i = beams.length - 1; i >= 0; i--) {
        const beam = beams[i];
        if (!prefersReducedMotion) {
          beam.head += beam.dir * beam.speed;
        }

        const tail = beam.head - beam.dir * beam.length;
        const outOfBounds =
          beam.axis === "x"
            ? (beam.dir === 1 && tail > width + 40) || (beam.dir === -1 && tail < -40)
            : (beam.dir === 1 && tail > height + 40) || (beam.dir === -1 && tail < -40);

        if (outOfBounds) {
          beams.splice(i, 1);
          continue;
        }

        const x0 = beam.axis === "x" ? tail : beam.trackPos + 0.5;
        const y0 = beam.axis === "y" ? tail : beam.trackPos + 0.5;
        const x1 = beam.axis === "x" ? beam.head : beam.trackPos + 0.5;
        const y1 = beam.axis === "y" ? beam.head : beam.trackPos + 0.5;

        const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
        if (isDark) {
          gradient.addColorStop(0, "rgba(59, 130, 246, 0)");
          gradient.addColorStop(0.65, `rgba(59, 130, 246, ${0.38 * beam.alpha})`);
          gradient.addColorStop(1, `rgba(147, 197, 253, ${0.85 * beam.alpha})`);
        } else {
          gradient.addColorStop(0, "rgba(37, 99, 235, 0)");
          gradient.addColorStop(0.65, `rgba(37, 99, 235, ${0.28 * beam.alpha})`);
          gradient.addColorStop(1, `rgba(37, 99, 235, ${0.72 * beam.alpha})`);
        }

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        // Crisp subtle leading pulse point
        ctx.beginPath();
        ctx.arc(x1, y1, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(147, 197, 253, ${0.9 * beam.alpha})`
          : `rgba(37, 99, 235, ${0.8 * beam.alpha})`;
        ctx.fill();
      }
    };

    const render = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      drawBeams(now);

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("theme-change", syncTheme);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 bg-[#fafafa] dark:bg-[#050608] transition-colors duration-200">
      {/* Top 1px Architectural Horizon Hairline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 dark:via-blue-500/45 to-transparent z-10" />

      {/* Subtle Overhead Cobalt Ambient Aura */}
      <div
        className="absolute top-[-28%] left-1/2 -translate-x-1/2 w-[680px] sm:w-[950px] lg:w-[1150px] h-[420px] sm:h-[520px] rounded-full blur-[130px] pointer-events-none opacity-25 dark:opacity-35 z-1"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.24) 0%, rgba(37, 99, 235, 0.1) 45%, rgba(0, 0, 0, 0) 75%)",
        }}
      />

      {/* Precision Architectural Grid + Signal Beams Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-2 pointer-events-none"
      />

      {/* Smooth Radial & Bottom Vignette for Clean Section Transitions */}
      <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#000000_92%)] z-3" />
      <div className="dark:hidden absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#fafafa_92%)] z-3" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafafa] dark:to-black z-3" />
    </div>
  );
}
