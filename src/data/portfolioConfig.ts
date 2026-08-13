export interface ExperienceEntry {
  id: string;
  company: string;
  companyShort: string;
  role: string;
  duration: string;
  gradient: string;
  achievements: string[];
  skills: string[];
}

export const PORTFOLIO_CONFIG = {
  name: "Yukesh",
  fullName: "Yukesh",
  role: "MERN STACK DEVELOPER, CLOUD ARCHITECT & SYSTEM DESIGN",
  email: "hello@yukesh.dev",
  github: "https://github.com", // Adjust if needed
  linkedin: "https://linkedin.com", // Adjust if needed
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
      companyShort: "WT",
      role: "Software Developer",
      duration: "Nov 2025 – Present",
      gradient: "from-blue-600 to-indigo-600",
      achievements: [
        "Developing full-stack web applications using the MERN stack (React, Node.js) to build modern dashboards and services alongside core PHP architectures.",
        "Modernizing legacy user interfaces by building highly responsive components in React, improving application interactivity."
      ],
      skills: ["Next.js", "React", "TypeScript", "Node.js", "REST APIs", "Tailwind CSS"]
    },
    {
      id: "sdlc",
      company: "SDLC (Skill Development Learning Center)",
      companyShort: "SD",
      role: "Technical Trainer",
      duration: "Mar 2025 – Oct 2025",
      gradient: "from-amber-500 to-orange-600",
      achievements: [
        "Conducted training sessions on HTML, CSS, JavaScript, and database designs for aspiring developers.",
        "Guided students on real-world projects and clean coding practices to prepare them for industry roles."
      ],
      skills: ["JavaScript", "React", "HTML5", "CSS3", "Database Design", "Mentorship"]
    }
  ] as ExperienceEntry[]
};
