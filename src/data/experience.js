import {
  Brain,
  Code2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

/**
 * Mercor contract role data.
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
    "Contributing to AI training and technical evaluation initiatives with a focus on software engineering, large language model performance, technical reasoning, and structured quality assessment.",
  contributions: [
    {
      id: "llm-evaluation",
      title: "Large Language Model Evaluation",
      icon: Brain,
      accent: "violet",
      points: [
        "Response quality, grounding, and factual accuracy",
        "Technical correctness verification",
        "Reasoning and instruction adherence",
      ],
    },
    {
      id: "software-engineering",
      title: "Software Engineering & Code Analysis",
      icon: Code2,
      accent: "cyan",
      points: [
        "Programming-focused technical analysis",
        "Code quality and logical correctness",
        "Implementation and edge-case evaluation",
      ],
    },
    {
      id: "ai-training",
      title: "AI Training & Human Feedback",
      icon: Sparkles,
      accent: "violet",
      points: [
        "Human-in-the-loop feedback workflows",
        "Structured, rubric-aligned critiques",
        "Iterative improvement of AI-generated outputs",
      ],
    },
    {
      id: "technical-qa",
      title: "Technical Quality Assessment",
      icon: ShieldCheck,
      accent: "cyan",
      points: [
        "Evaluation rubrics and consistency checks",
        "Structured technical documentation",
        "Quality-focused assessment standards",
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
    "Project-specific details are omitted to respect confidentiality obligations.",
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
      "Delivered a responsive React UI following Git and GitHub version control workflows.",
    ],
  },
];
