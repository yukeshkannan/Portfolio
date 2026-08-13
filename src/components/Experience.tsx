"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { 
  Calendar, 
  Briefcase, 
  ChevronDown, 
  ChevronUp
} from "lucide-react";
import { PORTFOLIO_CONFIG, ExperienceEntry } from "@/data/portfolioConfig";


export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "wetouch": true, // expanded by default for visual balance on entry
  });

  const toggleExpand = (id: string) => {
    setExpandedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const history = PORTFOLIO_CONFIG.experience;

  // Scroll tracking for the vertical progress bar
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-32 px-6 bg-brand-bg relative scroll-mt-20 overflow-hidden">
      {/* Decorative background grid and ambient lighting */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#16161e_1px,transparent_1px),linear-gradient(to_bottom,#16161e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-left">

          <h2 className="font-display font-bold text-3xl md:text-5xl text-brand-text-primary tracking-tight leading-tight">
            Work Experience
          </h2>
          <p className="text-brand-text-muted mt-4 text-sm md:text-base max-w-xl font-sans leading-relaxed">
            A chronological timeline of my professional experience, building production software, designing systems, and driving performance.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-0 sm:pl-4 md:pl-8">
          {/* Vertical Progress Bar Track */}
          <div className="w-[2px] bg-brand-border/40 absolute left-6 sm:left-10 md:left-14 top-4 bottom-4 pointer-events-none" />
          
          {/* Active Glowing Progress Line */}
          <motion.div
            style={{ scaleY }}
            className="w-[2px] bg-gradient-to-b from-brand-accent via-fuchsia-500 to-cyan-400 absolute left-6 sm:left-10 md:left-14 top-4 bottom-4 origin-top shadow-[0_0_12px_#8B5CF6] pointer-events-none"
          />

          {/* Timeline Cards */}
          <div className="flex flex-col gap-12">
            {history.map((entry) => {
              const isExpanded = !!expandedIds[entry.id];
              return (
                <TimelineCard
                  key={entry.id}
                  entry={entry}
                  isExpanded={isExpanded}
                  onToggle={() => toggleExpand(entry.id)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  entry,
  isExpanded,
  onToggle,
}: {
  entry: ExperienceEntry;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse move event to track cursor spotlight position
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { clientX, clientY } = e;
    const rect = cardRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };



  return (
    <div className="relative pl-12 sm:pl-16 md:pl-20 group/item">
      {/* Pulse Orb Node */}
      <div className="absolute left-[23px] sm:left-[39px] md:left-[55px] top-8 -translate-x-1/2 z-20 flex items-center justify-center">
        {/* Core Dot */}
        <div className={`w-3.5 h-3.5 rounded-full bg-[#000000] border-2 border-brand-accent transition-all duration-500 z-10 flex items-center justify-center ${isExpanded ? "scale-110 shadow-[0_0_12px_#8B5CF6]" : "group-hover/item:border-fuchsia-500"}`}>
          <div className={`w-1.5 h-1.5 rounded-full transition-transform duration-300 ${isExpanded ? "bg-brand-accent scale-100" : "bg-transparent scale-0"}`} />
        </div>
        
        {/* Pulsing Ripple rings */}
        <div className="absolute w-8 h-8 rounded-full border border-brand-accent/20 bg-brand-accent/5 animate-ping duration-1000 opacity-75 pointer-events-none" />
        <div className="absolute w-12 h-12 rounded-full border border-brand-accent/10 bg-brand-accent/2 animate-pulse pointer-events-none" />
      </div>

      {/* Experience Card */}
      <motion.div
        layout="position"
        ref={cardRef}
        onMouseMove={handleMouseMove}
        className="w-full bg-[#0c0c10]/60 backdrop-blur-md border border-brand-border/50 hover:border-brand-accent/30 rounded-2xl p-6 md:p-8 transition-colors duration-500 relative overflow-hidden group select-none"
      >
        {/* Background mouse light glow */}
        <div 
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-[radial-gradient(600px_circle_at_var(--mouse-x,0px)_var(--mouse-y,0px),rgba(139,92,246,0.06),transparent_80%)]"
        />

        {/* Card Header */}
        <div 
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-brand-border/30 pb-6 relative z-10"
        >
          <div className="flex items-center gap-4">
            {/* Custom Styled Brand Logo Initial Badge */}
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entry.gradient} flex items-center justify-center font-display font-extrabold text-white text-lg tracking-wider shadow-md shrink-0 select-none`}>
              {entry.companyShort}
            </div>

            <div>
              <h3 className="font-display font-bold text-lg md:text-xl text-white group-hover:text-brand-accent transition-colors duration-300">
                {entry.role}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className="font-mono text-xs text-brand-accent font-semibold tracking-wide uppercase">
                  {entry.company}
                </span>
                <span className="text-brand-border text-xs hidden sm:inline">|</span>
                <div className="flex items-center gap-1.5 text-brand-text-muted font-sans text-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {entry.duration}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            {/* Chevron toggle */}
            <button 
              onClick={onToggle}
              className="w-8 h-8 rounded-full bg-brand-border/30 border border-brand-border/50 flex items-center justify-center text-brand-text-muted hover:text-white hover:border-brand-accent/30 transition-all duration-300 cursor-pointer"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4 text-brand-accent" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>



        {/* Expandable Details Container */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pt-6 mt-6 border-t border-brand-border/30 flex flex-col gap-6 relative z-10 text-left">
                {/* Achievements List */}
                <div className="flex flex-col gap-3">
                  <h4 className="font-mono text-[10px] text-brand-accent/90 uppercase tracking-widest font-bold flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" /> Key Responsibilities & Impact
                  </h4>
                  <ul className="list-none space-y-4 font-sans text-sm text-brand-text-muted leading-relaxed">
                    {entry.achievements.map((ach, idx) => (
                      <li key={idx} className="flex items-start gap-3 group/bullet">
                        <span className="text-brand-accent mt-1 select-none font-bold text-xs shrink-0 transition-transform duration-300 group-hover/bullet:translate-x-1">
                          ──
                        </span>
                        <span className="group-hover/bullet:text-brand-text-primary transition-colors duration-300">
                          {ach}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>


              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
