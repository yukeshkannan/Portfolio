"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import TechStack3D from "./TechStack3D";
import {
  Atom,
  Database,
  Layers,
  Code2,
  Workflow,
  Cpu,
  Globe,
  RefreshCw,
  Terminal,
  Shield,
  Activity,
  GitFork,
  MessageSquare,
  Network,
  GitBranch,
  Key,
} from "lucide-react";

interface TechItem {
  name: string;
  icon: React.ReactNode;
  glowColor?: string;
}

interface TechGroup {
  title: string;
  items: TechItem[];
}

export default function TechStack() {
  const techGroups: TechGroup[] = [
    {
      title: "Frontend Development",
      items: [
        {
          name: "JavaScript",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#F7DF1E]">
              <path d="M0 0h24v24H0V0zm20.06 17.052c-.13-.756-.756-1.157-1.724-1.586-.775-.328-1.554-.62-1.554-1.155 0-.441.345-.788.892-.788.547 0 .902.243 1.113.62.189.33.19.33.629.096l.36-.21c.23-.134.195-.235.088-.419-.487-.83-1.344-1.218-2.189-1.218-1.42 0-2.3.931-2.3 2.14 0 1.671 1.242 2.068 2.217 2.477.719.302 1.153.528 1.153.974 0 .428-.427.764-1.002.764-.783 0-1.293-.412-1.488-.933-.082-.222-.162-.26-.37-.14l-.39.227c-.208.122-.164.259-.092.417.43.948 1.34 1.468 2.35 1.468 1.581 0 2.593-.91 2.593-2.228zm-8.06-2.42c-.08-.172-.166-.239-.36-.121l-.39.227c-.22.129-.19.24-.099.419.45.875 1.201 1.341 2.229 1.341 1.152 0 1.93-.611 1.93-2.029V11.23h-.84v3.136c0 .884-.39 1.258-1.1 1.258-.709 0-1.109-.387-1.319-1.042z" />
            </svg>
          ),
          glowColor: "#F7DF1E",
        },
        {
          name: "TypeScript",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 rounded">
              <rect width="24" height="24" fill="#3178C6" rx="3" />
              <text x="12" y="17.5" fill="#FFF" fontFamily="sans-serif" fontSize="12.5" fontWeight="bold" textAnchor="middle">TS</text>
            </svg>
          ),
          glowColor: "#3178C6",
        },
        { name: "React", icon: <Atom className="w-4 h-4 text-[#61DAFB]" />, glowColor: "#61DAFB" },
        {
          name: "Next.js",
          icon: (
            <svg viewBox="0 0 180 180" className="w-4 h-4 fill-current text-white">
              <path d="M127.3 147.2L68.7 72.3V147.2H54V47.2H68.7L127.3 122.1V47.2H142V147.2H127.3Z" />
            </svg>
          ),
          glowColor: "#FFFFFF",
        },
        {
          name: "Vite",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4">
              <path fill="#646CFF" d="M22.1 4.1L12 21.6 1.9 4.1h20.2z" />
              <path fill="#FFD62B" d="M12 2L4 10h5.5l-.5 8 8-10h-5.5l1-6z" />
            </svg>
          ),
          glowColor: "#646CFF",
        },
        {
          name: "Redux",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#764ABC]">
              <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm0 3.3L19 7.3v9.4l-7 4-7-4V7.3l7-4zm0 2.7c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5z" />
            </svg>
          ),
          glowColor: "#764ABC",
        },
        {
          name: "Tailwind CSS",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#38BDF8]">
              <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
            </svg>
          ),
          glowColor: "#38BDF8",
        },
        {
          name: "Shadcn UI",
          icon: (
            <svg viewBox="0 0 256 256" className="w-4 h-4 fill-none stroke-current text-white" strokeWidth="24">
              <line x1="208" y1="128" x2="128" y2="208" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="192" y1="40" x2="40" y2="192" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ),
          glowColor: "#FFFFFF",
        },
        {
          name: "Bootstrap",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#7952B3]">
              <path d="M24 12c0-6.627-5.373-12-12-12S0 5.373 0 12s5.373 12 12 12 12-5.373 12-12zm-5.875 3.322c0 2.477-2.128 3.528-4.708 3.528H7.5V5.15h5.578c2.422 0 4.394 1.05 4.394 3.386 0 1.57-.96 2.625-2.227 3.036 1.703.352 2.88 1.441 2.88 3.75zM10.5 7.64v3.136h2.09c1.238 0 1.942-.516 1.942-1.556 0-1.09-.726-1.58-1.996-1.58H10.5zm0 5.567v3.666h2.46c1.37 0 2.158-.59 2.158-1.83 0-1.229-.867-1.836-2.28-1.836H10.5z" />
            </svg>
          ),
          glowColor: "#7952B3",
        },
        {
          name: "Framer Motion",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#F024B6]">
              <path d="M0 0h24v12H12L0 0zm0 12h12l12 12H0V12zm12 0h12V0L12 12z" />
            </svg>
          ),
          glowColor: "#F024B6",
        },
        {
          name: "Three.js",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          ),
          glowColor: "#FFFFFF",
        },
        {
          name: "React Three Fiber",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#61DAFB]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
              <circle cx="12" cy="12" r="1.5" className="fill-[#61DAFB]" />
            </svg>
          ),
          glowColor: "#61DAFB",
        },
        {
          name: "HTML5",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#E34F26]">
              <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.094 6.002H7.074l.408 4.629h9.505l-.417 4.722-4.593 1.252-4.603-1.252-.31-3.522h-2.28l.582 6.625 6.611 1.838 6.611-1.838 1-11.365-.015-.469z" />
            </svg>
          ),
          glowColor: "#E34F26",
        },
        {
          name: "CSS3",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#1572B6]">
              <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.094 6.002H5.13l.343 3.89h12.525l-.34 3.854-5.681 1.549-5.69-1.549-.379-4.3H3.25l.69 7.824 7.994 2.176 7.994-2.176 1-11.365-.015-.469z" />
            </svg>
          ),
          glowColor: "#1572B6",
        },
      ],
    },
    {
      title: "Backend & Systems",
      items: [
        {
          name: "Node.js",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#339933]">
              <path d="M12 1.34L3.25 6.4v10.2L12 21.66l8.75-5.06V6.4L12 1.34zm0 2.58l6.39 3.69v7.38L12 18.68 5.61 14.99V7.61L12 3.92z"/>
            </svg>
          ),
          glowColor: "#339933",
        },
        { name: "Express", icon: <Layers className="w-4 h-4 text-brand-text-primary" />, glowColor: "#8B5CF6" },
        {
          name: "MongoDB",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#47A248]">
              <path d="M12 0C7.2 0 6 3.6 6 8.4c0 3.6 2.4 7.2 6 9.6v6c0 .6.4 1 1 1s1-.4 1-1v-6c3.6-2.4 6-6 6-9.6C20 3.6 18.8 0 12 0zm1.8 14.4c-.6.6-1.2 1.2-1.8 1.8V3.6c2.4 2.4 3 6.6 1.8 10.8z"/>
            </svg>
          ),
          glowColor: "#47A248",
        },
        { name: "Mongoose", icon: <Database className="w-4 h-4 text-[#880000]" />, glowColor: "#880000" },
        {
          name: "MySQL",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#00758F]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22c5.523 0 10-2.239 10-5V7c0-2.761-4.477-5-10-5S2 4.239 2 7v10c0 2.761 4.477 5 10 5z" />
              <path d="M22 7c0 2.76-4.477 5-10 5S2 9.76 2 7" />
              <path d="M22 12c0 2.76-4.477 5-10 5S2 14.76 2 12" />
            </svg>
          ),
          glowColor: "#00758F",
        },
        {
          name: "Redis",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#DC382D]">
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 10L2 17l10 5 10-5-10-5zm0-5l8 4-8 4-8-4 8-4z" />
            </svg>
          ),
          glowColor: "#DC382D",
        },
        { name: "REST APIs", icon: <Workflow className="w-4 h-4 text-brand-accent" />, glowColor: "#8B5CF6" },
        {
          name: "GraphQL",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#E10098]">
              <path d="M12 2L2 7.77v11.54L12 22l10-5.69V7.77L12 2zm7.76 6.36l-2.43 1.38v4.52l2.43 1.38V8.36zM12 3.66l6.63 3.77-2.31 1.32-4.32-2.46L12 3.66zm-5.32 5.1L4.24 7.43l6.63-3.77 1 1.56-5.19 2.96v.58zm-2.44.88v4.52l2.43-1.38V9.74L4.24 9.64zm6.63 8.16L4.24 14l2.43-1.38v.58l4.2 2.39-1.12.78-.12.83zm1.13.78l-6.63-3.77 2.31-1.32 4.32 2.46v2.63zm1.13-1.13v-2.63l4.32-2.46 2.31 1.32-6.63 3.77zm6.63-3.13l-4.2-2.39V12l-2.43 1.38v-.58l4.2-2.39 2.43 1.38v.58zM12 14.86l-4.32-2.46 4.32-2.46 4.32 2.46L12 14.86z" />
            </svg>
          ),
          glowColor: "#E10098",
        },
        { name: "JWT", icon: <Shield className="w-4 h-4 text-[#FB0058]" />, glowColor: "#FB0058" },
        { name: "OAuth 2.0", icon: <Key className="w-4 h-4 text-[#4F46E5]" />, glowColor: "#4F46E5" },
        {
          name: "Nginx",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#009639]">
              <path d="M12 2L2 7v10l10 5 10-5V7l-10-5zm8.4 14.2l-8.4 4.2-8.4-4.2V8.8l8.4-4.2 8.4 4.2v7.4z" />
            </svg>
          ),
          glowColor: "#009639",
        },
        { name: "System Design", icon: <GitBranch className="w-4 h-4 text-[#10B981]" />, glowColor: "#10B981" },
      ],
    },
    {
      title: "Architectures & Paradigms",
      items: [
        { name: "Monolithic", icon: <Layers className="w-4 h-4 text-[#F59E0B]" />, glowColor: "#F59E0B" },
        { name: "Microservices", icon: <Network className="w-4 h-4 text-[#10B981]" />, glowColor: "#10B981" },
        { name: "Polyglot", icon: <Code2 className="w-4 h-4 text-[#3B82F6]" />, glowColor: "#3B82F6" },
      ],
    },
    {
      title: "Cloud Infrastructure & DevOps",
      items: [
        {
          name: "Docker",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-[#2496ED]">
              <path d="M13.983 11.078h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637 0h2.119v2.119H8.709zm-2.637 0h2.119v2.119H6.072zm2.637-2.636h2.119v2.119H8.709zm-2.637 0h2.119v2.119H6.072zm2.637-2.636h2.119v2.119H8.709zm8.748 2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm5.309-2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637-2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119H8.709zm11.396 7.914c.321-.194.57-.458.742-.782a9.125 9.125 0 00.999-3.896c.032-.513-.193-.93-.61-1.155-.417-.225-.929-.129-1.282.257-.545.61-1.282.963-2.115.963H3.011c-.482 0-.898.354-1.026.835a2.535 2.535 0 00-.032.513c.096.963.481 1.827 1.09 2.504.609.674 1.346 1.059 2.115 1.059h11.968c1.378 0 2.564-.482 3.238-1.302z" />
            </svg>
          ),
          glowColor: "#2496ED",
        },
        {
          name: "AWS EC2",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#FF9900]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
            </svg>
          ),
          glowColor: "#FF9900",
        },
        {
          name: "AWS Lambda",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#FF9900]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 3h14L8 21h11" />
            </svg>
          ),
          glowColor: "#FF9900",
        },
        { name: "AWS ECS", icon: <Cpu className="w-4 h-4 text-[#FF9900]" />, glowColor: "#FF9900" },
        {
          name: "AWS S3",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#E05243]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          ),
          glowColor: "#E05243",
        },
        { name: "RDS & Aurora", icon: <Database className="w-4 h-4 text-[#527FFF]" />, glowColor: "#527FFF" },
        { name: "DynamoDB", icon: <Database className="w-4 h-4 text-[#FF9900]" />, glowColor: "#FF9900" },
        {
          name: "AWS Redshift",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#FF5733]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 22V4c0-.5.2-1 .6-1.4C5 2.2 5.5 2 6 2h12c.5 0 1 .2 1.4.6.4.4.6.9.6 1.4v18l-8-4-8 4z" />
            </svg>
          ),
          glowColor: "#FF5733",
        },
        { name: "VPC", icon: <Network className="w-4 h-4 text-[#38BDF8]" />, glowColor: "#38BDF8" },
        {
          name: "AWS CloudFront",
          icon: (
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-[#00A3E0]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
            </svg>
          ),
          glowColor: "#00A3E0",
        },
        { name: "Route53", icon: <Globe className="w-4 h-4 text-[#FF9900]" />, glowColor: "#FF9900" },
        { name: "Load Balancing", icon: <GitFork className="w-4 h-4 text-[#FF9900]" />, glowColor: "#FF9900" },
        { name: "AWS API Gateway", icon: <Workflow className="w-4 h-4 text-[#FF9900]" />, glowColor: "#FF9900" },
        { name: "IAM", icon: <Shield className="w-4 h-4 text-[#10B981]" />, glowColor: "#10B981" },
        { name: "Auto Scaling", icon: <RefreshCw className="w-4 h-4 text-[#38BDF8]" />, glowColor: "#38BDF8" },
        { name: "SNS & SQS", icon: <MessageSquare className="w-4 h-4 text-[#EC4899]" />, glowColor: "#EC4899" },
        { name: "CloudWatch", icon: <Activity className="w-4 h-4 text-[#E05243]" />, glowColor: "#E05243" },
        { name: "CI / CD", icon: <RefreshCw className="w-4 h-4 text-brand-accent" />, glowColor: "#8B5CF6" },
        { name: "Linux", icon: <Terminal className="w-4 h-4 text-[#FCC624]" />, glowColor: "#FCC624" },
      ],
    },
  ];

  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  // Framer motion variants
  const sectionVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const listVariants: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const sphereVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section id="tech-stack" className="py-16 sm:py-24 px-4 sm:px-6 bg-brand-bg relative scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-left">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-brand-text-primary mb-3 sm:mb-4 tracking-tight">
            Technical ecosystem
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* 2-Column Split Layout */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center overflow-visible"
        >
          {/* Left Column: Categorized lists */}
          <div className="lg:col-span-5 flex flex-col gap-6 sm:gap-8 order-2 lg:order-1">
            {techGroups.map((group, index) => (
              <motion.div 
                key={group.title} 
                variants={listVariants}
                onMouseEnter={() => setActiveLayer(index)}
                onMouseLeave={() => setActiveLayer(null)}
                style={{
                  opacity: activeLayer === null ? 1.0 : activeLayer === index ? 1.0 : 0.35,
                  transition: "opacity 0.3s ease",
                }}
                className="flex flex-col gap-3 sm:gap-4"
              >
                {/* Group Title in Monospace */}
                <h3 className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-brand-accent/90 border-b border-brand-border/30 pb-2 flex items-center gap-2 max-w-max">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent inline-block" />
                  {group.title}
                </h3>
                
                {/* Tech badges list */}
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {group.items.map((item) => (
                    <div 
                      key={item.name}
                      style={{
                        boxShadow: `0 0 10px ${item.glowColor}10`
                      }}
                      className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-brand-border/40 bg-brand-card/40 text-brand-text-muted hover:text-white hover:border-brand-border transition-all duration-300 cursor-pointer"
                    >
                      <span className="w-3.5 h-3.5 flex items-center justify-center scale-90">
                        {item.icon}
                      </span>
                      <span className="text-[11px] sm:text-xs font-medium tracking-wide">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: 3D Isometric Architecture Stack */}
          <motion.div
            variants={sphereVariants}
            className="lg:col-span-7 flex flex-col justify-center items-center overflow-visible order-1 lg:order-2 min-h-[340px] sm:min-h-[440px] lg:min-h-[540px] w-full"
          >
            <TechStack3D techGroups={techGroups} activeLayer={activeLayer} setActiveLayer={setActiveLayer} />
            <div className="lg:hidden text-center mt-2 font-mono text-[10px] text-zinc-500 tracking-wider flex items-center justify-center gap-1.5 select-none">
              <span className="text-[#4FD1C5]">↔</span> Drag to rotate cylinder
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
