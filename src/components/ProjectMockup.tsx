"use client";

import React from "react";

interface ProjectMockupProps {
  projectId: string;
  themeColor: string;
}

export default function ProjectMockup({ projectId, themeColor }: ProjectMockupProps) {
  const renderContent = () => {
    switch (projectId) {
      case "tryotel-travel-app":
        // Flight Radar & list
        return (
          <div className="w-full h-full bg-[#030712] relative overflow-hidden flex flex-col justify-between p-4 font-mono text-[9px] text-emerald-400 select-none">
            {/* Radar sweep */}
            <div className="absolute inset-0 flex items-center justify-center opacity-25">
              <div 
                style={{ borderColor: themeColor }}
                className="w-40 h-40 rounded-full border border-dashed animate-pulse flex items-center justify-center"
              >
                <div className="w-24 h-24 rounded-full border border-double" />
              </div>
            </div>
            {/* Top header */}
            <div className="flex justify-between items-center border-b border-emerald-900/30 pb-2 z-10">
              <span className="text-white font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                Live Radar Scanner
              </span>
              <span className="text-neutral-500">SYS_OK</span>
            </div>
            {/* Simulated flight paths list */}
            <div className="flex flex-col gap-1.5 z-10 my-auto text-left">
              <div className="flex justify-between border-b border-emerald-950/20 py-0.5">
                <span>[FL-102] JFK - LHR</span>
                <span className="text-yellow-400">DELAYED</span>
              </div>
              <div className="flex justify-between border-b border-emerald-950/20 py-0.5">
                <span>[FL-403] BLR - DEL</span>
                <span className="text-emerald-500">BOARDING</span>
              </div>
              <div className="flex justify-between border-b border-emerald-950/20 py-0.5">
                <span>[FL-912] DXB - HND</span>
                <span>IN FLIGHT</span>
              </div>
              <div className="flex justify-between border-b border-emerald-950/20 py-0.5">
                <span>[FL-551] SIN - SYD</span>
                <span>SCHEDULED</span>
              </div>
            </div>
            {/* Bottom status bar */}
            <div className="flex justify-between text-[7px] text-neutral-500 border-t border-emerald-900/30 pt-2 z-10">
              <span>SCANNING_FREQ: 9.42 GHz</span>
              <span>PING: 14ms</span>
            </div>
          </div>
        );

      case "colabora-website":
        // Neural network connections canvas / glowing nodes
        return (
          <div className="w-full h-full bg-[#050508] relative overflow-hidden flex items-center justify-center select-none">
            {/* Radial glow background */}
            <div 
              style={{
                background: `radial-gradient(circle at center, ${themeColor}20 0%, transparent 70%)`
              }}
              className="absolute inset-0"
            />
            {/* Neural network graph simulation using SVG */}
            <svg className="w-full h-full opacity-60" viewBox="0 0 200 120">
              {/* Connection paths */}
              <line x1="30" y1="60" x2="70" y2="30" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="30" y1="60" x2="70" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="70" y1="30" x2="130" y2="30" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="70" y1="90" x2="130" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="70" y1="30" x2="130" y2="90" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="70" y1="90" x2="130" y2="30" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="130" y1="30" x2="170" y2="60" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              <line x1="130" y1="90" x2="170" y2="60" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
              {/* Nodes */}
              <circle cx="30" cy="60" r="4" fill={themeColor} className="animate-pulse" />
              <circle cx="70" cy="30" r="5" fill="#a78bfa" />
              <circle cx="70" cy="90" r="5" fill="#f472b6" />
              <circle cx="130" cy="30" r="5" fill="#60a5fa" />
              <circle cx="130" cy="90" r="5" fill={themeColor} />
              <circle cx="170" cy="60" r="4" fill="#34d399" className="animate-pulse" />
            </svg>
            <div className="absolute font-mono text-[8px] text-neutral-500 bottom-3 right-4">
              AI_GEN_MODEL_READY
            </div>
          </div>
        );

      case "tablet-presentation":
        // Consultancy metrics / presentation charts
        return (
          <div className="w-full h-full bg-[#0f172a] relative overflow-hidden flex flex-col justify-between p-4 font-sans text-white select-none">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                Urban Analytics
              </span>
              <span className="text-[8px] px-1.5 py-0.5 rounded bg-slate-800 text-teal-400 font-mono">
                LIVE_DATA
              </span>
            </div>
            {/* Visual KPI Metrics cards */}
            <div className="grid grid-cols-2 gap-3 my-auto text-left">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-[8px] text-slate-500 uppercase font-mono block">ROI INDEX</span>
                <span className="text-lg font-bold text-teal-400 font-display mt-0.5 block">+124%</span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                <span className="text-[8px] text-slate-500 uppercase font-mono block">USER CONVERSION</span>
                <span className="text-lg font-bold text-violet-400 font-display mt-0.5 block">+45.2%</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Simulated mini horizontal progress bars */}
              <div className="flex-grow h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div style={{ backgroundColor: themeColor, width: "70%" }} className="h-full rounded-full" />
              </div>
              <span className="text-[8px] font-mono text-slate-500">70% TARGET</span>
            </div>
          </div>
        );

      case "landing-page-mock":
        // SaaS landing page hero mockup
        return (
          <div className="w-full h-full bg-slate-950 relative overflow-hidden flex flex-col p-4 select-none justify-between">
            {/* Mock browser header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/80" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
              </div>
              <div className="w-24 h-3 bg-slate-900 rounded border border-slate-800/50" />
              <div className="w-3" />
            </div>
            {/* Mock SaaS Hero contents */}
            <div className="flex flex-col items-center justify-center my-auto text-center gap-2">
              <span className="text-[7px] font-mono tracking-widest text-sky-400 uppercase font-bold px-2 py-0.5 rounded-full bg-sky-950/40 border border-sky-900/30">
                v2.0 RELEASE
              </span>
              <h4 className="text-sm font-display font-black leading-tight text-white max-w-[150px] uppercase">
                Scale your code faster.
              </h4>
              <p className="text-[8px] text-slate-500 max-w-[170px] leading-normal font-sans">
                Deploy developer workspaces globally in milliseconds.
              </p>
              <div className="flex gap-2 mt-1">
                <div style={{ backgroundColor: themeColor }} className="px-3 py-1 rounded text-white text-[7px] font-bold">
                  Start Free
                </div>
                <div className="px-3 py-1 rounded border border-slate-800 text-slate-400 text-[7px] font-medium">
                  Docs
                </div>
              </div>
            </div>
          </div>
        );

      case "walker-ip-legal":
        // Trademark legal cabinet/dashboard mockup
        return (
          <div className="w-full h-full bg-[#0a0e1a] relative overflow-hidden flex flex-col justify-between p-4 font-sans select-none">
            {/* Top header */}
            <div className="flex justify-between items-center border-b border-slate-900 pb-2 text-left">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold text-white tracking-wide">
                  IP SECURE VAULT
                </span>
                <span className="text-[6.5px] text-slate-500 font-mono">ENCRYPTED_AES256</span>
              </div>
              <div 
                style={{ borderColor: themeColor }}
                className="w-6 h-6 rounded-full border flex items-center justify-center text-violet-400"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                </svg>
              </div>
            </div>
            {/* Mock trademark logs */}
            <div className="flex flex-col gap-2 my-auto text-left">
              {[
                { name: "TRADEMARK-2026-A", status: "FILED", color: "text-emerald-400" },
                { name: "PATENT-US-4921", status: "UNDER REVIEW", color: "text-amber-400" },
                { name: "COPYRIGHT-LIB-11", status: "COMPLETED", color: "text-violet-400" }
              ].map((ip, idx) => (
                <div key={idx} className="flex justify-between items-center p-1.5 rounded bg-[#0d1527] border border-slate-900">
                  <span className="font-mono text-[8px] text-slate-300 font-bold">{ip.name}</span>
                  <span className={`font-mono text-[7px] font-black ${ip.color}`}>{ip.status}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "all-the-roads-map":
        // Road traffic network map
        return (
          <div className="w-full h-full bg-[#040406] relative overflow-hidden flex items-center justify-center select-none">
            {/* Visual background grid */}
            <div className="absolute inset-0 bg-grid-white/[0.01]" />
            <div 
              style={{
                background: `radial-gradient(circle at center, ${themeColor}15 0%, transparent 80%)`
              }}
              className="absolute inset-0"
            />
            {/* SVG road network illustration */}
            <svg className="w-full h-full opacity-70" viewBox="0 0 200 120">
              {/* Intersection roads lines */}
              <path d="M10 20 C 50 20, 100 80, 190 80" fill="none" stroke="#1f2937" strokeWidth="3" />
              <path d="M10 20 C 50 20, 100 80, 190 80" fill="none" stroke={themeColor} strokeWidth="1" strokeDasharray="4 8" className="animate-[dash_8s_linear_infinite]" />

              <path d="M10 100 C 60 100, 120 20, 190 20" fill="none" stroke="#1f2937" strokeWidth="3" />
              <path d="M10 100 C 60 100, 120 20, 190 20" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="6 6" className="animate-[dash_6s_linear_infinite]" />

              <path d="M100 10 C 100 50, 100 70, 100 110" fill="none" stroke="#1f2937" strokeWidth="3" />
              <path d="M100 10 C 100 50, 100 70, 100 110" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 6" className="animate-[dash_4s_linear_infinite]" />
              
              {/* Node highlights */}
              <circle cx="68" cy="40" r="3.5" fill="#f59e0b" className="animate-ping" />
              <circle cx="68" cy="40" r="2" fill="#f59e0b" />
              <circle cx="132" cy="40" r="3.5" fill="#ef4444" className="animate-ping" />
              <circle cx="132" cy="40" r="2" fill="#ef4444" />
            </svg>
            <div className="absolute font-mono text-[7px] text-neutral-500 top-3 left-4">
              MAP_NET_LIVE
            </div>
            <style>{`
              @keyframes dash {
                to { stroke-dashoffset: -40; }
              }
            `}</style>
          </div>
        );

      case "design-showcase":
        // Floating screens wireframe
        return (
          <div className="w-full h-full bg-[#08080c] relative overflow-hidden flex items-center justify-center select-none font-mono text-[8px]">
            {/* Visual background guide lines */}
            <div className="absolute w-[80%] h-[80%] border border-slate-900/60 rounded flex items-center justify-center">
              <div className="absolute w-[60%] h-[60%] border border-dashed border-slate-900/40 rounded flex items-center justify-center">
                <div className="absolute w-[30%] h-[30%] border border-slate-900/20 rounded" />
              </div>
            </div>
            {/* Mock floating isometric wireframe screens */}
            <div className="w-[120px] h-[70px] border border-violet-500/40 rounded-md bg-violet-950/10 backdrop-blur-[1px] transform -rotate-12 skew-x-12 relative flex items-center justify-center z-10 shadow-lg">
              <div className="absolute top-2 left-2 flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500/50" />
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500/30" />
              </div>
              <span className="text-violet-400 font-bold tracking-widest text-[7px]">GL_VIEWPORT</span>
              {/* Secondary screen offset shadow outline */}
              <div className="absolute w-full h-full border border-dashed border-sky-400/20 rounded-md -translate-x-3 translate-y-3 z-0" />
            </div>
          </div>
        );

      case "imac-portfolio":
        // Desktop iMac mockup layout
        return (
          <div className="w-full h-full bg-neutral-900 relative overflow-hidden flex flex-col p-4 select-none justify-between">
            {/* Browser body */}
            <div className="w-full h-[85%] rounded-lg border border-neutral-800 bg-neutral-950 flex flex-col overflow-hidden">
              <div className="h-4 border-b border-neutral-900 bg-neutral-900/60 flex items-center px-2">
                <div className="flex gap-1">
                  <span className="w-1 h-1 rounded-full bg-neutral-800" />
                  <span className="w-1 h-1 rounded-full bg-neutral-800" />
                  <span className="w-1 h-1 rounded-full bg-neutral-800" />
                </div>
              </div>
              {/* Internal contents */}
              <div className="flex-grow p-2.5 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <div className="w-12 h-2.5 bg-neutral-800 rounded" />
                  <div className="flex gap-1.5">
                    <div className="w-5 h-2 bg-neutral-800 rounded" />
                    <div className="w-5 h-2 bg-neutral-800 rounded" />
                  </div>
                </div>
                {/* 3 columns list */}
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div className="h-10 rounded border border-neutral-900 bg-neutral-900/30" />
                  <div className="h-10 rounded border border-neutral-900 bg-neutral-900/30" />
                  <div className="h-10 rounded border border-neutral-900 bg-neutral-900/30" />
                </div>
              </div>
            </div>
            {/* Stand base for iMac */}
            <div className="w-14 h-4 bg-gradient-to-b from-neutral-800 to-neutral-700 mx-auto rounded-b shadow z-10" />
          </div>
        );

      case "creative-concept":
        // Editorial split typography grid
        return (
          <div className="w-full h-full bg-[#111111] relative overflow-hidden flex p-4 font-sans select-none">
            {/* Left side: big bold text */}
            <div className="w-1/2 flex flex-col justify-between border-r border-neutral-800/80 pr-2 text-left">
              <h4 className="text-[28px] font-black leading-[0.85] text-white tracking-tighter uppercase font-display">
                CRE<br/>ATI<br/>VE.
              </h4>
              <span className="font-mono text-[6px] text-neutral-600 tracking-widest uppercase">
                EDITION_2026
              </span>
            </div>
            {/* Right side: editorial portrait wireframes */}
            <div className="w-1/2 flex flex-col justify-between pl-3 py-1 text-left">
              <div className="w-full h-16 border border-neutral-800 relative flex items-center justify-center bg-neutral-950/20">
                {/* Diagonal lines inside placeholder */}
                <svg className="w-full h-full opacity-10 absolute inset-0" viewBox="0 0 100 50">
                  <line x1="0" y1="0" x2="100" y2="50" stroke="#fff" strokeWidth="0.5" />
                  <line x1="100" y1="0" x2="0" y2="50" stroke="#fff" strokeWidth="0.5" />
                </svg>
                <span className="font-mono text-[5.5px] text-neutral-700 tracking-widest uppercase">PORTRAIT_PLACEHOLDER</span>
              </div>
              <p className="text-[6.5px] text-neutral-500 leading-normal">
                Minimal layout emphasizing structured grid patterns and typography reveal paths.
              </p>
            </div>
          </div>
        );

      case "higher-standard":
        // System monitoring dashboard
        return (
          <div className="w-full h-full bg-[#05070a] relative overflow-hidden flex flex-col justify-between p-4 font-mono text-[9px] text-[#00ffcc] select-none">
            {/* Monitor header */}
            <div className="flex justify-between items-center border-b border-[#00ffcc]/20 pb-1.5 text-left">
              <span className="text-white font-bold tracking-wider flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ffcc] animate-ping" />
                SYSTEM MONITOR
              </span>
              <span className="text-neutral-500 font-mono">v1.8.8</span>
            </div>
            {/* Core monitoring stats */}
            <div className="flex-grow flex items-center justify-between gap-3">
              {/* CPU Load bar graph */}
              <div className="w-1/2 flex flex-col gap-1 text-left">
                <div className="flex justify-between text-[7px] text-neutral-400">
                  <span>CPU LOAD</span>
                  <span>42.1%</span>
                </div>
                <div className="h-1.5 bg-[#00ffcc]/10 border border-[#00ffcc]/20 rounded-sm overflow-hidden flex">
                  <div style={{ backgroundColor: themeColor, width: "42%" }} className="h-full" />
                </div>
                <div className="flex justify-between text-[7px] text-neutral-400 mt-1">
                  <span>MEM USE</span>
                  <span>2.4 / 16GB</span>
                </div>
                <div className="h-1.5 bg-[#00ffcc]/10 border border-[#00ffcc]/20 rounded-sm overflow-hidden flex">
                  <div style={{ backgroundColor: "#3b82f6", width: "15%" }} className="h-full" />
                </div>
              </div>
              {/* Animated line chart using SVG path */}
              <div className="w-1/2 h-12 border border-[#00ffcc]/10 rounded bg-[#00ffcc]/2 p-1 relative flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 100 40">
                  <path d="M0 35 L10 32 L20 38 L30 20 L40 28 L50 15 L60 22 L70 5 L80 18 L90 8 L100 25" fill="none" stroke={themeColor} strokeWidth="1.5" />
                  <path d="M0 35 L10 32 L20 38 L30 20 L40 28 L50 15 L60 22 L70 5 L80 18 L90 8 L100 25 L100 40 L0 40 Z" fill="rgba(0,255,200,0.03)" />
                </svg>
              </div>
            </div>
            {/* Logs drawer */}
            <div className="text-[7.5px] text-[#00ffcc]/70 border-t border-[#00ffcc]/10 pt-1 flex justify-between select-none">
              <span>DB_CONN: ACTIVE</span>
              <span>ERR_COUNT: 0</span>
            </div>
          </div>
        );

      default:
        // Generic fallback placeholder gradient with floating vector grid lines
        return (
          <div className="w-full h-full bg-[#0a0a0f] relative overflow-hidden flex items-center justify-center select-none">
            <div 
              style={{
                background: `radial-gradient(circle at center, ${themeColor}20 0%, transparent 80%)`
              }}
              className="absolute inset-0"
            />
            <div className="absolute w-[80%] h-[80%] border border-white/[0.03] rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8 opacity-25 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full overflow-hidden flex items-center justify-center relative select-none bg-[#09090c]">
      {renderContent()}
    </div>
  );
}
