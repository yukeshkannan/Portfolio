export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  displayCategory?: string;
  live: string;
  github: string;
  column: 1 | 2 | 3;
  hasText: boolean;
  tech: string[];
  description: string;
  features: string[];
  themeColor: string; // Dynamic branding theme color
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "tryotel-travel-app",
    title: "Flight Local (B2B Travel Solutions)",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 1,
    hasText: true,
    tech: ["React Native", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    description: "Tryotel is a high-performance cross-platform flight booking and travel planning application. It features dynamic price tracking, interactive flight searches, seat reservations, and offline-first boarding pass access.",
    features: [
      "Real-time Flight Search & Filter Engine",
      "Interactive Seat Selection Layout Map",
      "Push Notification Pricing Alerts",
      "Offline-first Syncing with Local Databases"
    ],
    themeColor: "#F59E0B"
  },
  {
    id: "colabora-website",
    title: "AI Lab Granada",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 2,
    hasText: true,
    tech: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    description: "A Spanish agency showcase platform featuring advanced text reveal effects, smooth layouts, and a dark aesthetic theme highlighting business collaboration frameworks.",
    features: [
      "Custom GSAP ScrollTrigger Text Reveal Animations",
      "Dark Aesthetic Design System matching Tailwind v4 Theme",
      "Fast Core Web Vitals Optimization",
      "Modern Grid & Flexbox Alignment Layouts"
    ],
    themeColor: "#EC4899"
  },
  {
    id: "tablet-presentation",
    title: "Khora – Urban Thinkers Consultancy",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 3,
    hasText: true,
    tech: ["React", "Tailwind CSS", "Framer Motion"],
    description: "A touch-optimized layout concept displayed inside a flat-lay tablet framing. Represents digital designs, interactive slides, and client presentation formats.",
    features: [
      "Optimized Mobile & Tablet Touch Swiping Slides",
      "Realistic Desk Setup Flat-lay Presentation Layout",
      "Animated SVG Mockup Device Frames",
      "Fast Image Lazy-loading and Cache Systems"
    ],
    themeColor: "#14B8A6"
  },
  {
    id: "landing-page-mock",
    title: "Landing Page Mockup",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 1,
    hasText: false,
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    description: "A conversion-optimized SaaS landing page featuring clean layouts, interactive signup elements, and smooth hardware-accelerated scroll interactions designed to maximize user onboarding rates.",
    features: [
      "Optimized Above-the-Fold Signup Funnel",
      "Dynamic User Testimonial Carousel",
      "Fully Responsive Desktop and Mobile Visualizations",
      "Tailwind v4 Modern Fluid Grid Styling"
    ],
    themeColor: "#38BDF8"
  },
  {
    id: "walker-ip-legal",
    title: "Walker IP Pty Ltd",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 1,
    hasText: true,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Prisma"],
    description: "A premium and secure client portal built for Walker IP legal agency, offering users trademark filing tools, patent case tracking pipelines, and encrypted document storage vaults.",
    features: [
      "Interactive Intellectual Property Tracking Progress Bar",
      "Secure Encrypted Client Document Upload and Storage",
      "Automated Legal Document Generation System",
      "Sleek and Premium Legal Dashboard Interface"
    ],
    themeColor: "#8B5CF6"
  },
  {
    id: "all-the-roads-map",
    title: "All the roads",
    category: "System Design",
    displayCategory: "Data Visualization",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 1,
    hasText: true,
    tech: ["D3.js", "Three.js", "WebSockets", "Node.js", "Redis"],
    description: "An advanced geographical data visualization dashboard displaying high-density road network maps, vehicle route coordinates, traffic bottlenecks, and telemetry statistics in real-time.",
    features: [
      "High-performance D3.js and Canvas Map Rendering",
      "Live Traffic Congestion Density Overlays",
      "WebSockets Real-time Data Streaming Pipeline",
      "Interactive Route Replay Control Sandbox"
    ],
    themeColor: "#10B981"
  },
  {
    id: "design-showcase",
    title: "Interactive Design Showcase",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 2,
    hasText: false,
    tech: ["Three.js", "WebGL", "Framer Motion", "React"],
    description: "A 3D showcase presentation displaying multiple floating screens, perspective transformations, and shaders mapping client portfolio concepts in an interactive virtual space.",
    features: [
      "Interactive 3D Perspective Virtual Gallery",
      "Custom GLSL Image Warp Hover Shaders",
      "Fluid Touch and Pointer Scroll Controls",
      "Highly Responsive Mobile Layout Adaptations"
    ],
    themeColor: "#6366F1"
  },
  {
    id: "imac-portfolio",
    title: "iMac Digital Portfolio",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 2,
    hasText: false,
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    description: "A creative agency portfolio template displayed on a desktop iMac wrapper mockup, built to highlight digital marketing assets, team stats, and modern animations.",
    features: [
      "Sleek Case Study Layout Templates",
      "Dynamic Project Image Filter Grids",
      "Integrated Contact Forms with Server Actions",
      "SEO Best Practices & Metadata Setups"
    ],
    themeColor: "#06B6D4"
  },
  {
    id: "creative-concept",
    title: "Creative Design Concept",
    category: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 2,
    hasText: false,
    tech: ["React", "CSS Modules", "Framer Motion"],
    description: "A conceptual branding interface that overlays black-and-white portraits onto editorial web typography. Built as a high-end showcase for creative design studios.",
    features: [
      "Editorial Split-Screen Layout Grid",
      "Typography Scale and Stroke Animation Effects",
      "Seamless Page Transitions using Framer Motion",
      "Custom Cursor Follower Interactivity"
    ],
    themeColor: "#F43F5E"
  },
  {
    id: "higher-standard",
    title: "A Higher Standard",
    category: "Web Development",
    displayCategory: "Web Development",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "https://github.com",
    column: 2,
    hasText: true,
    tech: ["React", "Chart.js", "Node.js", "Tailwind CSS"],
    description: "A professional system monitoring dashboard displaying real-time analytics, user growth logs, CPU/memory performance graphs, and service status monitors.",
    features: [
      "Dynamic Dashboard Widget Drag-and-Drop Layout",
      "Real-time Line & Bar Charts with Auto-updating Logs",
      "System Alert and Notification Logs Drawer",
      "Dark and Light Mode Curated HSL Themes"
    ],
    themeColor: "#2563EB"
  }
];

