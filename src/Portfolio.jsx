import profilePic from "./assets/profile.png";
import React, { useEffect, useState } from "react";
import ExperienceSection from "./components/ExperienceSection.jsx";
import Reveal from "./components/Reveal.jsx";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Download,
  ArrowRight,
  Menu,
  X,
  GraduationCap,
  Code2,
  Award,
  MapPin,
  FileText,
  Layers,
  Send,
  Sparkles,
  CheckCircle2,
  Globe,
  Zap,
  Sun,
  Moon,
  Brain,
} from "lucide-react";

const FONT_DISPLAY = '"Poppins", ui-sans-serif, system-ui, sans-serif';
const FONT_BODY = '"Inter", ui-sans-serif, system-ui, sans-serif';

/* ---------------------------------- data ------------------------------------ */
const PROFILE = {
  name: "Nilesh Sanpada",
  role: "AI/GenAI & Software Engineer · LLM Evaluation",
  tagline:
    "Contributing to AI training and LLM evaluation while building reliable full-stack applications with Java, Spring Boot, Python, and React.js.",
  bio:
    "B.Tech Computer Science graduate (2025, Medi-Caps University, Indore) focused on AI/GenAI Engineering, LLM Evaluation, Software Engineering, and Backend Development. Currently contributing remotely on contract to AI training and technical evaluation at Mercor, alongside hands-on full-stack experience with Java, Spring Boot, Python, JavaScript, React.js, REST APIs, and SQL.",
  location: "Bengaluru, India",
  email: "nileshsanpada@gmail.com",
  phone: "+91 8827256350",
  github: "https://github.com/Nileshsanpada",
  linkedin: "https://www.linkedin.com/in/nilesh-sanpada-83446b212/",
  resumeUrl: "/resume.pdf",
};

const STATS = [
  { label: "Projects Built", value: "4+" },
  { label: "CGPA", value: "8.0 / 10" },
  { label: "Location", value: "Bengaluru" },
  { label: "Certifications", value: "3" },
];

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const NAV_IDS = NAV.map((item) => item.id);

const SKILLS = [
  {
    group: "AI, GenAI & LLM Evaluation",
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
    group: "Programming Languages",
    items: ["Java", "JavaScript", "SQL", "Python", "C", "C++"],
  },
  {
    group: "Backend Development",
    items: [
      "Spring Boot",
      "REST APIs",
      "JDBC",
      "Node.js",
      "Express.js",
      "Spring Security",
      "JWT Auth",
    ],
  },
  {
    group: "Frontend Development",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
  },
  {
    group: "Databases & ORM",
    items: ["MySQL", "MongoDB", "Spring Data JPA", "Hibernate", "Flyway"],
  },
  {
    group: "Computer Science Fundamentals",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "DBMS",
      "HTTP Protocol",
      "API Design",
    ],
  },
  {
    group: "Tools & DevOps",
    items: [
      "Git",
      "GitHub",
      "Maven",
      "npm",
      "VS Code",
      "Linux",
      "Docker (Basics)",
      "Jenkins",
      "AWS (Basics)",
    ],
  },
];

const SERVICES = [
  {
    title: "Full-Stack Web Applications",
    desc: "Custom end-to-end web applications built with Java Spring Boot, React.js, and modern databases tailored for high performance and reliability.",
    icon: Globe,
    features: ["Modern React Frontend", "Spring Boot / Node Backend", "Relational & NoSQL Databases"],
  },
  {
    title: "Custom Admin Portals & Dashboards",
    desc: "Enterprise-grade portals with role-based access control (RBAC), real-time data tracking, automated workflows, and reporting.",
    icon: Layers,
    features: ["JWT Authentication", "Role Isolation & Security", "Data Visualization & Analytics"],
  },
  {
    title: "RESTful APIs & Backend Architecture",
    desc: "Secure, optimized RESTful microservices and APIs designed with clean controller-service-repository architecture and database persistence.",
    icon: Zap,
    features: ["Spring Security & JWT", "Database Schema Optimization", "Postman API Documentation"],
  },
  {
    title: "Frontend UI/UX Optimization",
    desc: "Transforming design ideas into responsive, pixel-perfect, and fast user interfaces using React and modern CSS frameworks.",
    icon: Sparkles,
    features: ["Mobile-Responsive Layouts", "Tailwind CSS Styling", "SEO & Performance Tuning"],
  },
];

