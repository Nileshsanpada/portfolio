import {
  Brain,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
} from "lucide-react";

export const PROFILE = {
  name: "Nilesh Sanpada",
  shortName: "NS",
  role: "AI/GenAI & Software Engineer",
  subRole: "LLM Evaluation · Backend Development · Full-Stack Systems",
  availability: "Open to AI/GenAI, LLM Evaluation & Software Engineering roles",
  bio: "B.Tech Computer Science graduate (2025, Medi-Caps University, Indore) focused on AI/GenAI Engineering, LLM Evaluation, Software Engineering, and Backend Development. Contributing remotely on contract to AI training and technical evaluation at Mercor while building reliable full-stack systems with Java, Spring Boot, Python, JavaScript, React.js, and SQL.",
  location: "Bengaluru, India",
  email: "nileshsanpada@gmail.com",
  phone: "+91 8827256350",
  github: "https://github.com/Nileshsanpada",
  linkedin: "https://www.linkedin.com/in/nilesh-sanpada-83446b212/",
  resumeUrl: "/resume.pdf",
};

export const HERO_METRICS = [
  { value: "Mercor", label: "AI Evaluation · Contract" },
  { value: "6", label: "Featured Projects" },
  { value: "8.0 / 10", label: "B.Tech CSE CGPA" },
  { value: "3", label: "Certifications" },
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const SKILLS = [
  {
    index: "01",
    group: "AI, GenAI & LLM Evaluation",
    subtitle: "Core focus in model evaluation, structured feedback, and reasoning quality.",
    featured: true,
    icon: Brain,
    items: [
      "LLM Evaluation",
      "AI Training",
      "Prompt Engineering",
      "Generative AI",
      "Human Feedback",
      "Technical Reasoning",
      "Code Analysis",
      "Quality Assurance",
    ],
  },
  {
    index: "02",
    group: "Programming Languages",
    icon: Terminal,
    items: ["Java", "Python", "JavaScript", "SQL", "C", "C++"],
  },
  {
    index: "03",
    group: "Backend & APIs",
    icon: Server,
    items: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "JWT Auth",
      "Node.js",
      "Express.js",
      "JDBC",
    ],
  },
  {
    index: "04",
    group: "Frontend Engineering",
    icon: Code2,
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
  },
  {
    index: "05",
    group: "Databases & ORM",
    icon: Database,
    items: ["MySQL", "MongoDB", "Spring Data JPA", "Hibernate", "Flyway"],
  },
  {
    index: "06",
    group: "CS Fundamentals & DevOps",
    icon: Wrench,
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "API Design",
      "Git",
      "GitHub",
      "Maven",
      "Linux",
      "Docker (Basics)",
      "Jenkins",
      "AWS (Basics)",
    ],
  },
];

export const SERVICES = [
  {
    index: "01",
    title: "Full-Stack Web Applications",
    desc: "End-to-end web platforms built with Java Spring Boot, React.js, and modern relational or NoSQL databases engineered for reliability and maintainability.",
    icon: Globe,
    features: ["Responsive React Frontend", "Spring Boot / Node Backend", "Relational & NoSQL Databases"],
  },
  {
    index: "02",
    title: "Admin Portals & Dashboards",
    desc: "Role-based portals with isolated access controls, clean operational workflows, real-time tracking, and structured reporting.",
    icon: Layers,
    features: ["JWT Authentication & RBAC", "Data Isolation & Security", "Structured Dashboards"],
  },
  {
    index: "03",
    title: "RESTful APIs & Backend Systems",
    desc: "Secure, modular APIs designed with layered controller-service-repository architecture, validation, and database migrations.",
    icon: Zap,
    features: ["Spring Security & JWT", "Schema Design & Migrations", "Clean Error Handling"],
  },
  {
    index: "04",
    title: "UI Engineering & Optimization",
    desc: "Turning product ideas into fast, accessible, mobile-first interfaces using React, Tailwind CSS, and modern web standards.",
    icon: Sparkles,
    features: ["Mobile-First Layouts", "Accessible Theme Systems", "SEO & Performance"],
  },
];

export const PROJECT_CATEGORIES = ["All", "AI & Systems", "Full-Stack", "Backend & APIs"];

