"use client";

import { motion, Variants } from "framer-motion";
import {
  Atom,
  Database,
  Layers,
  Workflow,
  RefreshCw,
  Terminal,
  Shield,
  MessageSquare,
  Network,
  Server,
  Cloud,
  Cpu,
  GitBranch,
  KeyRound,
  Boxes,
} from "lucide-react";

interface SkillItem {
  name: string;
  icon?: React.ReactNode;
}

interface SkillSubGroup {
  label?: string;
  items: SkillItem[];
}

interface SkillCategory {
  title: string;
  subtitle: string;
  headerIcon: React.ReactNode;
  colSpanClass: string;
  groups: SkillSubGroup[];
}

export default function TechStack() {
  const categories: SkillCategory[] = [
    {
      title: "Frontend",
      subtitle: "Modern React UI architecture & state management",
      headerIcon: <Atom className="w-4 h-4 text-[#0ea5e9] dark:text-[#61DAFB]" />,
      colSpanClass: "lg:col-span-2",
      groups: [
        {
          items: [
            {
              name: "React",
              icon: <Atom className="w-3.5 h-3.5 text-[#0ea5e9] dark:text-[#61DAFB]" />,
            },
            {
              name: "Next.js",
              icon: (
                <svg viewBox="0 0 180 180" className="w-3.5 h-3.5 fill-current text-zinc-900 dark:text-white">
                  <path d="M127.3 147.2L68.7 72.3V147.2H54V47.2H68.7L127.3 122.1V47.2H142V147.2H127.3Z" />
                </svg>
              ),
            },
            {
              name: "TypeScript",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 rounded-[2px]">
                  <rect width="24" height="24" fill="#3178C6" rx="3" />
                  <text x="12" y="17.5" fill="#FFF" fontFamily="sans-serif" fontSize="12.5" fontWeight="bold" textAnchor="middle">TS</text>
                </svg>
              ),
            },
            {
              name: "JavaScript",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#d97706] dark:text-[#F7DF1E]">
                  <path d="M0 0h24v24H0V0zm20.06 17.052c-.13-.756-.756-1.157-1.724-1.586-.775-.328-1.554-.62-1.554-1.155 0-.441.345-.788.892-.788.547 0 .902.243 1.113.62.189.33.19.33.629.096l.36-.21c.23-.134.195-.235.088-.419-.487-.83-1.344-1.218-2.189-1.218-1.42 0-2.3.931-2.3 2.14 0 1.671 1.242 2.068 2.217 2.477.719.302 1.153.528 1.153.974 0 .428-.427.764-1.002.764-.783 0-1.293-.412-1.488-.933-.082-.222-.162-.26-.37-.14l-.39.227c-.208.122-.164.259-.092.417.43.948 1.34 1.468 2.35 1.468 1.581 0 2.593-.91 2.593-2.228zm-8.06-2.42c-.08-.172-.166-.239-.36-.121l-.39.227c-.22.129-.19.24-.099.419.45.875 1.201 1.341 2.229 1.341 1.152 0 1.93-.611 1.93-2.029V11.23h-.84v3.136c0 .884-.39 1.258-1.1 1.258-.709 0-1.109-.387-1.319-1.042z" />
                </svg>
              ),
            },
            {
              name: "Redux Toolkit",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#764ABC]">
                  <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm0 3.3L19 7.3v9.4l-7 4-7-4V7.3l7-4zm0 2.7c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5z" />
                </svg>
              ),
            },
            {
              name: "Tailwind CSS",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#0284c7] dark:text-[#38BDF8]">
                  <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                </svg>
              ),
            },
            {
              name: "Vite",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5">
                  <path fill="#646CFF" d="M22.1 4.1L12 21.6 1.9 4.1h20.2z" />
                  <path fill="#FFD62B" d="M12 2L4 10h5.5l-.5 8 8-10h-5.5l1-6z" />
                </svg>
              ),
            },
            {
              name: "HTML5 & CSS3",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#E34F26]">
                  <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.094 6.002H7.074l.408 4.629h9.505l-.417 4.722-4.593 1.252-4.603-1.252-.31-3.522h-2.28l.582 6.625 6.611 1.838 6.611-1.838 1-11.365-.015-.469z" />
                </svg>
              ),
            },
          ],
        },
      ],
    },
    {
      title: "Backend & APIs",
      subtitle: "Microservices, gateways, event streaming, and auth workflows",
      headerIcon: <Server className="w-4 h-4 text-[#16a34a] dark:text-[#339933]" />,
      colSpanClass: "lg:col-span-2",
      groups: [
        {
          items: [
            {
              name: "Node.js",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#16a34a] dark:text-[#339933]">
                  <path d="M12 1.34L3.25 6.4v10.2L12 21.66l8.75-5.06V6.4L12 1.34zm0 2.58l6.39 3.69v7.38L12 18.68 5.61 14.99V7.61L12 3.92z" />
                </svg>
              ),
            },
            { name: "Express.js", icon: <Layers className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-200" /> },
            { name: "Microservices", icon: <Boxes className="w-3.5 h-3.5 text-teal-600 dark:text-[#4FD1C5]" /> },
            { name: "REST APIs", icon: <Workflow className="w-3.5 h-3.5 text-brand-accent" /> },
            { name: "API Gateway", icon: <Network className="w-3.5 h-3.5 text-teal-600 dark:text-[#4FD1C5]" /> },
            { name: "Apache Kafka", icon: <MessageSquare className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-200" /> },
            { name: "RabbitMQ", icon: <MessageSquare className="w-3.5 h-3.5 text-[#ea580c] dark:text-[#FF6600]" /> },
            { name: "OAuth 2.0", icon: <KeyRound className="w-3.5 h-3.5 text-[#d97706] dark:text-[#F59E0B]" /> },
            { name: "JWT & RBAC", icon: <Shield className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" /> },
            { name: "Rate Limiting", icon: <Shield className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38BDF8]" /> },
          ],
        },
      ],
    },
    {
      title: "Databases & Caching",
      subtitle: "Schema modeling, ORMs, indexing, and in-memory state",
      headerIcon: <Database className="w-4 h-4 text-[#16a34a] dark:text-[#47A248]" />,
      colSpanClass: "lg:col-span-2",
      groups: [
        {
          items: [
            {
              name: "MongoDB",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#16a34a] dark:text-[#47A248]">
                  <path d="M12 0C7.2 0 6 3.6 6 8.4c0 3.6 2.4 7.2 6 9.6v6c0 .6.4 1 1 1s1-.4 1-1v-6c3.6-2.4 6-6 6-9.6C20 3.6 18.8 0 12 0zm1.8 14.4c-.6.6-1.2 1.2-1.8 1.8V3.6c2.4 2.4 3 6.6 1.8 10.8z" />
                </svg>
              ),
            },
            {
              name: "MySQL 8",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current text-[#00758F]" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22c5.523 0 10-2.239 10-5V7c0-2.761-4.477-5-10-5S2 4.239 2 7v10c0 2.761 4.477 5 10 5z" />
                  <path d="M22 7c0 2.76-4.477 5-10 5S2 9.76 2 7" />
                  <path d="M22 12c0 2.76-4.477 5-10 5S2 14.76 2 12" />
                </svg>
              ),
            },
            {
              name: "Redis",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#DC382D]">
                  <path d="M12 2L2 7l10 5 10-5-10-5zm0 10L2 17l10 5 10-5-10-5zm0-5l8 4-8 4-8-4 8-4z" />
                </svg>
              ),
            },
            { name: "Mongoose", icon: <Database className="w-3.5 h-3.5 text-[#dc2626] dark:text-[#F87171]" /> },
            { name: "Sequelize", icon: <Database className="w-3.5 h-3.5 text-[#2563eb] dark:text-[#3B82F6]" /> },
            { name: "DB Indexing", icon: <Layers className="w-3.5 h-3.5 text-[#059669] dark:text-[#10B981]" /> },
          ],
        },
      ],
    },
    {
      title: "Cloud (AWS) & DevOps",
      subtitle: "AWS cloud services, containerization, and deployment tooling",
      headerIcon: <Cloud className="w-4 h-4 text-[#d97706] dark:text-[#FF9900]" />,
      colSpanClass: "lg:col-span-3",
      groups: [
        {
          label: "AWS Services",
          items: [
            { name: "IAM" },
            { name: "EC2" },
            { name: "EBS" },
            { name: "AMI" },
            { name: "Load Balancing" },
            { name: "Auto Scaling" },
            { name: "VPC" },
            { name: "S3" },
            { name: "CloudFront" },
            { name: "RDS & Aurora" },
            { name: "DynamoDB" },
            { name: "Lambda" },
            { name: "SNS & SQS" },
            { name: "CloudWatch & Alarms" },
            { name: "CloudTrail" },
            { name: "CloudFormation" },
            { name: "AWS CLI" },
            { name: "Redshift" },
          ],
        },
        {
          label: "Containers & Infrastructure",
          items: [
            {
              name: "Docker",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#2496ED]">
                  <path d="M13.983 11.078h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637 0h2.119v2.119H8.709zm-2.637 0h2.119v2.119H6.072zm2.637-2.636h2.119v2.119H8.709zm-2.637 0h2.119v2.119H6.072zm2.637-2.636h2.119v2.119H8.709zm8.748 2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm5.309-2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637 0h2.119v2.119h-2.119zm-2.637-2.636h2.119v2.119h-2.119zm-2.637 0h2.119v2.119H8.709zm11.396 7.914c.321-.194.57-.458.742-.782a9.125 9.125 0 00.999-3.896c.032-.513-.193-.93-.61-1.155-.417-.225-.929-.129-1.282.257-.545.61-1.282.963-2.115.963H3.011c-.482 0-.898.354-1.026.835a2.535 2.535 0 00-.032.513c.096.963.481 1.827 1.09 2.504.609.674 1.346 1.059 2.115 1.059h11.968c1.378 0 2.564-.482 3.238-1.302z" />
                </svg>
              ),
            },
            { name: "Docker Compose", icon: <Layers className="w-3.5 h-3.5 text-[#2496ED]" /> },
            {
              name: "Nginx",
              icon: (
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#009639]">
                  <path d="M12 2L2 7v10l10 5 10-5V7l-10-5zm8.4 14.2l-8.4 4.2-8.4-4.2V8.8l8.4-4.2 8.4 4.2v7.4z" />
                </svg>
              ),
            },
            { name: "PM2", icon: <Server className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" /> },
            { name: "GitHub Actions", icon: <GitBranch className="w-3.5 h-3.5 text-[#0284c7] dark:text-[#38BDF8]" /> },
            { name: "CI / CD", icon: <RefreshCw className="w-3.5 h-3.5 text-brand-accent" /> },
            { name: "Git & GitHub", icon: <GitBranch className="w-3.5 h-3.5 text-[#F05032]" /> },
            { name: "Linux", icon: <Terminal className="w-3.5 h-3.5 text-[#d97706] dark:text-[#FCC624]" /> },
          ],
        },
      ],
    },
    {
      title: "System Design",
      subtitle: "Core distributed architecture, scalability, and reliability concepts",
      headerIcon: <Cpu className="w-4 h-4 text-teal-600 dark:text-[#4FD1C5]" />,
      colSpanClass: "lg:col-span-3",
      groups: [
        {
          label: "Architecture & Scalability Topics",
          items: [
            { name: "System Design Fundamentals" },
            { name: "Architecture" },
            { name: "Scaling" },
            { name: "Database Design" },
            { name: "Storage" },
            { name: "Caching" },
            { name: "API Design" },
            { name: "Messaging" },
            { name: "Distributed Systems" },
            { name: "Performance" },
            { name: "Reliability" },
            { name: "Security" },
            { name: "Monitoring" },
            { name: "Deployment" },
          ],
        },
      ],
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <section id="tech-stack" className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-10 sm:mb-14 text-left">
          <h2 className="font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-zinc-950 dark:text-brand-text-primary mb-3 sm:mb-4 tracking-tight">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded" />
        </div>

        {/* Clean 6-Column Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 lg:grid-cols-6 gap-5 sm:gap-6"
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className={`${category.colSpanClass} rounded-2xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] p-5 sm:p-7 transition-colors duration-250 text-left flex flex-col shadow-sm dark:shadow-none`}
            >
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="p-2 rounded-lg bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200/80 dark:border-white/[0.07] flex items-center justify-center shrink-0">
                  {category.headerIcon}
                </span>
                <h3 className="font-display font-semibold text-base sm:text-lg text-zinc-950 dark:text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light mb-5">
                {category.subtitle}
              </p>

              <div className="flex flex-col gap-5">
                {category.groups.map((group, idx) => (
                  <div key={group.label ?? idx}>
                    {group.label && (
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2.5">
                        {group.label}
                      </span>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.02] text-zinc-800 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.18] transition-colors duration-200"
                        >
                          {item.icon && (
                            <span className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                              {item.icon}
                            </span>
                          )}
                          <span className="font-mono text-[11px] sm:text-xs font-medium">
                            {item.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
