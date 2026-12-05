export interface ProjectItem {
  id: string;
  title: string;
  category: "Web Development" | "System Design";
  displayCategory: string;
  live: string;
  github: string;
  tech: string[];
  description: string;
  themeColor: string;
  image: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "stockpilot-ims",
    title: "StockPilot — Multi-Tenant Inventory, POS & Business Operations SaaS",
    category: "System Design",
    displayCategory: "Full-Stack SaaS • Microservices",
    live: "https://stock-pilot-ims.vercel.app/",
    github: "https://github.com/yukeshkannan/STOCK_PILOT-IMS",
    tech: ["React 18", "Node.js", "MySQL 8", "Redis", "RabbitMQ", "AWS EC2", "Docker"],
    description:
      "Microservices cloud SaaS with an API Gateway and 10 isolated Node.js services, MySQL database-per-service tenancy, Redis caching, RabbitMQ events, POS billing, storefront builder, and Gemini AI Copilot.",
    themeColor: "#10B981",
    image: "/projects/stockpilot-ims.png",
  },
  {
    id: "online-test-assessment",
    title: "SDLC Online Assessment & Proctoring Platform",
    category: "Web Development",
    displayCategory: "Full-Stack MERN • Proctoring",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com/yukeshkannan/ONLINE_TEST_PLATFORM_SDLC",
    tech: ["React 19", "Node.js", "Express", "MongoDB", "Tailwind CSS", "ExcelJS"],
    description:
      "Anti-cheat proctored MCQ exam platform for colleges and institutes featuring fullscreen enforcement, tab-switch violation logging, regex PDF/TXT question parsing, ExcelJS reports, and Brevo emails.",
    themeColor: "#10B981",
    image: "/projects/online-test-assessment.png",
  },
  {
    id: "nsn-college-portal",
    title: "N.S.N. College Website & Admin Portal",
    category: "Web Development",
    displayCategory: "Live Production • Admin CMS",
    live: "https://nsn.ac.in/",
    github: "",
    tech: ["JavaScript", "PHP", "MySQL", "REST APIs", "Admin CMS", "HTML5 / CSS3"],
    description:
      "Live institutional website and role-based Admin CMS for N.S.N. College of Engineering and Technology, managing academic departments, TNEA admissions, placement updates, circulars, and IQAC disclosures.",
    themeColor: "#0EA5E9",
    image: "/projects/nsn-college-portal.png",
  },
  {
    id: "velora-crm",
    title: "Velora CRM — Enterprise Microservices CRM, HR & Billing Platform",
    category: "System Design",
    displayCategory: "Enterprise Monorepo • 12 Services",
    live: "https://velora-crm-entreprise.vercel.app/",
    github: "https://github.com/yukeshkannan/Velora_CRM",
    tech: ["React 19", "Node.js", "MongoDB", "Redis", "RabbitMQ", "Docker"],
    description:
      "Unified multi-role CRM, HR/payroll, and billing monorepo with a hardened API Gateway (JWT, anti-spoofing, rate limiting) and 12 decoupled Node.js services using MongoDB, Redis, RabbitMQ, and Docker.",
    themeColor: "#6366F1",
    image: "/projects/velora-crm-real.jpg",
  },
];
