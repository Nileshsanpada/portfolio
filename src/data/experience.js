import {
  Brain,
  Code2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

/**
 * Mercor contract role data.
 * Internal project names, rubrics, client identities, and assessment materials
 * are intentionally omitted to respect confidentiality guidelines.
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
    "Contributing remotely on contract to AI training and technical evaluation initiatives. Focused on improving factual accuracy, reasoning quality, code correctness, and instruction-following performance of AI-generated outputs.",
  contributions: [
    {
      id: "llm-evaluation",
      title: "LLM Evaluation",
      icon: Brain,
      accent: "violet",
      status: "Active",
      points: [
        "Response quality, grounding & factual accuracy",
        "Technical correctness verification",
        "Reasoning and instruction adherence",
      ],
    },
    {
      id: "software-engineering",
      title: "Software Engineering",
      icon: Code2,
      accent: "cyan",
      status: "Active",
      points: [
        "Programming-focused technical analysis",
        "Code quality and logical correctness",
        "Implementation & edge-case review",
      ],
    },
    {
      id: "ai-training",
      title: "AI Training",
      icon: Sparkles,
      accent: "violet",
      status: "Active",
      points: [
        "Human-in-the-loop feedback workflows",
        "Structured, rubric-aligned critiques",
        "Iterative improvement of AI outputs",
      ],
    },
    {
      id: "technical-qa",
      title: "QA & Calibration",
      icon: ShieldCheck,
      accent: "cyan",
      status: "Onboarding",
      points: [
        "Evaluation rubric alignment & consistency",
        "Structured quality assurance documentation",
        "Reviewer onboarding & calibration (in progress)",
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
    "Engagement details are shared at a high level only. Internal project names, evaluation rubrics, assessment content, proprietary datasets, and client materials remain strictly confidential. Reviewer onboarding and calibration activities are ongoing and are not represented as completed professional reviewing work.",
};

export const ADDITIONAL_EXPERIENCE = [
  {
    role: "MERN Stack Trainee",
    org: "CipherSchools",
    employmentType: "Training",
    location: "Remote",
    period: "June 2024 – July 2024",
    bullets: [
      "Built a full-stack task management app using MongoDB, Express.js, React.js, and Node.js.",
      "Implemented JWT authentication with protected routes, registration, and login.",
      "Designed RESTful CRUD APIs with Mongoose ODM for structured data persistence.",
      "Delivered a responsive React UI following Git/GitHub version control workflows.",
    ],
  },
];
