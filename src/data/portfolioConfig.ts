export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  period: string;
  isCurrent?: boolean;
  type: string;
  summary: string;
  skills: string[];
}

export const PORTFOLIO_CONFIG = {
  name: "Yukesh",
  fullName: "Yukesh",
  role: "MERN STACK DEVELOPER, CLOUD ARCHITECT & SYSTEM DESIGN",
  email: "hello@yukesh.dev",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  socials: [
    { name: "GitHub", href: "https://github.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Email", href: "mailto:hello@yukesh.dev" }
  ],
  metadata: {
    title: "Yukesh | MERN Stack Developer & Cloud Architect",
    description: "MERN Stack Developer & Cloud Architect specializing in high-performance web applications and scalable cloud-native architectures.",
    url: "https://yukesh.dev",
    siteName: "Yukesh Portfolio"
  },
  experience: [
    {
      id: "wetouch",
      company: "We Touch Technologies",
      role: "Software Developer",
      duration: "Nov 2025 – Present",
      period: "2025 — PRESENT",
      isCurrent: true,
      type: "Full-Time",
      summary: "Developing production full-stack web applications and dashboards using the MERN stack alongside core PHP architectures.",
      skills: ["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "PHP"]
    },
    {
      id: "sdlc",
      company: "SDLC Learning Center",
      role: "Technical Trainer",
      duration: "Mar 2025 – Oct 2025",
      period: "2025",
      isCurrent: false,
      type: "Mentorship",
      summary: "Mentored 40+ aspiring engineers through hands-on full-stack development, modern JavaScript, React workflows, and database design.",
      skills: ["JavaScript", "React", "HTML5 / CSS3", "Database Design", "Mentorship"]
    }
  ] as ExperienceEntry[]
};