export const PROJECTS = [
  {
    name: "EduCore SMS",
    subtitle: "School Management System",
    category: "Full-Stack",
    featured: true,
    label: "Full-Stack · Java",
    desc: "Enterprise-style dual-portal School Management System with separate Admin/Faculty and Parent portals, strict child-data isolation, duplicate-safe attendance with <75% defaulter alerts, auto-grading engine, multi-installment fee tracking, and a Flyway-managed 16-table relational schema.",
    stack: ["Spring Boot", "React.js", "MySQL", "Spring Security", "JWT", "Flyway"],
    highlights: [
      "Dual-portal architecture (Admin/Faculty + Parent)",
      "Attendance engine with <75% defaulter alerts",
      "Auto-grading & multi-installment fee tracking",
      "16-table relational schema with Flyway migrations",
    ],
    previewLines: [
      "PORTAL  Admin / Faculty / Parent (RBAC)",
      "SCHEMA  16 normalized tables · Flyway",
      "AUTH    JWT + Spring Security isolation",
      "STATUS  Live on Vercel",
    ],
    link: "https://school-management-system-n8pj.vercel.app/login",
    githubLink: "https://github.com/Nileshsanpada/school-management-system",
  },
  {
    name: "AI Agent Workflow Builder",
    subtitle: "n8d-clone",
    category: "AI & Systems",
    featured: true,
    label: "AI · Full-Stack",
    desc: "Full-stack AI Agent Workflow Builder engineered with Next.js, Node.js, Hasura GraphQL, and PostgreSQL — bringing together modern workflow orchestration, typed GraphQL APIs, and persistent relational storage.",
    stack: ["Next.js", "Node.js", "Hasura GraphQL", "PostgreSQL"],
    highlights: [
      "Full-stack AI agent workflow orchestration app",
      "GraphQL API layer powered by Hasura",
      "PostgreSQL persistence for workflow data",
      "Deployed live for interactive testing",
    ],
    previewLines: [
      "STACK   Next.js · Node.js · Hasura",
      "DATA    PostgreSQL + GraphQL layer",
      "DOMAIN  AI Agent Workflows",
      "STATUS  Live on Vercel",
    ],
    link: "https://n8d-clone.vercel.app",
    githubLink: "https://github.com/Nileshsanpada/n8d-clone",
  },
  {
    name: "Fault-Tolerant Data Processor",
    subtitle: "Event Ingestion & Deduplication",
    category: "AI & Systems",
    featured: true,
    label: "Systems · Java",
    desc: "Fault-tolerant data processing system built in Java featuring unreliable JSON event ingestion, dynamic schema normalization, SHA-256 fingerprint deduplication, ACID transaction rollbacks, real-time query aggregations, and an interactive dashboard.",
    stack: ["Java", "JSON Ingestion", "SHA-256", "ACID Transactions", "Dashboard"],
    highlights: [
      "Dynamic normalization for unreliable JSON events",
      "SHA-256 fingerprint-based deduplication",
      "ACID transaction rollback guarantees",
      "Real-time query aggregations & live dashboard",
    ],
    previewLines: [
      "INGEST  Unreliable JSON normalization",
      "DEDUPE  SHA-256 event fingerprinting",
      "SAFETY  ACID transaction rollbacks",
      "STATUS  Live on Render",
    ],
    link: "https://fault-tolerant-data-processor.onrender.com/",
    githubLink: "https://github.com/Nileshsanpada/fault-tolerant-data-processor",
  },
  {
    name: "Opportunex",
    subtitle: "MERN Job Portal",
    category: "Full-Stack",
    featured: false,
    label: "MERN Stack",
    desc: "Dynamic full-stack job portal built with MongoDB, Express.js, React.js, and Node.js connecting students seeking opportunities with recruiters, complete with responsive UI components, form handling, and RESTful APIs.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
    link: "https://mern-stack-project-ecru.vercel.app",
    githubLink: "https://github.com/Nileshsanpada/mern-stack-project",
  },
  {
    name: "Secure Task Management API",
    subtitle: "Spring Boot REST Service",
    category: "Backend & APIs",
    featured: false,
    label: "Backend · Security",
    desc: "Secure REST API built with Spring Boot, Spring Security, JWT authentication, JPA, and MySQL featuring role-based authorization, structured request/response handling, and exception validation.",
    stack: ["Spring Boot", "Spring Security", "JWT", "JPA", "Hibernate", "MySQL"],
    link: "https://github.com/Nileshsanpada/secure-task-api",
    githubLink: "https://github.com/Nileshsanpada/secure-task-api",
  },
  {
    name: "Full-Stack Authentication App",
    subtitle: "React + Spring Boot",
    category: "Backend & APIs",
    featured: false,
    label: "Auth · Full-Stack",
    desc: "Full-stack authentication app connecting a React.js frontend with Spring Boot REST APIs and MySQL, implementing registration, login, input validation, HTTP exception handling, and layered architecture.",
    stack: ["React.js", "Spring Boot", "REST API", "MySQL", "JavaScript"],
    link: "https://github.com/Nileshsanpada",
    githubLink: "https://github.com/Nileshsanpada",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    school: "Medi-Caps University, Indore",
    period: "2021 – 2025",
    score: "CGPA: 8.0 / 10",
  },
  {
    degree: "Higher Secondary (Class XII)",
    school: "Harsukh Digamber Jain Higher Secondary School, Barwani",
    period: "2021",
    score: "77.8%",
  },
  {
    degree: "Secondary School (Class X)",
    school: "Sharda Academy, Anjad",
    period: "2019",
    score: "79.8%",
  },
];

export const CERTS = [
  {
    name: "MERN Stack Certification",
    issuer: "CipherSchools",
    detail: "Full-stack development with React, Node.js, Express, MongoDB, JWT auth & RESTful API design.",
  },
];
