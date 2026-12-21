import {
  Brain,
  Code2,
  Sparkles,
  ShieldCheck,
  Bot,
  Cpu,
} from "lucide-react";

/**
 * Mercor contract role data.
 *
 * Logo note: If you obtain an official Mercor brand SVG/PNG you are permitted
 * to display, import it from `src/assets/` and assign it to `logoSrc`.
 * When `logoSrc` is null, the UI renders a minimal monochrome monogram badge.
 */
export const MERCOR_EXPERIENCE = {
  company: "Mercor",
  companyUrl: "https://www.mercor.com",
  logoSrc: null,
  role: "AI Training & Technical Evaluation Contributor",
  employmentType: "Contract",
  location: "Remote",
  duration: "2026 – Present",
  summary:
    "Contributing to AI training and evaluation initiatives through technical expertise in software engineering, programming, problem-solving, and large language model evaluation. Focused on improving the accuracy, reliability, reasoning capabilities, and instruction-following performance of AI-generated outputs.",
  contributions: [
    {
      id: "llm-evaluation",
      title: "LLM Evaluation",
      icon: Brain,
      accent: "violet",
      points: [
        "AI response quality assessment",
        "Technical correctness",
        "Reasoning and instruction adherence",
      ],
    },
    {
      id: "software-engineering",
      title: "Software Engineering",
      icon: Code2,
      accent: "cyan",
      points: [
        "Programming-focused technical analysis",
        "Code quality and logical correctness",
        "Problem-solving and implementation evaluation",
      ],
    },
    {
      id: "ai-training",
      title: "AI Training",
      icon: Sparkles,
      accent: "violet",
      points: [
        "Human-in-the-loop evaluation workflows",
        "Structured feedback",
        "AI-generated content improvement",
      ],
    },
    {
      id: "technical-qa",
      title: "Technical Quality Assurance",
      icon: ShieldCheck,
      accent: "cyan",
      points: [
        "Evaluation rubrics",
        "Consistency and reliability",
        "Reviewer onboarding and calibration activities",
      ],
    },
  ],
  skills: [
    "LLM Evaluation",
    "AI Training",
    "Prompt Engineering",
    "Python",
    "Java",
    "JavaScript",
    "Software Engineering",
    "Code Analysis",
    "Quality Assurance",
    "Human Feedback",
    "Generative AI",
    "Technical Reasoning",
  ],
  confidentialityNote:
    "Engagement details are shared at a high level only. Project specifics, internal documents, evaluation rubrics, assessment content, proprietary datasets, and client materials remain strictly confidential.",
};

/**
 * Additional experience preserved from the original portfolio.
 */
export const ADDITIONAL_EXPERIENCE = [
  {
    role: "MERN Stack Trainee",
    org: "CipherSchools",
    employmentType: "Training",
    location: "Remote",
    period: "June 2024 – July 2024",
    bullets: [
      "Developed a full-stack task management application using MongoDB, Express.js, React.js, and Node.js.",
      "Implemented JWT-based authentication with secure login, registration, and protected routes.",
      "Designed RESTful APIs for CRUD operations, improving application performance and maintainability.",
      "Integrated MongoDB for efficient data storage and retrieval with Mongoose ODM.",
      "Built a responsive user interface with React.js, ensuring a seamless user experience across devices.",
      "Used Git and GitHub for version control and collaborative development practices.",
    ],
  },
];

/**
 * AI & technical certifications shown under Professional Experience.
 * Add `verifyUrl`, `issuer`, or `issuedDate` only when verified values are provided.
 */
export const AI_CERTIFICATIONS = [
  {
    id: "introduction-to-agents",
    title: "Introduction to Agents",
    category: "AI Agents & Workflows",
    icon: Bot,
    accent: "violet",
    issuer: null,
    issuedDate: null,
    verifyUrl: null,
  },
  {
    id: "mastering-model-mechanics",
    title: "Mastering Model Mechanics",
    category: "LLM Foundations & Reasoning",
    icon: Cpu,
    accent: "cyan",
    issuer: null,
    issuedDate: null,
    verifyUrl: null,
  },
];
