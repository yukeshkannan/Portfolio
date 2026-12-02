export interface ProjectArchitectureHighlight {
  title: string;
  description: string;
}

export interface ProjectStandoutFeature {
  title: string;
  description: string;
}

export interface ProjectTechGroup {
  label: string;
  items: string[];
}

export interface ProjectMicroservice {
  name: string;
  responsibility: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  category: string;
  displayCategory?: string;
  live: string;
  github: string;
  column: 1 | 2 | 3;
  hasText: boolean;
  tech: string[];
  techGroups?: ProjectTechGroup[];
  description: string;
  features: string[];
  standoutFeatures?: ProjectStandoutFeature[];
  architectureHighlights?: ProjectArchitectureHighlight[];
  microservicesTitle?: string;
  microservices?: ProjectMicroservice[];
  themeColor: string; // Dynamic branding theme color
  image?: string; // Optional preview image path in public/ (e.g. /projects/name.png)
  keyChallenge?: string; // Key Technical Challenge Solved
  impactSummary?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "stockpilot-ims",
    title: "StockPilot — Multi-Tenant Inventory, POS & Business Operations SaaS",
    tagline: "A production-ready, microservices-based cloud SaaS platform unifying inventory tracking, POS billing, multi-warehouse logistics, e-commerce storefront builder, finance, and AI-powered business intelligence.",
    category: "System Design",
    displayCategory: "Full-Stack SaaS • Distributed Microservices",
    live: "https://stock-pilot-ims.vercel.app/",
    github: "https://github.com/yukeshkannan/STOCK_PILOT-IMS",
    column: 1,
    hasText: true,
    tech: [
      "React 18",
      "Node.js",
      "Express.js",
      "MySQL 8",
      "Redis",
      "RabbitMQ",
      "Docker",
      "AWS EC2",
      "Nginx",
      "Google Gemini AI"
    ],
    techGroups: [
      {
        label: "Frontend",
        items: ["React 18", "Vite 6", "Redux Toolkit", "React Router v7", "Recharts", "Lucide Icons", "PWA (vite-plugin-pwa)"]
      },
      {
        label: "Backend & Gateway",
        items: ["Node.js", "Express.js", "API Gateway (http-proxy-middleware)", "JWT Auth", "Zod Validation", "Helmet", "Rate Limiting"]
      },
      {
        label: "Databases & Caching",
        items: ["MySQL 8 (Database-per-Service via Sequelize ORM)", "Redis (ioredis)"]
      },
      {
        label: "Event-Driven Messaging",
        items: ["RabbitMQ (amqplib Topic Exchange)"]
      },
      {
        label: "AI & Integrations",
        items: ["Google Gemini AI (Function-calling Copilot)", "Razorpay", "Brevo"]
      },
      {
        label: "Cloud & DevOps",
        items: ["AWS EC2", "Nginx (Reverse Proxy & Gzip)", "PM2", "Docker & Docker Compose", "Vercel (Edge Proxy + Frontend Hosting)"]
      }
    ],
    description: "A production-ready, microservices-based cloud SaaS platform unifying inventory tracking, POS billing, multi-warehouse logistics, e-commerce storefront builder, finance, and AI-powered business intelligence.",
    features: [
      "Multi-Tenant Isolation & Granular RBAC (6 Role Tiers with Segregation of Duties)",
      "Real-Time Stock Reservation Engine (Available = Current - Reserved) & 8-Movement Ledger",
      "Modular 12-Block Visual E-Commerce Storefront Builder with 6-Stage Order Tracking",
      "High-Speed POS Terminal, GST Invoicing & Gemini Function-Calling AI Business Copilot"
    ],
    architectureHighlights: [
      {
        title: "API Gateway & 10 Independent Microservices",
        description: "Central API Gateway (Port 5000) powered by http-proxy-middleware routes authenticated traffic across 10 isolated domain microservices with Zod schema validation, Helmet headers, and rate limiting."
      },
      {
        title: "Database-per-Service & Strict Multi-Tenancy",
        description: "Every microservice owns an isolated MySQL 8 database (auth_db, tenant_db, product_db, etc.) via Sequelize ORM, enforcing strict row-level tenant isolation via gateway-verified x-tenant-id injection."
      },
      {
        title: "Event-Driven Consistency via RabbitMQ",
        description: "Asynchronous cross-service workflows coordinated over the stockpilot.events Topic Exchange (amqplib) for sale.completed, purchase.approved, stock.low_alert, and transfer.dispatched, paired with Redis caching."
      }
    ],
    microservicesTitle: "10 Independent Domain Microservices (API Gateway Port 5000)",
    microservices: [
      { name: "auth-service", responsibility: "JWT issuance, refresh token rotation & bcrypt password hashing" },
      { name: "tenant-service", responsibility: "Organization onboarding, RBAC roles, support tickets & platform audit logs" },
      { name: "product-service", responsibility: "SKU catalog, barcodes, categories, brands & variants" },
      { name: "inventory-service", responsibility: "Live stock engine (Available = Current - Reserved) & 8-movement audit ledger" },
      { name: "warehouse-service", responsibility: "Multi-warehouse bins, inter-warehouse transfer approvals & segregation of duties" },
      { name: "purchase-service", responsibility: "Vendor management, Purchase Order lifecycle, stock intake & purchase returns" },
      { name: "sales-service", responsibility: "POS terminal, customer ledger, GST/tax printable invoices & storefront orders" },
      { name: "finance-service", responsibility: "Payment receipts, operational expenses, profit/loss & executive reports" },
      { name: "notification-service", responsibility: "Real-time low-stock alerts, out-of-stock & transfer notifications" },
      { name: "ai-service", responsibility: "Google Gemini AI Copilot with function calling over live inventory, sales & warehouse data" }
    ],
    standoutFeatures: [
      {
        title: "Multi-Tenant Isolation & Granular RBAC",
        description: "Supports 6 distinct role tiers (SUPER_ADMIN, ADMIN, MANAGER, STAFF, ACCOUNTANT, DEVELOPER) with permission matrices and segregation of duties (e.g., separate permissions for dispatching vs. receiving warehouse transfers)."
      },
      {
        title: "Real-Time Inventory & Multi-Warehouse Logistics",
        description: "Prevents overselling via stock reservation (Available = Current - Reserved), tracks an 8-type stock movement ledger, and manages end-to-end inter-warehouse transfers (PENDING → APPROVED → COMPLETED)."
      },
      {
        title: "Visual E-Commerce Storefront Builder",
        description: "Tenants build and publish custom public online stores using a modular 12-block drag-and-configure builder (hero carousels, flash sales, lookbooks, reviews, FAQs), complete with tenant-scoped customer auth, 6-stage order tracking, and stock-priority warehouse routing."
      },
      {
        title: "High-Speed POS & GST Invoicing",
        description: "Role-routed POS terminal for cashiers with instant stock availability validation, printable GST/tax invoices, and shareable public invoice links."
      },
      {
        title: "AI Business Copilot (Google Gemini)",
        description: "Integrated conversational AI assistant with live function-calling capabilities to analyze low-stock alerts, warehouse capacities, and business KPIs in natural language."
      },
      {
        title: "Super Admin & Developer Portals",
        description: "Dedicated platform administration dashboard to manage tenant organizations, Razorpay subscriptions, audit trails, support tickets, and system health."
      }
    ],
    themeColor: "#10B981",
    image: "/projects/stockpilot-ims.png",
    keyChallenge: "Engineered a scalable hybrid cloud setup: Frontend hosted globally on Vercel HTTPS with Edge API proxy rewrites routing seamlessly to 11 Node.js processes on AWS EC2 managed by PM2 and Nginx, eliminating browser mixed-content issues and achieving code-split sub-second UI loads.",
    impactSummary: "Seamless hybrid cloud architecture bridging Vercel HTTPS Edge Proxy rewrites to 11 PM2-orchestrated Node.js processes behind Nginx (Reverse Proxy & Gzip) on AWS EC2."
  },
  {
    id: "online-test-assessment",
    title: "SDLC Online Assessment & Proctoring Platform",
    tagline: "A full-stack, anti-cheat proctored online MCQ examination and academic cohort management platform built for both college departments and training institutes.",
    category: "Web Development",
    displayCategory: "Full-Stack MERN • EdTech & Proctoring",
    live: "https://online-test-platform-sdlc.vercel.app/",
    github: "",
    column: 2,
    hasText: true,
    tech: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Recharts",
      "ExcelJS",
      "Brevo API"
    ],
    techGroups: [
      {
        label: "Frontend",
        items: ["React 19", "Vite", "Tailwind CSS v4", "React Router v7", "Framer Motion", "Recharts", "Axios", "Lucide Icons", "SheetJS (xlsx)"]
      },
      {
        label: "Backend & Security",
        items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT (Access + HTTP-only Refresh)", "Cookie-Parser", "Helmet", "Express Rate Limit", "Express Validator", "ExcelJS"]
      },
      {
        label: "Integrations",
        items: ["Brevo Email API (Credentials & OTP Delivery)"]
      }
    ],
    description: "A production-oriented assessment platform that streamlines the complete exam lifecycle—from bulk student onboarding and automated PDF/TXT question parsing to real-time proctored exam delivery, violation tracking, and one-click Excel performance reporting. Supports a dual-mode architecture tailored for both College students (Department/Batch/Year) and Institute trainees (Course Track/Center/Batch Timing).",
    features: [
      "Dual-Track Academic Architecture (College Departments & Training Institutes) with Admin, Trainer & Student RBAC",
      "Browser-Proctored TestEngine with Fullscreen Enforcement, ViolationLog Tracking & Offline Recovery",
      "Custom Regex-Based Bulk PDF & TXT MCQ Question Parser Filtering Headers & Page Noise",
      "Interactive Recharts Analytics, ExcelJS Formatted .xlsx Reports & Brevo OTP/Credential Emails"
    ],
    architectureHighlights: [
      {
        title: "Dual Academic Cohort Architecture",
        description: "Supports both College departments (Department/Batch/Year) and Training Institutes (Course Track/Center/Batch Timing) with role-based access control across Admin, Trainer, and Student portals."
      },
      {
        title: "Browser-Proctored TestEngine & Resilience",
        description: "Enforces fullscreen mode, records tab switches/exits/copy attempts (ViolationLog), randomizes per-student question ordering with localStorage persistence, and enforces DB-level single submission per student-test pair."
      },
      {
        title: "Smart Bulk Parser & Automated Pipelines",
        description: "Custom regex-based client parser extracts structured MCQs and answer keys from raw PDF/TXT files, while ExcelJS builds formatted .xlsx reports and Brevo SMTP API dispatches onboarding & OTP emails."
      }
    ],
    standoutFeatures: [
      {
        title: "Anti-Cheat Proctored Exam Engine",
        description: "Enforces fullscreen mode, monitors tab switches, fullscreen exits, and copy attempts (ViolationLog), randomizes question ordering per student with localStorage persistence, supports offline network-drop recovery, and auto-submits on timer expiry or violation thresholds."
      },
      {
        title: "Role-Based Admin & Faculty Control Center",
        description: "Interactive Recharts analytics dashboard, dual-track cohort and student management (Centers, Departments, Batch Tracks) with bulk onboarding, plus automated credential & OTP password reset emails via Brevo SMTP API."
      },
      {
        title: "Smart Bulk Question Parser (PDF & TXT)",
        description: "Custom client-side regex parser that extracts structured MCQs, inline/multi-line options, and answer keys from raw TXT/PDF documents while filtering out headers, footers, and page noise."
      },
      {
        title: "Results & Excel Reporting",
        description: "Toggleable instant student result screens and server-generated formatted .xlsx performance reports powered by ExcelJS and SheetJS."
      },
      {
        title: "Security & Performance",
        description: "JWT access + HTTP-only cookie refresh token authentication, bcryptjs password hashing, Helmet security headers, strict CORS origin rules, and tiered rate limiting (auth, OTP, and general API limiters)."
      }
    ],
    themeColor: "#10B981",
    image: "/projects/online-test-assessment.png",
    keyChallenge: "Built a browser-proctored TestEngine with fullscreen enforcement, tab-switch and copy violation logging (ViolationLog), per-student randomized question sequencing, and offline network-drop recovery—backed by database-level duplicate submission locks.",
    impactSummary: "Streamlines the complete examination lifecycle across College & Institute cohorts with custom PDF/TXT regex MCQ parsing, ExcelJS reporting, and automated Brevo credential & OTP delivery."
  },
  {
    id: "nsn-college-portal",
    title: "N.S.N. College Website & Admin Portal",
    category: "Web Development",
    displayCategory: "Live Production & Admin CMS",
    live: "https://nsn.ac.in/",
    github: "",
    column: 2,
    hasText: true,
    tech: ["JavaScript", "PHP", "MySQL", "REST APIs", "Admin CMS", "HTML5 & CSS3"],
    description: "Live production institutional website and administrative management portal for N.S.N. College of Engineering and Technology (NSNCET). Powers academic department portals, TNEA admissions, placement cell updates, statutory IQAC disclosures, and an internal admin dashboard for dynamic content operations.",
    features: [
      "Role-Based Admin Panel for Announcements, Circulars, Events & Placement Galleries",
      "Dynamic Department & Academics Portals Covering UG, PG & MBA Programs",
      "Admissions Gateway & Feedback Modules for Students, Parents, Alumni & Employers",
      "Statutory Governance & Mandatory Disclosure Publishing (IQAC, Committees & Exam Cell)"
    ],
    themeColor: "#0EA5E9",
    image: "/projects/nsn-college-portal.png",
    keyChallenge: "Structuring a centralized admin CMS workflow so college staff can safely publish circulars, placement updates, department records, and event galleries directly to the live institutional website with zero downtime."
  },
  {
    id: "velora-crm",
    title: "Velora CRM — Enterprise Microservices CRM, HR & Billing Platform",
    tagline: "A full-stack, production-ready enterprise CRM monorepo built with a React frontend, an API Gateway, and 12 decoupled Node.js/Express microservices powered by MongoDB, Redis, RabbitMQ, and Docker.",
    category: "System Design",
    displayCategory: "Enterprise Monorepo • 12 Microservices",
    live: "",
    github: "",
    column: 3,
    hasText: true,
    tech: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "RabbitMQ",
      "AWS S3",
      "Docker",
      "Caddy",
      "Oracle Cloud"
    ],
    techGroups: [
      {
        label: "Frontend",
        items: ["React 19", "Vite", "Tailwind CSS", "React Router v7 (Lazy Code Splitting)", "Framer Motion", "Recharts", "@hello-pangea/dnd", "React Big Calendar", "Axios", "Lucide Icons"]
      },
      {
        label: "Backend & Gateway",
        items: ["Node.js", "Express.js", "express-http-proxy", "JWT", "bcryptjs", "RBAC"]
      },
      {
        label: "Databases & Messaging",
        items: ["MongoDB (Mongoose)", "Redis (Caching & Sliding-Window Rate Limiting)", "RabbitMQ (amqplib Async Messaging)"]
      },
      {
        label: "Integrations & Storage",
        items: ["AWS S3 (@aws-sdk/client-s3, multer-s3)", "Brevo (sib-api-v3-sdk Transactional Emails)"]
      },
      {
        label: "DevOps & Deployment",
        items: ["Docker", "Docker Compose", "Caddy (Reverse Proxy)", "Oracle Cloud Infrastructure (OCI)"]
      }
    ],
    description: "Velora CRM is a unified multi-role business management platform designed to streamline sales pipelines, customer support, invoicing, document storage, and internal HR/payroll operations in one system. Built as an npm workspaces monorepo, it separates domain logic into 12 independent microservices behind a centralized API Gateway with role-based access control (RBAC) for Admins, Sales, HR, Employees, and Clients.",
    features: [
      "13-Service Backend (API Gateway + 12 Domain Microservices) in an npm Workspaces Monorepo",
      "Drag-and-Drop Sales Kanban Pipeline, Lead Tracking & Product Catalog Management",
      "HR & Payroll Suite with Attendance, Leave Workflows & Downloadable Payslip Modals",
      "Hardened Gateway Security: JWT Enforcement, Anti-Spoofing Headers & Correlation ID Tracing"
    ],
    architectureHighlights: [
      {
        title: "npm Workspaces Monorepo (apps/* & packages/*)",
        description: "Organizes the React 19 frontend, API Gateway, and 12 domain services under apps/* alongside shared packages/* (database for Mongoose connections and utils for JWT middleware, Redis caching/rate-limiting, and RabbitMQ helpers)."
      },
      {
        title: "Hardened API Gateway (apps/gateway)",
        description: "Centralized Express HTTP proxy enforcing strict JWT signature verification, header sanitization to prevent x-user-* / x-active-role spoofing, X-Correlation-ID request tracing, and sliding-window rate limiting."
      },
      {
        title: "Event-Driven Messaging & Caching",
        description: "RabbitMQ (amqplib) coordinates asynchronous events such as transactional Brevo email notifications and support alerts, backed by Redis caching across Docker Compose containers behind Caddy on OCI."
      }
    ],
    microservicesTitle: "12 Independent Domain Microservices (apps/gateway + 12 Services)",
    microservices: [
      { name: "auth-service", responsibility: "Authentication, JWT issuance, bcrypt, RBAC & password reset emails" },
      { name: "contact-service", responsibility: "Customer records & contact lifecycle management" },
      { name: "opportunity-service", responsibility: "Sales pipeline stages & deal tracking" },
      { name: "task-service", responsibility: "Task assignment workflows & calendar scheduling" },
      { name: "notification-service", responsibility: "Brevo transactional emails & RabbitMQ event-driven alerts" },
      { name: "analytics-service", responsibility: "Aggregated cross-service business & pipeline metrics" },
      { name: "document-service", responsibility: "Multer + AWS S3 / local file upload & document vault" },
      { name: "product-service", responsibility: "Enterprise product catalog management" },
      { name: "invoice-service", responsibility: "Invoice creation, payment tracking & client billing views" },
      { name: "ticket-service", responsibility: "End-to-end customer support ticketing linked to contacts" },
      { name: "search-service", responsibility: "Federated cross-service search across contacts, deals, tickets & products" },
      { name: "hr-service", responsibility: "Employee attendance, leave approvals, payroll generation & payslips" }
    ],
    standoutFeatures: [
      {
        title: "Sales & Pipeline Management",
        description: "Interactive drag-and-drop Kanban board (@hello-pangea/dnd) for deal stages, lead/contact management, and product catalog tracking."
      },
      {
        title: "Role-Based Dashboards & RBAC",
        description: "Dedicated views and route-level permissions tailored for Admin, Sales, HR, Employee, and Client roles."
      },
      {
        title: "HR & Payroll Suite",
        description: "Employee attendance tracking, leave application workflows, payroll generation drawer, summary analytics, and downloadable payslip modals."
      },
      {
        title: "Billing & Payments",
        description: "Full invoice creation and management, payment status tracking, and dedicated client-facing invoice views."
      },
      {
        title: "Customer Support & Ticketing",
        description: "End-to-end support ticket resolution system with event-driven notifications and contact record linking."
      },
      {
        title: "Cross-Service Search, Docs & Analytics",
        description: "Federated search across CRM entities, Recharts analytics dashboards, team calendar scheduling, and AWS S3 / local document storage."
      }
    ],
    themeColor: "#6366F1",
    image: "/projects/velora-crm-real.jpg",
    keyChallenge: "Hardening a 13-service npm workspaces monorepo (API Gateway + 12 domain microservices) with strict JWT signature enforcement, anti-header-spoofing sanitization (blocking forged x-user-* and x-active-role headers), X-Correlation-ID distributed tracing, and Redis sliding-window rate limiting.",
    impactSummary: "Containerized with Docker Compose and Caddy reverse proxy for Oracle Cloud Infrastructure (OCI), pairing a lazy-loaded React 19 UI with RabbitMQ async events and Redis caching."
  }
];