const PROJECTS = [
  {
    name: "EduCore SMS — School Management System",
    desc: "Enterprise-grade School Management System with dual-portal architecture — an Admin/Faculty portal for admissions, attendance, exams, and fee management, and a Parent portal with child data isolation for real-time progress monitoring. Features auto-grading engine, Flyway-managed 16-table relational schema, and role-based JWT authentication.",
    stack: ["Spring Boot", "React.js", "MySQL", "Spring Security", "JWT", "Flyway"],
    highlights: [
      "Dual-portal architecture (Admin/Faculty + Parent)",
      "Duplicate-safe attendance with <75% defaulter alerts",
      "Auto-grading engine & multi-installment fee tracking",
      "16-table relational DB with Flyway migrations",
    ],
    link: "https://school-management-system-n8pj.vercel.app/login",
    githubLink: "https://github.com/Nileshsanpada",
    featured: true,
  },
  {
    name: "Opportunex — Job Portal Application",
    desc: "Full-stack job portal built using the MERN stack (MongoDB, Express.js, React.js, Node.js) to connect students seeking job opportunities with recruiters. Built a responsive React interface with reusable components, form handling, and API integration. Developed REST APIs and backend services for user, job, and application management.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "Git"],
    highlights: [
      "Full-stack MERN job portal connecting job seekers & recruiters",
      "Responsive React interface with component-driven state & forms",
      "RESTful APIs built with Express & Node.js for job & user management",
      "MongoDB database integration for user, job & application tracking",
    ],
    link: "https://mern-stack-project-khe7.vercel.app/",
    githubLink: "https://github.com/Nileshsanpada",
    featured: true,
  },
  {
    name: "Secure Task Management REST API",
    desc: "Developed a secure REST API for task management using Spring Boot, Spring Security, JWT authentication, JPA, and MySQL. Features role-based authorization, structured request/response handling, and exception validation for reliable API behavior.",
    stack: ["Spring Boot", "Spring Security", "JWT", "JPA", "Hibernate", "MySQL"],
    highlights: [
      "Role-based authorization & JWT endpoint protection",
      "CRUD operations with structured error/response handling",
      "Database persistence with JPA & Hibernate validation",
    ],
    link: "https://github.com/Nileshsanpada",
    githubLink: "https://github.com/Nileshsanpada",
  },
  {
    name: "Full-Stack Authentication Application",
    desc: "Full-stack authentication application connecting a React.js frontend with Spring Boot REST APIs and MySQL. Implemented registration, login, input validation, HTTP exception handling, and controller-service-repository architecture.",
    stack: ["React.js", "Spring Boot", "REST API", "MySQL", "JavaScript"],
    highlights: [
      "Secure user registration and authentication flow",
      "RESTful API integration between React and Spring Boot",
      "Layered Controller-Service-Repository backend design",
    ],
    link: "https://github.com/Nileshsanpada",
    githubLink: "https://github.com/Nileshsanpada",
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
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

const CERTS = [
  { name: "MERN Stack Certification", issuer: "CipherSchools", detail: "Full-stack development with React, Node.js, Express, MongoDB, JWT auth & RESTful API design." },
];

/* --------------------------------- helpers ---------------------------------- */
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

/* ----------------------------------- app ------------------------------------- */
export default function Portfolio() {
  // Theme state with localStorage persistence
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("portfolio_theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
  }, [isDark]);

  // Premium Dynamic Theme Tokens
  const C = isDark
    ? {
        bg: "#0A0E17",
        bgAlt: "#0F1523",
        card: "#131A29",
        border: "#1F2A3D",
        text: "#EAEEF6",
        sub: "#8B96A8",
        violet: "#7C6CF2",
        cyan: "#3FD9E8",
        btnText: "#050810",
        gradient: "linear-gradient(135deg, #7C6CF2 0%, #3FD9E8 100%)",
        cardShadow: "0 10px 30px -15px rgba(0, 0, 0, 0.5)",
        chipBg: "#0A0E17",
      }
    : {
        bg: "#F8FAFC",
        bgAlt: "#F1F5F9",
        card: "#FFFFFF",
        border: "#E2E8F0",
        text: "#0F172A",
        sub: "#475569",
        violet: "#4F46E5",
        cyan: "#0284C7",
        btnText: "#FFFFFF",
        gradient: "linear-gradient(135deg, #4F46E5 0%, #0284C7 100%)",
        cardShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)",
        chipBg: "#F1F5F9",
      };

  const active = useScrollSpy(NAV_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const mailtoUri = `mailto:${PROFILE.email}?subject=${encodeURIComponent(formData.subject || "Inquiry from Portfolio")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoUri;
    
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const GradientText = ({ children, style }) => (
    <span
      style={{
        background: C.gradient,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        ...style,
      }}
    >
      {children}
    </span>
  );

  const SectionLabel = ({ children }) => (
    <p
      style={{
        fontFamily: FONT_BODY,
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: 2,
        textTransform: "uppercase",
        color: isDark ? "#A499FF" : C.violet,
        marginBottom: 10,
      }}
    >
      {children}
    </p>
  );

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: FONT_BODY, minHeight: "100vh", transition: "background-color 0.3s ease, color 0.3s ease" }}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <style>{`
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        section { scroll-margin-top: 90px; }
        ::selection { background: ${C.violet}33; }
        .glow { position: relative; transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .glow::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: ${C.gradient};
          opacity: 0;
          transition: opacity .25s ease;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
        .glow:hover::before { opacity: 1; }
        .glow:hover { transform: translateY(-2px); }
        .navlink { position: relative; }
        .navlink::after {
          content: '';
          position: absolute;
          left: 0; bottom: -6px;
          width: 0%; height: 2px;
          background: ${C.gradient};
          transition: width .2s ease;
        }
        .navlink.active::after, .navlink:hover::after { width: 100%; }
        .btn-primary { transition: transform .2s ease, box-shadow .2s ease; }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 25px -5px ${isDark ? C.violet + "88" : "rgba(79, 70, 229, 0.35)"}; }
        @keyframes float { 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-10px);} }
        .floaty { animation: float 5s ease-in-out infinite; }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 24s linear infinite; }
        @keyframes pulse-ring { 0% { transform: scale(0.95); opacity: 0.8; } 50% { transform: scale(1.1); opacity: 0.4; } 100% { transform: scale(0.95); opacity: 0.8; } }
        .pulse-dot { animation: pulse-ring 2s infinite ease-in-out; }
      `}</style>

      {/* NAVBAR */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          background: isDark ? `${C.bg}CC` : "rgba(255, 255, 255, 0.88)",
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${C.border}`,
          boxShadow: isDark ? "none" : "0 1px 10px rgba(0,0,0,0.03)",
          transition: "background-color 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-8 py-4">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              goTo("about");
            }}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20, color: C.text }}
            aria-label="Nilesh Sanpada — Back to top"
          >
            NS<GradientText>.</GradientText>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.id);
                }}
                aria-current={active === item.id ? "location" : undefined}
                className={`navlink ${active === item.id ? "active" : ""}`}
                style={{ fontFamily: FONT_BODY, fontSize: 13.5, fontWeight: 500, color: active === item.id ? C.text : C.sub }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="p-2 rounded-full transition-all flex items-center justify-center hover:scale-105"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: isDark ? C.cyan : "#D97706",
                boxShadow: C.cardShadow,
                cursor: "pointer",
              }}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to Professional Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Nilesh_Sanpada_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full hover:opacity-90 transition-opacity"
              style={{
                border: `1px solid ${isDark ? C.violet + "66" : C.violet + "44"}`,
                background: isDark ? `${C.violet}15` : `${C.violet}10`,
                fontSize: 13,
                fontWeight: 600,
                color: isDark ? C.cyan : C.violet,
              }}
            >
              <FileText size={15} aria-hidden="true" /> Resume
            </a>

            <button
              type="button"
              onClick={() => goTo("contact")}
              className="btn-primary px-4 py-2 rounded-full"
              style={{ background: C.gradient, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 13, color: C.btnText }}
            >
              Let's talk
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            {/* Theme Toggle Mobile */}
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="p-2 rounded-full transition-all flex items-center justify-center"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                color: isDark ? C.cyan : "#D97706",
              }}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((s) => !s)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="p-1.5 rounded-lg"
              style={{ color: C.text }}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="md:hidden flex flex-col gap-1 px-5 pb-4"
            style={{ background: C.card, borderTop: `1px solid ${C.border}` }}
          >
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(item.id);
                }}
                aria-current={active === item.id ? "location" : undefined}
                className="text-left py-2"
                style={{ fontFamily: FONT_BODY, fontSize: 15, color: active === item.id ? C.cyan : C.text }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.resumeUrl}
              download="Nilesh_Sanpada_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl text-center"
              style={{ background: C.gradient, color: C.btnText, fontWeight: 700, fontSize: 14 }}
            >
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </nav>
        )}
      </header>

      <main id="main-content">
      {/* HERO / ABOUT */}
      <section id="about" className="relative overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full spin-slow"
          style={{ background: C.gradient, filter: "blur(120px)", opacity: isDark ? 0.28 : 0.12 }}
        />
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-36 pb-20 grid md:grid-cols-2 gap-12 items-center relative">
          <div>
            <SectionLabel>Hi, I'm</SectionLabel>
            <h1 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "clamp(36px,6vw,58px)", lineHeight: 1.08 }}>
              {PROFILE.name}
            </h1>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: "clamp(20px,3vw,28px)", marginTop: 10 }}>
              <GradientText>{PROFILE.role}</GradientText>
            </h2>
            <p style={{ fontFamily: FONT_BODY, fontSize: 15.5, color: C.sub, marginTop: 18, maxWidth: 480, lineHeight: 1.7 }}>
              {PROFILE.bio}
            </p>
            <div className="flex items-center gap-2 mt-4" style={{ color: C.sub, fontSize: 13.5 }}>
              <MapPin size={14} color={C.cyan} /> {PROFILE.location}
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={PROFILE.resumeUrl}
                download="Nilesh_Sanpada_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex items-center gap-2.5 px-6 py-3.5 rounded-full shadow-md"
                style={{ background: C.gradient, color: C.btnText, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 14 }}
              >
                <Download size={17} /> Download Resume
              </a>
              <button
                onClick={() => goTo("projects")}
                className="flex items-center gap-2 px-6 py-3.5 rounded-full hover:border-indigo-400 transition-colors"
                style={{
                  border: `1px solid ${C.border}`,
                  fontFamily: FONT_BODY,
                  fontWeight: 600,
                  fontSize: 14,
                  color: C.text,
                  background: C.card,
                  boxShadow: C.cardShadow,
                }}
              >
                View Projects <ArrowRight size={16} color={C.cyan} />
              </button>
            </div>

            <div className="flex items-center gap-5 mt-8">
              <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:opacity-80 transition-opacity"><Github size={20} color={C.sub} aria-hidden="true" /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:opacity-80 transition-opacity"><Linkedin size={20} color={C.sub} aria-hidden="true" /></a>
              <a href={`mailto:${PROFILE.email}`} aria-label="Send email" className="hover:opacity-80 transition-opacity"><Mail size={20} color={C.sub} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative floaty">
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center transition-shadow"
                style={{
                  background: C.gradient,
                  boxShadow: isDark ? `0 40px 90px -20px ${C.violet}66` : "0 25px 60px -15px rgba(79, 70, 229, 0.25)"
                }}
              >
                <div
                  className="w-[94%] h-[94%] rounded-full overflow-hidden"
                  style={{ background: C.bg }}
                >
                  <img
                    src={profilePic}
                    alt="Nilesh Sanpada"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "50%",
                    }}
                  />
                </div>
              </div>
              

            </div>
          </div>
        </div>

        {/* stats strip */}
        <div className="max-w-6xl mx-auto px-5 md:px-8 pb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl p-5 text-center transition-all" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 24 }}>
                  <GradientText>{s.value}</GradientText>
                </p>
                <p style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: C.sub, marginTop: 4 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20" style={{ background: C.bgAlt }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>What I work with</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>
            Technical Skills
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {SKILLS.map((g) => {
              const SkillIcon = g.icon || Code2;
              return (
                <div
                  key={g.group}
                  className={`glow rounded-2xl p-5 ${g.featured ? "sm:col-span-2 lg:col-span-3" : ""}`}
                  style={{
                    background: C.card,
                    border: `1px solid ${g.featured ? (isDark ? C.violet + "44" : C.violet + "33") : C.border}`,
                    boxShadow: C.cardShadow,
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <SkillIcon size={16} color={g.featured ? (isDark ? "#A499FF" : C.violet) : C.cyan} aria-hidden="true" />
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 15 }}>{g.group}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <span
                        key={it}
                        className="skill-tag px-2.5 py-1 rounded-md"
                        style={{
                          background: g.featured ? (isDark ? `${C.violet}14` : `${C.violet}0F`) : C.chipBg,
                          border: `1px solid ${g.featured ? (isDark ? C.violet + "36" : C.violet + "28") : C.border}`,
                          fontSize: 12,
                          color: isDark ? (g.featured ? "#DCE2F4" : C.sub) : "#334155",
                          fontWeight: 500,
                        }}
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>Services I Offer</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>
            How I Can Add Value
          </h2>
          <p style={{ color: C.sub, fontSize: 15, marginTop: 8, maxWidth: 600 }}>
            Building custom software solutions, scalable backends, and modern web applications.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            {SERVICES.map((srv) => {
              const IconComp = srv.icon;
              return (
                <div key={srv.title} className="glow rounded-2xl p-6 md:p-8 flex flex-col justify-between" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                  <div>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${C.violet}15`, border: `1px solid ${C.violet}33` }}>
                      <IconComp size={24} color={C.cyan} />
                    </div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 19 }}>{srv.title}</h3>
                    <p style={{ fontSize: 14, color: C.sub, marginTop: 10, lineHeight: 1.7 }}>{srv.desc}</p>
                    
                    <ul className="mt-5 flex flex-col gap-2">
                      {srv.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2.5" style={{ fontSize: 13, color: C.text }}>
                          <CheckCircle2 size={15} color={C.violet} className="flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4" style={{ borderTop: `1px solid ${C.border}` }}>
                    <button
                      onClick={() => goTo("contact")}
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
                      style={{ color: C.cyan }}
                    >
                      Get in Touch <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <ExperienceSection
        C={C}
        isDark={isDark}
        fontDisplay={FONT_DISPLAY}
        SectionLabel={SectionLabel}
      />

      {/* PROJECTS */}
      <section id="projects" className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>What I've built</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>Projects</h2>

          {/* Featured Project */}
          {PROJECTS.filter((p) => p.featured).map((p) => (
            <div
              key={p.name}
              className="glow rounded-2xl overflow-hidden mt-10"
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                boxShadow: C.cardShadow,
                position: "relative",
              }}
            >
              <div style={{ height: 4, background: C.gradient }} />
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-full"
                    style={{
                      background: isDark ? `${C.violet}22` : `${C.violet}15`,
                      border: `1px solid ${C.violet}44`,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: isDark ? "#A499FF" : C.violet,
                    }}
                  >
                    ★ Featured Project
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "clamp(18px,3vw,24px)" }}>
                    <GradientText>{p.name}</GradientText>
                  </h3>
                  <div className="flex items-center gap-3">
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg flex-shrink-0"
                      style={{ background: C.chipBg, border: `1px solid ${C.border}`, fontSize: 12, fontWeight: 600, color: C.sub }}
                    >
                      <Github size={14} /> Code
                    </a>
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg flex-shrink-0"
                      style={{
                        background: C.chipBg,
                        border: `1px solid ${C.cyan}44`,
                        fontSize: 12,
                        fontWeight: 600,
                        color: C.cyan,
                      }}
                    >
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: C.sub, lineHeight: 1.8, marginTop: 12, maxWidth: 720 }}>
                  {p.desc}
                </p>

                {/* Highlights grid */}
                {p.highlights && (
                  <div className="grid sm:grid-cols-2 gap-3 mt-6">
                    {p.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-2.5 px-4 py-3 rounded-xl"
                        style={{ background: C.chipBg, border: `1px solid ${C.border}` }}
                      >
                        <span style={{ color: C.cyan, marginTop: 2, flexShrink: 0 }}>✓</span>
                        <span style={{ fontSize: 13, color: C.text, lineHeight: 1.5 }}>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-lg"
                      style={{
                        background: isDark ? `${C.violet}15` : `${C.violet}10`,
                        border: `1px solid ${C.violet}33`,
                        fontSize: 12,
                        fontWeight: 500,
                        color: C.cyan,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Other Projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {PROJECTS.filter((p) => !p.featured).map((p) => (
              <div key={p.name} className="glow rounded-2xl overflow-hidden flex flex-col" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <div className="h-28 relative" style={{ background: C.gradient, opacity: 0.9 }}>
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.15)" }}
                  >
                    <Code2 size={32} color="#FFFFFF" />
                  </div>
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 16 }}>{p.name}</h3>
                    <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} on GitHub`} className="flex-shrink-0"><ExternalLink size={16} color={C.cyan} aria-hidden="true" /></a>
                  </div>
                  <p style={{ fontSize: 13, color: C.sub, lineHeight: 1.6 }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {p.stack.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-md" style={{ background: C.chipBg, border: `1px solid ${C.border}`, fontSize: 11, color: C.cyan }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION + CERTS */}
      <section id="education" className="py-20" style={{ background: C.bgAlt }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>Background</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>Education & Certifications</h2>

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="flex flex-col gap-5">
              {EDUCATION.map((e) => (
                <div key={e.degree} className="glow rounded-2xl p-5 flex gap-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                  <GraduationCap size={20} color={C.violet} className="flex-shrink-0 mt-1" />
                  <div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 14.5 }}>{e.degree}</h3>
                    <p style={{ fontSize: 13, color: C.sub, marginTop: 3 }}>{e.school}</p>
                    <div className="flex justify-between mt-2">
                      <span style={{ fontSize: 12, color: C.sub }}>{e.period}</span>
                      <span style={{ fontSize: 12, color: C.cyan, fontWeight: 600 }}>{e.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              {CERTS.map((c) => (
                <div key={c.name} className="glow rounded-2xl p-5 flex gap-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                  <Award size={20} color={C.cyan} className="flex-shrink-0 mt-1" />
                  <div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 14.5 }}>{c.name}</h3>
                    <p style={{ fontSize: 13, color: isDark ? "#A499FF" : C.violet, marginTop: 3, fontWeight: 600 }}>{c.issuer}</p>
                    <p style={{ fontSize: 13, color: C.sub, marginTop: 6, lineHeight: 1.6 }}>{c.detail}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-2xl p-5" style={{ background: C.gradient, boxShadow: C.cardShadow }}>
                <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14.5, color: C.btnText }}>Outside of Code</p>
                <p style={{ fontSize: 13, color: isDark ? "#050810CC" : "#FFFFFFEE", marginTop: 4 }}>Cricket enthusiast & competitive problem solving</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & MESSAGE FORM */}
      <section id="contact" className="py-24">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <Reveal className="text-center">
            <SectionLabel>Get in touch</SectionLabel>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(28px,5vw,42px)" }}>
              Let's Connect &amp; <GradientText>Build Together</GradientText>
            </h2>
            <p style={{ color: C.sub, fontSize: 15, marginTop: 14, maxWidth: 580, margin: "14px auto 0" }}>
              Open to AI/GenAI Engineering, LLM Evaluation, Backend, and Software Engineering roles in Bengaluru &amp; remote opportunities. Feel free to reach out!
            </p>
          </Reveal>

          <div className="grid md:grid-cols-5 gap-8 mt-12">
            {/* Direct Contacts Info */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <a href={`mailto:${PROFILE.email}`} className="glow flex items-center gap-3.5 rounded-2xl p-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <div className="p-2.5 rounded-xl" style={{ background: `${C.violet}15` }} aria-hidden="true">
                  <Mail size={18} color={isDark ? "#A499FF" : C.violet} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 0.8 }}>Email Me</p>
                  <p style={{ fontSize: 13, fontWeight: 500, wordBreak: "break-all" }}>{PROFILE.email}</p>
                </div>
              </a>

              <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="glow flex items-center gap-3.5 rounded-2xl p-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <div className="p-2.5 rounded-xl" style={{ background: `${C.cyan}15` }} aria-hidden="true">
                  <Phone size={18} color={C.cyan} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 0.8 }}>Call / WhatsApp</p>
                  <p style={{ fontSize: 13, fontWeight: 500 }}>{PROFILE.phone}</p>
                </div>
              </a>

              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="glow flex items-center gap-3.5 rounded-2xl p-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <div className="p-2.5 rounded-xl" style={{ background: `${C.violet}15` }} aria-hidden="true">
                  <Linkedin size={18} color={isDark ? "#A499FF" : C.violet} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 0.8 }}>LinkedIn</p>
                  <p style={{ fontSize: 13, fontWeight: 500 }}>nilesh-sanpada</p>
                </div>
              </a>

              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="glow flex items-center gap-3.5 rounded-2xl p-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
                <div className="p-2.5 rounded-xl" style={{ background: `${C.cyan}15` }} aria-hidden="true">
                  <Github size={18} color={C.cyan} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: C.sub, textTransform: "uppercase", letterSpacing: 0.8 }}>GitHub</p>
                  <p style={{ fontSize: 13, fontWeight: 500 }}>Nileshsanpada</p>
                </div>
              </a>
            </div>

            {/* Interactive Form */}
            <div className="md:col-span-3 glow rounded-2xl p-6 md:p-8" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: C.cardShadow }}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18, marginBottom: 16 }}>
                Send a Direct Message
              </h3>

              {formSubmitted ? (
                <div role="status" className="p-6 rounded-xl text-center flex flex-col items-center gap-3" style={{ background: `${C.violet}15`, border: `1px solid ${C.violet}33` }}>
                  <CheckCircle2 size={36} color={C.cyan} aria-hidden="true" />
                  <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 16 }}>Message Prepared!</p>
                  <p style={{ fontSize: 13, color: C.sub }}>Your email app has opened. You can click send to deliver your message.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="contact-name" style={{ fontSize: 12, fontWeight: 600, color: C.sub, display: "block", marginBottom: 6 }}>YOUR NAME *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl outline-none transition-all focus:border-indigo-500"
                      style={{ background: C.chipBg, border: `1px solid ${C.border}`, color: C.text, fontSize: 14 }}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" style={{ fontSize: 12, fontWeight: 600, color: C.sub, display: "block", marginBottom: 6 }}>YOUR EMAIL *</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl outline-none transition-all focus:border-indigo-500"
                      style={{ background: C.chipBg, border: `1px solid ${C.border}`, color: C.text, fontSize: 14 }}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" style={{ fontSize: 12, fontWeight: 600, color: C.sub, display: "block", marginBottom: 6 }}>SUBJECT / PROJECT TYPE</label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Job Opportunity / Web Project"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl outline-none transition-all focus:border-indigo-500"
                      style={{ background: C.chipBg, border: `1px solid ${C.border}`, color: C.text, fontSize: 14 }}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" style={{ fontSize: 12, fontWeight: 600, color: C.sub, display: "block", marginBottom: 6 }}>MESSAGE *</label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      placeholder="Hi Nilesh, I'd like to discuss an opportunity regarding..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl outline-none transition-all focus:border-indigo-500 resize-none"
                      style={{ background: C.chipBg, border: `1px solid ${C.border}`, color: C.text, fontSize: 14 }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary flex items-center justify-center gap-2 w-full py-3.5 rounded-xl mt-2 font-bold text-sm shadow-md"
                    style={{ background: C.gradient, color: C.btnText }}
                  >
                    <Send size={16} aria-hidden="true" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      </main>

      <footer className="pb-12">
        <div className="max-w-6xl mx-auto px-5 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 12.5, color: C.sub }}>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="hover:opacity-80 transition-opacity"><Github size={16} color={C.sub} aria-hidden="true" /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="hover:opacity-80 transition-opacity"><Linkedin size={16} color={C.sub} aria-hidden="true" /></a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Send email" className="hover:opacity-80 transition-opacity"><Mail size={16} color={C.sub} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
