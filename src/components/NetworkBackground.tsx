"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glowColor: string;
  isGateway: boolean;
  pulsePhase: number;
}

interface Packet {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
  color: string;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Setup high-DPI resolution
    const handleResize = () => {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // Theme color palette (Cyan, Violet, Sky, Emerald)
    const nodeColors = [
      { color: "#4FD1C5", glow: "rgba(79, 209, 197, 0.4)" }, // Teal / Cyan
      { color: "#8B5CF6", glow: "rgba(139, 92, 246, 0.4)" }, // Violet
      { color: "#38BDF8", glow: "rgba(56, 189, 248, 0.4)" }, // Sky Blue
      { color: "#10B981", glow: "rgba(16, 185, 129, 0.4)" }, // Emerald
    ];

    // Node population based on viewport size
    const isMobile = width < 768;
    const nodeCount = isMobile ? 32 : 65;
    const maxConnectionDistance = isMobile ? 110 : 160;
    const mouseConnectionDistance = 180;

    // Generate distributed nodes
    const nodes: Node[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const palette = nodeColors[Math.floor(Math.random() * nodeColors.length)];
      const isGateway = Math.random() > 0.85; // Gateway nodes simulate load balancers with double rings

      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.6),
        vy: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.6),
        radius: isGateway ? 3.5 : Math.random() * 1.5 + 1.8,
        color: palette.color,
        glowColor: palette.glow,
        isGateway,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Active data packets travelling across node connections
    const packets: Packet[] = [];
    const maxPackets = isMobile ? 8 : 16;

    // Mouse tracker
    const mouse = { x: -1000, y: -1000, isActive: false };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isActive = true;
    };
    const handleMouseLeave = () => {
      mouse.isActive = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    let time = 0;

    // Main render loop
    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // 1. Update and draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];

        // Motion physics
        if (!prefersReducedMotion) {
          node.x += node.vx;
          node.y += node.vy;

          // Bounce smoothly off boundaries
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;

          // Subtle cursor avoidance / attraction
          if (mouse.isActive) {
            const dx = mouse.x - node.x;
            const dy = mouse.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 140 && dist > 10) {
              const force = (140 - dist) / 140;
              node.x += (dx / dist) * force * 0.4;
              node.y += (dy / dist) * force * 0.4;
            }
          }
        }

        // Draw node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.shadowColor = node.glowColor;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for lines

        // Gateway nodes have an outer glowing pulse ring
        if (node.isGateway) {
          const pulse = (Math.sin(time + node.pulsePhase) + 1) / 2;
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + 4 + pulse * 3, 0, Math.PI * 2);
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 0.8;
          ctx.globalAlpha = 0.25 + pulse * 0.25;
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
      }

      // 2. Draw connections between nodes
      const activeConnections: [number, number][] = [];

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeA = nodes[i];
          const nodeB = nodes[j];

          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxConnectionDistance) {
            activeConnections.push([i, j]);
            const alpha = (1 - dist / maxConnectionDistance) * 0.22;

            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.strokeStyle = nodeA.color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 0.75;
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      }

      // 3. Draw connections to mouse cursor
      if (mouse.isActive) {
        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouseConnectionDistance) {
            const alpha = (1 - dist / mouseConnectionDistance) * 0.45;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = "#4FD1C5";
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      }

      // 4. Spawn and update data packets along active connections
      if (!prefersReducedMotion && activeConnections.length > 0) {
        if (packets.length < maxPackets && Math.random() < 0.08) {
          const randomConn = activeConnections[Math.floor(Math.random() * activeConnections.length)];
          packets.push({
            fromIndex: randomConn[0],
            toIndex: randomConn[1],
            progress: 0,
            speed: Math.random() * 0.012 + 0.008,
            color: nodes[randomConn[0]].color,
          });
        }

        // Render traveling data packets
        for (let p = packets.length - 1; p >= 0; p--) {
          const packet = packets[p];
          packet.progress += packet.speed;

          if (packet.progress >= 1) {
            packets.splice(p, 1);
            continue;
          }

          const from = nodes[packet.fromIndex];
          const to = nodes[packet.toIndex];
          if (!from || !to) {
            packets.splice(p, 1);
            continue;
          }

          const currentX = from.x + (to.x - from.x) * packet.progress;
          const currentY = from.y + (to.y - from.y) * packet.progress;

          ctx.beginPath();
          ctx.arc(currentX, currentY, 2, 0, Math.PI * 2);
          ctx.fillStyle = packet.color;
          ctx.shadowColor = packet.color;
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0 bg-[#fafafa] dark:bg-[#06070a] transition-colors duration-200">
      {/* 1. Razor-thin Top Horizon Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/25 dark:via-[#4FD1C5]/40 via-violet-500/20 dark:via-[#8B5CF6]/30 to-transparent z-10" />

      {/* 2. Top-Center Ambient Overhead Aura */}
      <div 
        className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[650px] sm:w-[900px] lg:w-[1100px] h-[400px] sm:h-[500px] rounded-[100%] blur-[130px] pointer-events-none opacity-25 dark:opacity-40 z-1"
        style={{
          background: "radial-gradient(ellipse at center, rgba(79, 209, 197, 0.2) 0%, rgba(139, 92, 246, 0.14) 40%, rgba(6, 7, 10, 0) 75%)",
        }}
      />

      {/* 3. Subtle CAD Background Grid (Faint architectural baseline) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.09] z-1"
        style={{
          maskImage: "radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 50% 40%, black 25%, transparent 85%)",
        }}
      >
        <defs>
          <pattern id="network-cad-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(113, 113, 122, 0.35)"
              strokeWidth="0.6"
              strokeDasharray="2 4"
            />
            <path
              d="M 0 3 L 0 -3 M -3 0 L 3 0"
              stroke="#4FD1C5"
              strokeWidth="0.75"
              opacity="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#network-cad-grid)" />
      </svg>

      {/* 4. Interactive Distributed Cloud Nodes & Fiber Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-2 pointer-events-none opacity-65 dark:opacity-100"
      />

      {/* 5. Center Radial Depth Vignette (Guarantees crisp typography contrast) */}
      <div className="hidden dark:block absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#06070a_88%)] z-3" />
      <div className="dark:hidden absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#fafafa_88%)] z-3" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafafa] dark:to-[#06070a] z-3" />

      {/* 6. Subtle Film Grain */}
      <div
        className="absolute inset-0 opacity-[0.018] mix-blend-overlay pointer-events-none z-4"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
