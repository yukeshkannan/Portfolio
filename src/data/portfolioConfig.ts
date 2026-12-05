export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  duration: string;
  period: string;
  isCurrent?: boolean;
  type: string;
  highlights: string[];
  skills: string[];
}

export const PORTFOLIO_CONFIG = {
  name: "Yukesh",
  fullName: "Yukesh",
  role: "Software Engineer | MERN, Cloud Infrastructure & System Design",
  email: "yukeshgowthaman@gmail.com",
  github: "https://github.com/yukeshkannan",
  linkedin: "https://www.linkedin.com/in/yukeshgowthaman",
  socials: [
    { name: "GitHub", href: "https://github.com/yukeshkannan" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/yukeshgowthaman" },
    { name: "Email", href: "mailto:yukeshgowthaman@gmail.com" }
  ],
  metadata: {
    title: "Yukesh | Software Engineer (MERN, Cloud & System Design)",
    description: "Software Engineer specializing in MERN stack, scalable cloud infrastructure (AWS), and distributed system design.",
    url: "https://portfolio-65twx1xwx-yukeshs-projects-4f1cbb04.vercel.app",
    siteName: "Yukesh Portfolio"
  },
  experience: [
    {
      id: "wetouch",
      company: "We Touch Technologies",
      role: "Software Developer",
      duration: "Nov 2024 – Present",
      period: "2024 — PRESENT",
      isCurrent: true,
      type: "Full-Time",
      highlights: [
        "Built and shipped production web applications, REST APIs, and admin dashboards using Node.js, React, Next.js, and PHP.",
        "Implemented Redis caching, query indexing, and role-based access control across MongoDB and MySQL backends.",
        "Managed AWS deployments (EC2, S3, CloudFront) using Docker, Nginx, and GitHub Actions CI/CD."
      ],
      skills: ["Node.js", "TypeScript", "React", "Next.js", "MongoDB", "Redis", "AWS", "Docker"]
    },
    {
      id: "sdlc",
      company: "SDLC Learning Center",
      role: "Technical Trainer",
      duration: "Mar 2024 – Oct 2024",
      period: "2024",
      isCurrent: false,
      type: "Full-Time",
      highlights: [
        "Trained 40+ developers in MERN stack development, modern JavaScript, and relational/NoSQL database design.",
        "Reviewed code, led debugging sessions, and guided cohorts through building and deploying full-stack projects."
      ],
      skills: ["JavaScript", "React", "Node.js", "MongoDB", "MySQL", "System Design"]
    }
  ] as ExperienceEntry[]
};
