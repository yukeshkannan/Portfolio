"use client";

import React, { useRef, useState, useEffect } from "react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
  glowColor?: string;
}

interface TechGroup {
  title: string;
  items: TechItem[];
}

interface TechStack3DProps {
  techGroups: TechGroup[];
  activeLayer: number | null;
  setActiveLayer: (index: number | null) => void;
}

export default function TechStack3D({ techGroups, activeLayer, setActiveLayer }: TechStack3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // References for the 4 separate rows (one for each category)
  const itemRefsRow1 = useRef<(HTMLDivElement | null)[]>([]); // Frontend
  const itemRefsRow2 = useRef<(HTMLDivElement | null)[]>([]); // Backend
  const itemRefsRow3 = useRef<(HTMLDivElement | null)[]>([]); // Architectures
  const itemRefsRow4 = useRef<(HTMLDivElement | null)[]>([]); // Cloud

  // Split all 48 skills into 4 balanced rows of exactly 12 items each
  const allSkills = React.useMemo(() => {
    return techGroups.flatMap((group) => group.items);
  }, [techGroups]);

  const frontendItems = React.useMemo(() => {
    return allSkills.filter(item => 
      [
        "javascript", "typescript", "react", "next.js", "vite", "redux", 
        "tailwind css", "shadcn ui", "bootstrap", "framer motion", "three.js", "react three fiber"
      ].includes(item.name.toLowerCase())
    );
  }, [allSkills]);

  const backendItems = React.useMemo(() => {
    return allSkills.filter(item => 
      [
        "node.js", "express", "mongodb", "mongoose", "mysql", "redis", 
        "rest apis", "graphql", "jwt", "oauth 2.0", "nginx", "system design"
      ].includes(item.name.toLowerCase())
    );
  }, [allSkills]);

  const cloudItems = React.useMemo(() => {
    return allSkills.filter(item => 
      [
        "docker", "aws ec2", "aws lambda", "aws ecs", "aws s3", 
        "rds & aurora", "dynamodb", "vpc", "aws cloudfront", "route53", 
        "aws api gateway", "auto scaling"
      ].includes(item.name.toLowerCase())
    );
  }, [allSkills]);

  const architectureItems = React.useMemo(() => {
    const frontendNames = [
      "javascript", "typescript", "react", "next.js", "vite", "redux", 
      "tailwind css", "shadcn ui", "bootstrap", "framer motion", "three.js", "react three fiber"
    ];
    const backendNames = [
      "node.js", "express", "mongodb", "mongoose", "mysql", "redis", 
      "rest apis", "graphql", "jwt", "oauth 2.0", "nginx", "system design"
    ];
    const cloudNames = [
      "docker", "aws ec2", "aws lambda", "aws ecs", "aws s3", 
      "rds & aurora", "dynamodb", "vpc", "aws cloudfront", "route53", 
      "aws api gateway", "auto scaling"
    ];
    
    return allSkills.filter(item => 
      !frontendNames.includes(item.name.toLowerCase()) &&
      !backendNames.includes(item.name.toLowerCase()) &&
      !cloudNames.includes(item.name.toLowerCase())
    );
  }, [allSkills]);

  // Dragging states
  const isDragging = useRef(false);
  const lastX = useRef(0);

  // Rotation angles (in degrees) and auto-rotation velocities for the 4 rows
  const angleRow1 = useRef(0);   // Frontend
  const angleRow2 = useRef(90);  // Backend
  const angleRow3 = useRef(180); // Architectures
  const angleRow4 = useRef(270); // Cloud
  
  const velocity = useRef(0.28); // Auto-rotation base speed
  const isHovered = useRef(false);

  // Dynamic radius based on screen size
  const [radius, setRadius] = useState(250);

  // Interactive 3D tilt state following cursor
  const [tilt, setTilt] = useState({ rx: -10, ry: 0 });

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 380) {
        setRadius(108); // Compact mobile
      } else if (w < 640) {
        setRadius(128); // Regular mobile
      } else if (w < 1024) {
        setRadius(185); // Tablet
      } else {
        setRadius(270); // Desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Gyroscope tilt offsets (max X: +/- 8deg, Y: +/- 12deg)
      const rxOffset = -(y / (rect.height / 2)) * 8;
      const ryOffset = (x / (rect.width / 2)) * 12;
      
      setTilt({
        rx: -10 + rxOffset,
        ry: ryOffset,
      });
    };

    const handleMouseLeave = () => {
      setTilt({ rx: -10, ry: 0 });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  // Main animation frame clock loop
  useEffect(() => {
    let frameId: number;

    const tick = () => {
      const baseSpeed = 0.28;
      const targetSpeed = isHovered.current ? 0.05 : baseSpeed;
      
      // Smoothly update velocity
      velocity.current += (targetSpeed - velocity.current) * 0.1;

      if (!isDragging.current) {
        // Alternating directions for the 4 rows
        angleRow1.current += velocity.current;       // Row 1 (Frontend) - Clockwise
        angleRow2.current -= velocity.current * 0.9; // Row 2 (Backend) - Counter-Clockwise
        angleRow3.current += velocity.current * 1.1; // Row 3 (Architecture) - Clockwise
        angleRow4.current -= velocity.current * 0.8; // Row 4 (Cloud) - Counter-Clockwise
      }

      // 1. Update Row 1 (Frontend, y = -105px)
      const N1 = frontendItems.length;
      if (N1 > 0) {
        const step = 360 / N1;
        frontendItems.forEach((_, idx) => {
          const el = itemRefsRow1.current[idx];
          if (!el) return;
          const currentAngle = (idx * step + angleRow1.current) % 360;
          const rad = (currentAngle * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;
          const normZ = Math.cos(rad);
          const scale = 0.72 + (normZ + 1) * 0.2;
          const opacity = 0.12 + (normZ + 1) * 0.44;
          const blurAmt = (1 - (normZ + 1) / 2) * 3.5;
          const zIndex = Math.round((normZ + 1) * 100);

          el.style.transform = `translate3d(${x}px, -105px, ${z}px) scale(${scale})`;
          el.style.opacity = `${opacity}`;
          el.style.zIndex = `${zIndex}`;
          el.style.filter = `blur(${blurAmt}px)`;
        });
      }

      // 2. Update Row 2 (Backend, y = -35px)
      const N2 = backendItems.length;
      if (N2 > 0) {
        const step = 360 / N2;
        backendItems.forEach((_, idx) => {
          const el = itemRefsRow2.current[idx];
          if (!el) return;
          const currentAngle = (idx * step + angleRow2.current) % 360;
          const rad = (currentAngle * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;
          const normZ = Math.cos(rad);
          const scale = 0.72 + (normZ + 1) * 0.2;
          const opacity = 0.12 + (normZ + 1) * 0.44;
          const blurAmt = (1 - (normZ + 1) / 2) * 3.5;
          const zIndex = Math.round((normZ + 1) * 100);

          el.style.transform = `translate3d(${x}px, -35px, ${z}px) scale(${scale})`;
          el.style.opacity = `${opacity}`;
          el.style.zIndex = `${zIndex}`;
          el.style.filter = `blur(${blurAmt}px)`;
        });
      }

      // 3. Update Row 3 (Architecture, y = 35px)
      const N3 = architectureItems.length;
      if (N3 > 0) {
        const step = 360 / N3;
        architectureItems.forEach((_, idx) => {
          const el = itemRefsRow3.current[idx];
          if (!el) return;
          const currentAngle = (idx * step + angleRow3.current) % 360;
          const rad = (currentAngle * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;
          const normZ = Math.cos(rad);
          const scale = 0.72 + (normZ + 1) * 0.2;
          const opacity = 0.12 + (normZ + 1) * 0.44;
          const blurAmt = (1 - (normZ + 1) / 2) * 3.5;
          const zIndex = Math.round((normZ + 1) * 100);

          el.style.transform = `translate3d(${x}px, 35px, ${z}px) scale(${scale})`;
          el.style.opacity = `${opacity}`;
          el.style.zIndex = `${zIndex}`;
          el.style.filter = `blur(${blurAmt}px)`;
        });
      }

      // 4. Update Row 4 (Cloud, y = 105px)
      const N4 = cloudItems.length;
      if (N4 > 0) {
        const step = 360 / N4;
        cloudItems.forEach((_, idx) => {
          const el = itemRefsRow4.current[idx];
          if (!el) return;
          const currentAngle = (idx * step + angleRow4.current) % 360;
          const rad = (currentAngle * Math.PI) / 180;
          const x = Math.sin(rad) * radius;
          const z = Math.cos(rad) * radius;
          const normZ = Math.cos(rad);
          const scale = 0.72 + (normZ + 1) * 0.2;
          const opacity = 0.12 + (normZ + 1) * 0.44;
          const blurAmt = (1 - (normZ + 1) / 2) * 3.5;
          const zIndex = Math.round((normZ + 1) * 100);

          el.style.transform = `translate3d(${x}px, 105px, ${z}px) scale(${scale})`;
          el.style.opacity = `${opacity}`;
          el.style.zIndex = `${zIndex}`;
          el.style.filter = `blur(${blurAmt}px)`;
        });
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [frontendItems, backendItems, architectureItems, cloudItems, radius]);

  // Pointer drag events for user interactive spin
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    
    const deltaX = e.clientX - lastX.current;
    lastX.current = e.clientX;

    const sensitivity = 0.15;
    // Rotate rows in alternating directions on mouse drag
    angleRow1.current += deltaX * sensitivity;
    angleRow2.current -= deltaX * sensitivity * 0.9;
    angleRow3.current += deltaX * sensitivity * 1.1;
    angleRow4.current -= deltaX * sensitivity * 0.8;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const getRgbaGlow = (hex: string, opacity: number) => {
    if (!hex || !hex.startsWith("#")) return "rgba(94, 234, 212, 0.15)";
    const cleanHex = hex.replace("#", "");
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
        if (isDragging.current) isDragging.current = false;
      }}
      style={{ perspective: "1000px" }}
      className="relative w-full h-[340px] sm:h-[480px] lg:h-[540px] flex items-center justify-center select-none touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden"
    >
      {/* 1. Dynamic Vertical Projector Scan Glow */}
      <div 
        className="absolute w-72 h-[340px] rounded-full blur-[100px] pointer-events-none opacity-[0.06] z-0 transition-colors duration-500"
        style={{
          background: "linear-gradient(to bottom, #3B82F6 0%, #F59E0B 35%, #10B981 70%, #8B5CF6 100%)",
        }}
      />


      {/* 3D Preserving Container tilted slightly on X axis & reactive to cursor */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        className="relative w-full h-full flex items-center justify-center overflow-visible"
      >
        {/* ROW 1: FRONTEND CYLINDER (y = -105px) */}
        {frontendItems.map((item, index) => {
          const activeGlow = getRgbaGlow(item.glowColor || "#8B5CF6", 0.25);
          const isRowDimmed = activeLayer !== null && activeLayer !== 0;
          return (
            <div
              key={`row1-${item.name}`}
              ref={(el) => {
                itemRefsRow1.current[index] = el;
              }}
              onMouseEnter={() => setActiveLayer(0)}
              onMouseLeave={() => setActiveLayer(null)}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                opacity: isRowDimmed ? 0.3 : 1,
                ["--glow-color" as string]: activeGlow,
                transition: "opacity 0.3s, box-shadow 0.3s, border-color 0.3s, background-color 0.3s",
              } as React.CSSProperties}
              className="group/badge flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-border/80 bg-[#08080c]/95 cursor-pointer hover:border-brand-accent hover:bg-brand-card shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_var(--glow-color)] text-brand-text-primary hover:text-white shrink-0 whitespace-nowrap"
            >
              <span 
                style={{
                  filter: `drop-shadow(0 0 4px ${getRgbaGlow(item.glowColor || "#8B5CF6", 0.4)})`
                }}
                className="w-3.5 h-3.5 flex items-center justify-center scale-90 group-hover/badge:scale-100 transition-transform duration-200"
              >
                {item.icon}
              </span>
              <div className="flex flex-col items-start text-left select-none">
                <span className="font-mono text-[9px] font-bold tracking-wider uppercase leading-none">
                  {item.name}
                </span>
                <span className="font-mono text-[5.5px] tracking-widest text-[#475569] group-hover/badge:text-[#8B5CF6] transition-colors duration-200 mt-0.5 leading-none">
                  FE // DEV
                </span>
              </div>
            </div>
          );
        })}

        {/* ROW 2: BACKEND CYLINDER (y = -35px) */}
        {backendItems.map((item, index) => {
          const activeGlow = getRgbaGlow(item.glowColor || "#10B981", 0.25);
          const isRowDimmed = activeLayer !== null && activeLayer !== 1;
          return (
            <div
              key={`row2-${item.name}`}
              ref={(el) => {
                itemRefsRow2.current[index] = el;
              }}
              onMouseEnter={() => setActiveLayer(1)}
              onMouseLeave={() => setActiveLayer(null)}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                opacity: isRowDimmed ? 0.3 : 1,
                ["--glow-color" as string]: activeGlow,
                transition: "opacity 0.3s, box-shadow 0.3s, border-color 0.3s, background-color 0.3s",
              } as React.CSSProperties}
              className="group/badge flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-border/80 bg-[#08080c]/95 cursor-pointer hover:border-[#10B981] hover:bg-brand-card shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_var(--glow-color)] text-brand-text-primary hover:text-white shrink-0 whitespace-nowrap"
            >
              <span 
                style={{
                  filter: `drop-shadow(0 0 4px ${getRgbaGlow(item.glowColor || "#10B981", 0.4)})`
                }}
                className="w-3.5 h-3.5 flex items-center justify-center scale-90 group-hover/badge:scale-100 transition-transform duration-200"
              >
                {item.icon}
              </span>
              <div className="flex flex-col items-start text-left select-none">
                <span className="font-mono text-[9px] font-bold tracking-wider uppercase leading-none">
                  {item.name}
                </span>
                <span className="font-mono text-[5.5px] tracking-widest text-[#475569] group-hover/badge:text-[#10B981] transition-colors duration-200 mt-0.5 leading-none">
                  BE // SYS
                </span>
              </div>
            </div>
          );
        })}

        {/* ROW 3: ARCHITECTURE CYLINDER (y = 35px) */}
        {architectureItems.map((item, index) => {
          const activeGlow = getRgbaGlow(item.glowColor || "#F59E0B", 0.25);
          const isRowDimmed = activeLayer !== null && activeLayer !== 2;
          return (
            <div
              key={`row3-${index}-${item.name}`}
              ref={(el) => {
                itemRefsRow3.current[index] = el;
              }}
              onMouseEnter={() => setActiveLayer(2)}
              onMouseLeave={() => setActiveLayer(null)}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                opacity: isRowDimmed ? 0.3 : 1,
                ["--glow-color" as string]: activeGlow,
                transition: "opacity 0.3s, box-shadow 0.3s, border-color 0.3s, background-color 0.3s",
              } as React.CSSProperties}
              className="group/badge flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-border/80 bg-[#08080c]/95 cursor-pointer hover:border-[#F59E0B] hover:bg-brand-card shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_var(--glow-color)] text-brand-text-primary hover:text-white shrink-0 whitespace-nowrap"
            >
              <span 
                style={{
                  filter: `drop-shadow(0 0 4px ${getRgbaGlow(item.glowColor || "#F59E0B", 0.4)})`
                }}
                className="w-3.5 h-3.5 flex items-center justify-center scale-90 group-hover/badge:scale-100 transition-transform duration-200"
              >
                {item.icon}
              </span>
              <div className="flex flex-col items-start text-left select-none">
                <span className="font-mono text-[9px] font-bold tracking-wider uppercase leading-none">
                  {item.name}
                </span>
                <span className="font-mono text-[5.5px] tracking-widest text-[#475569] group-hover/badge:text-[#F59E0B] transition-colors duration-200 mt-0.5 leading-none">
                  ARCH // DG
                </span>
              </div>
            </div>
          );
        })}

        {/* ROW 4: CLOUD CYLINDER (y = 105px) */}
        {cloudItems.map((item, index) => {
          const activeGlow = getRgbaGlow(item.glowColor || "#3B82F6", 0.25);
          const isRowDimmed = activeLayer !== null && activeLayer !== 3;
          return (
            <div
              key={`row4-${item.name}`}
              ref={(el) => {
                itemRefsRow4.current[index] = el;
              }}
              onMouseEnter={() => setActiveLayer(3)}
              onMouseLeave={() => setActiveLayer(null)}
              style={{
                position: "absolute",
                transformStyle: "preserve-3d",
                opacity: isRowDimmed ? 0.3 : 1,
                ["--glow-color" as string]: activeGlow,
                transition: "opacity 0.3s, box-shadow 0.3s, border-color 0.3s, background-color 0.3s",
              } as React.CSSProperties}
              className="group/badge flex items-center gap-2 px-3 py-1.5 rounded-lg border border-brand-border/80 bg-[#08080c]/95 cursor-pointer hover:border-[#3B82F6] hover:bg-brand-card shadow-[0_4px_12px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_var(--glow-color)] text-brand-text-primary hover:text-white shrink-0 whitespace-nowrap"
            >
              <span 
                style={{
                  filter: `drop-shadow(0 0 4px ${getRgbaGlow(item.glowColor || "#3B82F6", 0.4)})`
                }}
                className="w-3.5 h-3.5 flex items-center justify-center scale-90 group-hover/badge:scale-100 transition-transform duration-200"
              >
                {item.icon}
              </span>
              <div className="flex flex-col items-start text-left select-none">
                <span className="font-mono text-[9px] font-bold tracking-wider uppercase leading-none">
                  {item.name}
                </span>
                <span className="font-mono text-[5.5px] tracking-widest text-[#475569] group-hover/badge:text-[#3B82F6] transition-colors duration-200 mt-0.5 leading-none">
                  OPS // CLOUD
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
