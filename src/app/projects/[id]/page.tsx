"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PROJECTS_DATA } from "@/data/projects";
import { ArrowLeft, Monitor, Smartphone, ExternalLink, Github, RotateCw, Wifi, Battery, Signal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === id);
  const project = PROJECTS_DATA[currentIndex];
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [iframeKey, setIframeKey] = useState(0);
  const [isBooting, setIsBooting] = useState(true);
  const [isLightMode, setIsLightMode] = useState(false);

  // Trigger boot sequence on mount and viewMode toggle
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, [viewMode, iframeKey]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#000000] flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-3xl font-display font-bold text-white mb-4">Project Not Found</h1>
        <Link href="/" className="text-brand-accent hover:underline font-mono">
          Return to projects
        </Link>
      </div>
    );
  }

  // Calculate Next Project
  const nextProjectIndex = (currentIndex + 1) % PROJECTS_DATA.length;
  const nextProject = PROJECTS_DATA[nextProjectIndex];

  // Calculate Previous Project
  const prevProjectIndex = (currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
  const prevProject = PROJECTS_DATA[prevProjectIndex];

  const handleViewModeChange = (mode: "desktop" | "mobile") => {
    setViewMode(mode);
    setIsBooting(true);
  };

  const handleRefresh = () => {
    setIsBooting(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <div className={`min-h-screen ${isLightMode ? "bg-[#f5f5f7] text-neutral-900" : "bg-[#000000] text-brand-text-primary"} py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-12 relative overflow-hidden transition-colors duration-500`}>
      {/* Dynamic Keyframe Styles for sweeps and glows */}
      <style>{`
        @keyframes lightSweep {
          0% { transform: translateX(-150%) skewX(-15deg); }
          50% { transform: translateX(150%) skewX(-15deg); }
          100% { transform: translateX(150%) skewX(-15deg); }
        }
        .animate-sweep {
          animation: lightSweep 3.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
        }
        @keyframes rotateSpinner {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin-custom {
          animation: rotateSpinner 0.8s linear infinite;
        }
      `}</style>

      {/* Dynamic Ambient Glow Backdrops using the Project Brand Theme Color */}
      <div
        style={{ backgroundColor: project.themeColor }}
        className={`absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] pointer-events-none transition-all duration-500 ${isLightMode ? "opacity-[0.02]" : "opacity-[0.06]"}`}
      />
      <div
        style={{ backgroundColor: project.themeColor }}
        className={`absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[140px] pointer-events-none transition-all duration-500 ${isLightMode ? "opacity-[0.02]" : "opacity-[0.06]"}`}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Top Back navigation circle button & mobile theme toggle */}
        <div className="mb-6 flex justify-between items-center">
          <motion.div
            initial="initial"
            whileHover="hover"
            className="flex items-center"
          >
            <Link
              href="/"
              className="flex items-center gap-3 text-brand-text-muted hover:text-white select-none group/back"
            >
              {/* Circular Arrow Button (Metallic titanium border on hover) */}
              <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center transition-all duration-300 transform group-hover/back:-translate-x-0.5 shadow-sm shrink-0 ${
                isLightMode 
                  ? "border-neutral-300 bg-white/80 text-neutral-600 group-hover/back:text-neutral-900 group-hover/back:border-neutral-400 group-hover/back:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                  : "border-brand-border/60 bg-[#0c0c10]/80 text-brand-text-muted group-hover/back:text-white group-hover/back:border-brand-accent/40 group-hover/back:shadow-[0_0_15px_rgba(139,92,246,0.12)]"
              }`}>
                <ArrowLeft size={18} className="transform group-hover/back:-translate-x-0.5 transition-transform duration-300" />
              </div>

              {/* Animated Text appearing letter-by-letter next to the button */}
              <div className="flex gap-[3px] font-mono text-[10.5px] uppercase tracking-wider font-semibold">
                {["B", "a", "c", "k"].map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      initial: { opacity: 0, x: -5 },
                      hover: { opacity: 1, x: 0 },
                    }}
                    transition={{
                      duration: 0.15,
                      delay: index * 0.04,
                      ease: "easeOut",
                    }}
                    className={`select-none transition-colors duration-200 ${
                      isLightMode 
                        ? "text-neutral-500 group-hover/back:text-neutral-900" 
                        : "text-brand-text-muted group-hover/back:text-white"
                    }`}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </Link>
          </motion.div>

          {/* Compact Mobile Theme Toggle */}
          <button
            type="button"
            onClick={() => setIsLightMode(!isLightMode)}
            className={`md:hidden px-3 py-1.5 rounded-full border text-[11px] font-mono font-medium transition-all shadow-sm ${
              isLightMode
                ? "border-neutral-300 bg-white text-neutral-800"
                : "border-brand-border/80 bg-[#0c0c10] text-brand-text-muted hover:text-white"
            }`}
          >
            {isLightMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        {/* Project Header Zone */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 text-left">
          <div className="flex-grow max-w-3xl">
            <h1 className={`font-display font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight transition-colors duration-500 ${isLightMode ? "text-neutral-900" : "text-white"}`}>
              {project.title}
            </h1>
            <p className={`text-sm md:text-base leading-relaxed font-light mt-3 transition-colors duration-500 ${isLightMode ? "text-neutral-600" : "text-brand-text-muted"}`}>
              {project.description}
            </p>
          </div>

          {/* Clean Action Cluster: Small Circle buttons next to header */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-11 h-11 rounded-full border transition-all duration-300 shadow-sm flex items-center justify-center ${
                isLightMode 
                  ? "border-neutral-300 bg-white/80 text-neutral-600 hover:text-neutral-950 hover:border-neutral-400 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                  : "border-brand-border/60 bg-[#0c0c10]/80 text-brand-text-muted hover:text-white hover:border-brand-accent/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.12)]"
              }`}
              title="Launch Live Demo"
            >
              <ExternalLink size={16} />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-11 h-11 rounded-full border transition-all duration-300 shadow-sm flex items-center justify-center ${
                isLightMode 
                  ? "border-neutral-300 bg-white/80 text-neutral-600 hover:text-neutral-950 hover:border-neutral-400 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
                  : "border-brand-border/60 bg-[#0c0c10]/80 text-brand-text-muted hover:text-white hover:border-brand-accent/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.12)]"
              }`}
              title="Source Repository"
            >
              <Github size={16} />
            </a>
          </div>
        </div>

        {/* Minimal Horizontal Metadata Bar */}
        <div className={`border-y py-4 mb-12 flex flex-wrap items-center justify-between gap-y-3 gap-x-6 text-xs text-left transition-colors duration-500 ${isLightMode ? "border-neutral-300/60" : "border-brand-border/40"}`}>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className={`font-mono uppercase tracking-wider ${isLightMode ? "text-neutral-500" : "text-brand-text-muted"}`}>Category:</span>
              <span className={`font-medium ${isLightMode ? "text-neutral-900" : "text-white"}`}>{project.displayCategory || project.category}</span>
            </div>
            <div className={`w-1.5 h-1.5 rounded-full hidden sm:inline-block ${isLightMode ? "bg-neutral-300" : "bg-brand-border/60"}`} />
            <div className="flex items-center gap-2">
              <span className={`font-mono uppercase tracking-wider ${isLightMode ? "text-neutral-500" : "text-brand-text-muted"}`}>Status:</span>
              <span className={`font-medium ${isLightMode ? "text-neutral-900" : "text-white"}`}>2026 / Interactive Showcase</span>
            </div>
          </div>

          {/* Tech Stack list as dot-separated font-mono */}
          <div className="flex items-center gap-2 max-w-full overflow-hidden">
            <span className={`font-mono uppercase tracking-wider shrink-0 ${isLightMode ? "text-neutral-500" : "text-brand-text-muted"}`}>Stack:</span>
            <span className={`font-mono tracking-wide truncate ${isLightMode ? "text-neutral-800 font-semibold" : "text-brand-accent"}`}>
              {project.tech.join(" • ")}
            </span>
          </div>
        </div>

        {/* Interactive Live Sandbox Simulator Section */}
        <div className="flex flex-col gap-6 text-left mb-14">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h2 className={`font-display font-bold text-xl transition-colors duration-500 ${isLightMode ? "text-neutral-900" : "text-white"}`}>Live Simulator Preview</h2>
              <p className={`text-xs mt-1 transition-colors duration-500 ${isLightMode ? "text-neutral-500" : "text-brand-text-muted"}`}>Interact with the project live demo right here.</p>
            </div>

            {/* View Mode controls */}
            <div className={`flex items-center gap-2 rounded-xl border p-1.5 select-none shadow-md transition-colors duration-500 ${
              isLightMode ? "border-neutral-300 bg-white/90" : "border-brand-border/60 bg-brand-card"
            }`}>
              <button
                onClick={() => handleViewModeChange("desktop")}
                className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all duration-250 cursor-pointer ${
                  viewMode === "desktop"
                    ? isLightMode ? "bg-neutral-200 text-neutral-950 border border-neutral-300" : "bg-[#000000] text-white border border-brand-border"
                    : isLightMode ? "text-neutral-500 hover:text-neutral-900" : "text-brand-text-muted hover:text-white"
                }`}
              >
                <Monitor size={14} />
                Desktop
              </button>
              <button
                onClick={() => handleViewModeChange("mobile")}
                className={`flex items-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold tracking-wide transition-all duration-250 cursor-pointer ${
                  viewMode === "mobile"
                    ? isLightMode ? "bg-neutral-200 text-neutral-950 border border-neutral-300" : "bg-[#000000] text-white border border-brand-border"
                    : isLightMode ? "text-neutral-500 hover:text-neutral-900" : "text-brand-text-muted hover:text-white"
                }`}
              >
                <Smartphone size={14} />
                Mobile
              </button>
            </div>
          </div>

          {/* Browser / Device Frame Wrapper */}
          <div className={`flex flex-col items-center w-full min-h-[420px] py-6 md:py-8 rounded-3xl border backdrop-blur-md overflow-hidden relative transition-colors duration-500 ${
            isLightMode ? "border-neutral-300 bg-white/40" : "border-brand-border/60 bg-[#0c0c10]/40"
          }`}>
            <div className={`absolute inset-0 pointer-events-none ${isLightMode ? "bg-grid-neutral-900/[0.02]" : "bg-grid-[#8B5CF6]/5"}`} />

            {/* Physical Side Buttons for iPhone mockup */}
            {viewMode === "mobile" && (
              <div className="hidden sm:block">
                {/* Left Side: Ring/Silent switch and Volume keys (Metallic grey gradient) */}
                <div className="absolute left-[calc(50%-171px)] top-[145px] w-[3.5px] h-5 bg-gradient-to-b from-neutral-600 to-neutral-800 rounded-l border border-neutral-700/50 shadow z-0" />
                <div className="absolute left-[calc(50%-171px)] top-[180px] w-[3.5px] h-10 bg-gradient-to-b from-neutral-600 to-neutral-800 rounded-l border border-neutral-700/50 shadow z-0" />
                <div className="absolute left-[calc(50%-171px)] top-[230px] w-[3.5px] h-10 bg-gradient-to-b from-neutral-600 to-neutral-800 rounded-l border border-neutral-700/50 shadow z-0" />
                
                {/* Right Side: Power/Sleep key */}
                <div className="absolute right-[calc(50%-171px)] top-[200px] w-[3.5px] h-14 bg-gradient-to-b from-neutral-600 to-neutral-800 rounded-r border border-neutral-700/50 shadow z-0" />
              </div>
            )}

            {/* Viewport container transitions between realistic MacBook Pro screen and iPhone casing with Framer Motion spring layout morphing */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 200, damping: 24, mass: 1 }}
              className={`relative flex flex-col bg-[#000000] shadow-[0_30px_70px_rgba(0,0,0,0.85)] select-none overflow-hidden transition-all duration-500 z-10 ${
                viewMode === "mobile"
                  ? "w-[275px] sm:w-[325px] h-[570px] sm:h-[660px] rounded-[42px] sm:rounded-[50px] border-[7px] sm:border-[9px] border-neutral-900 ring-[2px] sm:ring-[3px] ring-neutral-800/80"
                  : "w-full max-w-[960px] h-[280px] sm:h-[420px] md:h-[550px] rounded-t-2xl rounded-b-[4px] border-[8px] sm:border-[12px] border-neutral-900"
              }`}
            >
              {/* Webcam Lens Overlay for MacBook Pro camera (only visible in desktop bezel center) */}
              {viewMode === "desktop" && (
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-neutral-950 border border-neutral-800/30 z-30 flex items-center justify-center">
                  <div className="w-[3px] h-[3px] rounded-full bg-[#1e293b]" />
                  <div className="w-[1px] h-[1px] rounded-full bg-blue-500 absolute" />
                </div>
              )}

              {/* Device Header */}
              <div className="shrink-0 relative z-20">
                <AnimatePresence mode="wait">
                  {viewMode === "mobile" ? (
                    <motion.div
                      key="phone-header"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="px-5 pt-3.5 pb-2.5 flex items-center justify-between text-white bg-[#000000] text-[10px] font-semibold tracking-wide font-sans select-none relative"
                    >
                      <span>9:41 AM</span>
                      {/* Realistic Dynamic Island cutout with camera sensor dots */}
                      <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-22 h-5.5 rounded-full bg-black z-30 flex items-center justify-center gap-1.5 shadow-inner">
                        <div className="w-1.5 h-1.5 rounded-full bg-neutral-900/80" />
                        <div className="w-1 h-1 rounded-full bg-indigo-950/90 shadow-inner" />
                      </div>
                      
                      <div className="flex items-center gap-1 text-neutral-400">
                        <Signal size={10} className="text-white" />
                        <Wifi size={10} className="text-white" />
                        <Battery size={12} className="text-white" />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="browser-header"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="px-4 py-3 flex items-center justify-between border-b border-brand-border/80 bg-[#0c0c10] select-none"
                    >
                      {/* Left: Window controls */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] inline-block shadow-sm" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] inline-block shadow-sm" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] inline-block shadow-sm" />
                      </div>

                      {/* Center: Address Bar */}
                      <div className="flex items-center gap-2 max-w-[60%] w-[380px] py-1 px-3.5 rounded-lg bg-[#000000] border border-brand-border/80 text-[10px] text-brand-text-muted truncate select-none font-mono">
                        <span style={{ color: project.themeColor }} className="font-bold text-[9px] transition-colors duration-500">HTTPS</span>
                        <span className="truncate">{project.live.replace("https://", "")}</span>
                      </div>

                      {/* Right: Reload Actions */}
                      <button
                        onClick={handleRefresh}
                        className="p-1 rounded-md text-brand-text-muted hover:text-white hover:bg-brand-border/30 transition-all duration-200 cursor-pointer"
                        title="Reload Simulator"
                      >
                        <RotateCw size={11} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* iPhone Browser URL Bar (only visible in mobile view below status bar) */}
              {viewMode === "mobile" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="px-3 pb-2.5 pt-1.5 border-b border-brand-border/80 bg-[#0c0c10] flex items-center justify-between shrink-0 z-20 relative"
                >
                  <div className="flex items-center gap-1.5 py-1 px-3 rounded-lg bg-[#000000] border border-brand-border/80 text-[9px] text-brand-text-muted w-full font-mono select-none">
                    <span style={{ color: project.themeColor }} className="font-bold text-[8px] tracking-wider transition-colors duration-500">HTTPS</span>
                    <span className="truncate max-w-[130px]">{project.live.replace("https://", "")}</span>
                  </div>
                  <button
                    onClick={handleRefresh}
                    className="ml-2 p-1.5 rounded-md text-brand-text-muted hover:text-white transition-all duration-200 cursor-pointer"
                  >
                    <RotateCw size={11} />
                  </button>
                </motion.div>
              )}

              {/* Simulated screen viewport with scroll behavior and gloss light sweep */}
              <div className="flex-grow w-full relative bg-neutral-950 overflow-hidden">
                
                {/* Shiny Glass Sweep Light Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-150%] animate-sweep pointer-events-none z-20" />

                {/* Immersion Turn-on/Boot Loading Screen (fades out after 750ms boot timer) */}
                <AnimatePresence>
                  {isBooting && (
                    <motion.div
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="absolute inset-0 bg-black z-30 flex flex-col items-center justify-center select-none pointer-events-none"
                    >
                      {/* Premium Apple Logo Vector */}
                      <svg viewBox="0 0 16 16" className="w-10 h-10 fill-white opacity-[0.92] transition-opacity duration-300">
                        <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516s1.52.087 2.475-1.258.762-2.391.728-2.43m3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422s1.675-2.789 1.698-2.854-.597-.79-1.254-1.157a3.7 3.7 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56s.625 1.924 1.273 2.796c.576.984 1.34 1.667 1.659 1.899s1.219.386 1.843.067c.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758q.52-1.185.473-1.282"/>
                      </svg>

                      {/* Apple styled loading progress bar */}
                      <div className="w-24 h-1 bg-[#222] rounded-full overflow-hidden mt-8">
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 2.3, ease: "easeInOut" }}
                          className="h-full bg-white rounded-full"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <iframe
                  key={iframeKey}
                  src={project.live}
                  title={`${project.title} live demo`}
                  className="w-full h-full border-none"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>

              {/* iPhone bottom Home Indicator bar */}
              {viewMode === "mobile" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="py-2.5 flex justify-center bg-[#000000] shrink-0 z-20"
                >
                  <div className="w-24 h-1 rounded-full bg-white/60" />
                </motion.div>
              )}

              {/* Monitor Bezel Brand Tag Indicator */}
              {viewMode === "desktop" && (
                <div className="py-1 bg-neutral-900 border-t border-neutral-800/20 text-center shrink-0 z-20 relative">
                  <span className="text-[7.5px] text-neutral-500 tracking-[0.3em] font-mono font-bold select-none uppercase">
                    MacBook Pro
                  </span>
                </div>
              )}
            </motion.div>

            {/* Realistic MacBook Pro Keyboard Casing (Bottom Body) */}
            <AnimatePresence>
              {viewMode === "desktop" && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 200, damping: 22 }}
                  className="w-[102%] max-w-[980px] h-3.5 bg-gradient-to-b from-neutral-300 via-neutral-400 to-neutral-600 rounded-b-xl border-t border-white/25 shadow-[0_15px_35px_rgba(0,0,0,0.65)] relative z-0 mt-[-2px] flex justify-center select-none pointer-events-none"
                >
                  {/* Laptop hinge connector block */}
                  <div className="absolute top-0 w-36 h-[2px] bg-neutral-950" />
                  {/* Thumb opening notch */}
                  <div className="absolute top-0 w-16 h-1 bg-neutral-700 rounded-b-sm animate-pulse" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div> {/* Close max-w-6xl mx-auto relative z-10 */}

      {/* Floating Vertical Light/Dark Theme Toggle (Left Center, Only shown on desktop md:) */}
      <div className="hidden md:flex fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 flex-col items-center">
        <div className={`w-[34px] h-[110px] rounded-full p-[3px] relative flex flex-col justify-between items-center shadow-lg cursor-pointer select-none transition-all duration-500 ${
          isLightMode ? "bg-neutral-200 border border-neutral-300" : "bg-[#131316] border border-brand-border/60"
        }`}>
          {/* Active indicator oval slider */}
          <motion.div
            animate={{ y: isLightMode ? 0 : 52 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`absolute left-[3px] right-[3px] h-[50px] rounded-full shadow-md z-0 transition-colors duration-500 ${
              isLightMode ? "bg-white" : "bg-neutral-800"
            }`}
          />

          {/* Light button option */}
          <button
            onClick={() => setIsLightMode(true)}
            className={`w-full h-1/2 relative z-10 flex items-center justify-center text-[9px] font-mono font-bold uppercase tracking-widest transition-colors duration-300 ${
              isLightMode ? "text-neutral-950" : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <span className="-rotate-90 whitespace-nowrap">Light</span>
          </button>

          {/* Dark button option */}
          <button
            onClick={() => setIsLightMode(false)}
            className={`w-full h-1/2 relative z-10 flex items-center justify-center text-[9px] font-mono font-bold uppercase tracking-widest transition-colors duration-300 ${
              !isLightMode ? "text-neutral-500 hover:text-neutral-300" : "text-neutral-950 hover:text-neutral-800"
            }`}
          >
            <span className="-rotate-90 whitespace-nowrap">Dark</span>
          </button>
        </div>
      </div>

      {/* Dynamic Next/Prev Project Navigation Card */}
      <div className="w-full px-2 sm:px-[10px] flex justify-center sm:justify-end pb-12 sm:pb-16 relative z-10">
        <div className={`w-full border-t pt-10 flex justify-end transition-colors duration-500 ${isLightMode ? "border-neutral-300" : "border-brand-border/40"}`}>
          <div className="relative w-full max-w-[320px] h-[130px] rounded-2xl bg-white border border-neutral-200 overflow-hidden shadow-lg transition-all duration-500 group select-none flex flex-col justify-between p-5 text-left text-black hover:border-transparent">
            {/* Hover Background Glow Overlay */}
            <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-105 group-hover:scale-100 pointer-events-none">
              <div 
                style={{ 
                  background: `radial-gradient(circle at center, ${nextProject.themeColor}35 0%, transparent 80%)`,
                }}
                className="w-full h-full bg-[#0a0a0f]"
              />
              <div className="absolute inset-0 bg-black/55" />
            </div>

            {/* Top Row: Label and Nav Arrows */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-500 group-hover:text-white/70 transition-colors duration-300 font-bold">
                Next Project
              </span>
              
              {/* Arrow Buttons */}
              <div className="flex items-center gap-2">
                <Link
                  href={`/projects/${prevProject.id}`}
                  className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-800 hover:bg-neutral-200 group-hover:bg-white/10 group-hover:text-white group-hover:hover:bg-white/20 flex items-center justify-center transition-all duration-300 shadow-sm"
                  title="Previous Project"
                >
                  <ArrowLeft size={15} />
                </Link>
                <Link
                  href={`/projects/${nextProject.id}`}
                  className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-800 hover:bg-neutral-200 group-hover:bg-white/10 group-hover:text-white group-hover:hover:bg-white/20 flex items-center justify-center transition-all duration-300 shadow-sm"
                  title="Next Project"
                >
                  <ArrowLeft size={15} className="rotate-180" />
                </Link>
              </div>
            </div>

            {/* Bottom Row: Dynamic Project Title (links to Next project on click) */}
            <div className="relative z-10 mt-2">
              <Link
                href={`/projects/${nextProject.id}`}
                className="font-display font-bold text-lg leading-snug hover:underline tracking-tight text-neutral-900 group-hover:text-white transition-colors duration-300"
              >
                {nextProject.title}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
