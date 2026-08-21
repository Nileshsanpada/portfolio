import profilePic from "./assets/profile.png";
import React, { useEffect, useState } from "react";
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
  Briefcase,
  Code2,
  Award,
  MapPin,
} from "lucide-react";

/* ------------------------------ design tokens ------------------------------ */
const C = {
  bg: "#0A0E17",
  bgAlt: "#0F1523",
  card: "#131A29",
  border: "#1F2A3D",
  text: "#EAEEF6",
  sub: "#8B96A8",
  violet: "#7C6CF2",
  cyan: "#3FD9E8",
  gradient: "linear-gradient(135deg, #7C6CF2 0%, #3FD9E8 100%)",
};

const FONT_DISPLAY = '"Poppins", ui-sans-serif, system-ui, sans-serif';
const FONT_BODY = '"Inter", ui-sans-serif, system-ui, sans-serif';

/* ---------------------------------- data ------------------------------------ */
// const PROFILE = {
//   name: "Nilesh Sanpada",
//   role: "Full Stack Developer",
//   tagline: "I build fast, full-stack products with the MERN stack & Spring Boot.",
//   bio: "CS undergrad from Medi-Caps University who enjoys turning ideas into shipped, working software — clean React front-ends backed by solid Node.js and Spring Boot APIs.",
//   location: "Indore, Madhya Pradesh, India",
//   email: "nilesh.sanpada1611@gmail.com",
//   phone: "+91 8827256350",
//   github: "https://github.com/Nileshsanpada",
//   linkedin: "https://linkedin.com/in/nilesh-sanpada",
// };

const PROFILE = {
  name: "Nilesh Sanpada",
  role: "Full Stack Java Developer",

  tagline:
    "Building scalable full-stack web applications using Java, Spring Boot, React.js, and modern web technologies.",

  bio:
    "Computer Science graduate passionate about developing high-performance web applications. Skilled in Java, Spring Boot, React.js, Node.js, MySQL, and MongoDB with hands-on experience building full-stack projects. Currently seeking opportunities as a Full Stack Java Developer.",

  location: "Indore, Madhya Pradesh, India",
  email: "nilesh.sanpada1611@gmail.com",
  phone: "+91 8827256350",
  github: "https://github.com/Nileshsanpada",
  linkedin: "https://linkedin.com/in/nilesh-sanpada",
};

const STATS = [
  { label: "Projects Built", value: "3+" },
  { label: "CGPA", value: "7.95" },
  { label: "Users Served", value: "500+" },
  { label: "Certifications", value: "1" },
];

const NAV = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

const SKILLS = [
  {
    group: "Programming Languages",
    items: ["Java", "JavaScript", "SQL", "C", "C++"],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    group: "Backend",
    items: [
      "Spring Boot",
      "Spring Security",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
    ],
  },
  {
    group: "Databases",
    items: ["MySQL", "MongoDB", "Spring Data JPA", "Hibernate", "Flyway"],
  },
  {
    group: "Tools & Technologies",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Maven",
      "VS Code",
    ],
  },
  {
    group: "Core Computer Science",
    items: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "MERN Stack Trainee",
    org: "CipherSchools",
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
    featured: true,
  },
  {
    name: "Opportunex — Job Portal",
    desc: "A job portal that bridges students seeking opportunities with recruiters, with a responsive React frontend and a scalable Node/Express backend.",
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    link: "https://github.com/Nileshsanpada",
  },
  {
    name: "Full Stack E-Commerce App",
    desc: "Production-style e-commerce app with auth, product browsing, cart, checkout, secure payments, and order management.",
    stack: ["Spring Boot", "React.js", "MySQL", "Material UI", "Tailwind CSS"],
    link: "https://github.com/Nileshsanpada",
  },
];

const EDUCATION = [
  {
    degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
    school: "Medi-Caps University, Indore",
    period: "2021 – 2025",
    score: "CGPA: 7.95/10",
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
  { name: "MERN Stack Certification", issuer: "Sanchit Sir (Ex-Amazon Backend Engineer)", detail: "Full-stack development with React, Node.js, EJS, Mongoose, auth & API design." },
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
      color: C.violet,
      marginBottom: 10,
    }}
  >
    {children}
  </p>
);

/* ----------------------------------- app ------------------------------------- */
export default function Portfolio() {
  const ids = ["about", "skills", "experience", "projects", "education", "contact"];
  const active = useScrollSpy(ids);
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: FONT_BODY, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        section { scroll-margin-top: 90px; }
        ::selection { background: ${C.violet}55; }
        .glow { position: relative; }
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
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px -8px ${C.violet}88; }
        @keyframes float { 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-14px);} }
        .floaty { animation: float 5s ease-in-out infinite; }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        .spin-slow { animation: spin-slow 22s linear infinite; }
      `}</style>

      {/* NAVBAR */}
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{ background: `${C.bg}CC`, backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.border}` }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 md:px-8 py-4">
          <button onClick={() => goTo("about")} style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 20 }}>
            NS<GradientText>.</GradientText>
          </button>
          <nav className="hidden md:flex items-center gap-8">
            {ids.map((id, i) => (
              <button
                key={id}
                onClick={() => goTo(id)}
                className={`navlink ${active === id ? "active" : ""}`}
                style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: active === id ? C.text : C.sub }}
              >
                {NAV[i]}
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} color={C.sub} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} color={C.sub} /></a>
            <button
              onClick={() => goTo("contact")}
              className="btn-primary px-4 py-2 rounded-full"
              style={{ background: C.gradient, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 13, color: "#050810" }}
            >
              Let's talk
            </button>
          </div>
          <button className="md:hidden" onClick={() => setMenuOpen((s) => !s)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden flex flex-col gap-1 px-5 pb-4" style={{ borderTop: `1px solid ${C.border}` }}>
            {ids.map((id, i) => (
              <button key={id} onClick={() => goTo(id)} className="text-left py-2" style={{ fontFamily: FONT_BODY, fontSize: 15, color: C.text }}>
                {NAV[i]}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO / ABOUT */}
      <section id="about" className="relative overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full spin-slow"
          style={{ background: C.gradient, filter: "blur(120px)", opacity: 0.28 }}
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
            <p style={{ fontFamily: FONT_BODY, fontSize: 16, color: C.sub, marginTop: 18, maxWidth: 460, lineHeight: 1.7 }}>
              {PROFILE.bio}
            </p>
            <div className="flex items-center gap-2 mt-4" style={{ color: C.sub, fontSize: 13.5 }}>
              <MapPin size={14} /> {PROFILE.location}
            </div>
            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => goTo("contact")}
                className="btn-primary flex items-center gap-2 px-6 py-3 rounded-full"
                style={{ background: C.gradient, color: "#050810", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 14 }}
              >
                Contact Me <ArrowRight size={16} />
              </button>
              <button
                onClick={() => goTo("projects")}
                className="flex items-center gap-2 px-6 py-3 rounded-full"
                style={{ border: `1px solid ${C.border}`, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 14, color: C.text }}
              >
                <Download size={16} /> View Work
              </button>
            </div>
            <div className="flex items-center gap-5 mt-8">
              <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={20} color={C.sub} /></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20} color={C.sub} /></a>
              <a href={`mailto:${PROFILE.email}`}><Mail size={20} color={C.sub} /></a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative floaty">
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full flex items-center justify-center"
                style={{ background: C.gradient, boxShadow: `0 40px 90px -20px ${C.violet}66` }}
              >
                <div
                  className="w-[92%] h-[92%] rounded-full overflow-hidden"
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
              <div
                className="absolute -bottom-3 -left-6 px-4 py-2 rounded-xl"
                style={{ background: C.card, border: `1px solid ${C.border}` }}
              >
                <span style={{ fontFamily: FONT_BODY, fontSize: 12.5, color: C.sub }}></span>
              </div>
            </div>
          </div>
        </div>

        {/* stats strip */}
        <div className="max-w-6xl mx-auto px-5 md:px-8 pb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-xl p-5 text-center" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 26 }}>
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
            Skills & Technologies
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {SKILLS.map((g) => (
              <div key={g.group} className="glow rounded-2xl p-5" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="flex items-center gap-2 mb-3">
                  <Code2 size={16} color={C.cyan} />
                  <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 15 }}>{g.group}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span
                      key={it}
                      className="px-2.5 py-1 rounded-md"
                      style={{ background: C.bg, border: `1px solid ${C.border}`, fontSize: 12, color: C.sub }}
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>Where I've worked</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>Experience</h2>

          <div className="mt-10 flex flex-col gap-6">
            {EXPERIENCE.map((job) => (
              <div key={job.role} className="glow rounded-2xl p-6 md:p-8" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: C.gradient }}>
                    <Briefcase size={20} color="#050810" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 18 }}>{job.role}</h3>
                      <span style={{ fontSize: 12.5, color: C.sub }}>{job.period}</span>
                    </div>
                    <p style={{ color: C.cyan, fontSize: 14, marginTop: 2 }}>{job.org}</p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-2" style={{ fontSize: 14, color: C.sub, lineHeight: 1.7 }}>
                          <span style={{ color: C.violet }}>—</span>{b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20" style={{ background: C.bgAlt }}>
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
                position: "relative",
              }}
            >
              {/* Gradient accent bar */}
              <div style={{ height: 4, background: C.gradient }} />
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className="px-3 py-1 rounded-full"
                    style={{
                      background: `${C.violet}22`,
                      border: `1px solid ${C.violet}55`,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: C.violet,
                    }}
                  >
                    ★ Featured Project
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: "clamp(18px,3vw,24px)" }}>
                    <GradientText>{p.name}</GradientText>
                  </h3>
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg flex-shrink-0"
                    style={{
                      background: C.bg,
                      border: `1px solid ${C.border}`,
                      fontSize: 12,
                      fontWeight: 600,
                      color: C.cyan,
                    }}
                  >
                    <ExternalLink size={13} /> View
                  </a>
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
                        style={{ background: C.bg, border: `1px solid ${C.border}` }}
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
                        background: `${C.violet}15`,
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
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {PROJECTS.filter((p) => !p.featured).map((p) => (
              <div key={p.name} className="glow rounded-2xl overflow-hidden flex flex-col" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                <div className="h-32 relative" style={{ background: C.gradient, opacity: 0.85 }}>
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.15)" }}
                  >
                    <Code2 size={36} color="rgba(255,255,255,0.5)" />
                  </div>
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <div className="flex items-start justify-between">
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 17 }}>{p.name}</h3>
                    <a href={p.link} target="_blank" rel="noreferrer"><ExternalLink size={16} color={C.sub} /></a>
                  </div>
                  <p style={{ fontSize: 13.5, color: C.sub, lineHeight: 1.7 }}>{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {p.stack.map((s) => (
                      <span key={s} className="px-2.5 py-1 rounded-md" style={{ background: C.bg, border: `1px solid ${C.border}`, fontSize: 11.5, color: C.cyan }}>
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
      <section id="education" className="py-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <SectionLabel>Background</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(26px,4vw,36px)" }}>Education & Certifications</h2>

          <div className="grid md:grid-cols-2 gap-8 mt-10">
            <div className="flex flex-col gap-5">
              {EDUCATION.map((e) => (
                <div key={e.degree} className="glow rounded-2xl p-5 flex gap-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <GraduationCap size={20} color={C.violet} className="flex-shrink-0 mt-1" />
                  <div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 14.5 }}>{e.degree}</h3>
                    <p style={{ fontSize: 13, color: C.sub, marginTop: 3 }}>{e.school}</p>
                    <div className="flex justify-between mt-2">
                      <span style={{ fontSize: 12, color: C.sub }}>{e.period}</span>
                      <span style={{ fontSize: 12, color: C.cyan }}>{e.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              {CERTS.map((c) => (
                <div key={c.name} className="glow rounded-2xl p-5 flex gap-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
                  <Award size={20} color={C.cyan} className="flex-shrink-0 mt-1" />
                  <div>
                    <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 14.5 }}>{c.name}</h3>
                    <p style={{ fontSize: 13, color: C.violet, marginTop: 3 }}>{c.issuer}</p>
                    <p style={{ fontSize: 13, color: C.sub, marginTop: 6, lineHeight: 1.6 }}>{c.detail}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-2xl p-5" style={{ background: C.gradient }}>
                <p style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 14.5, color: "#050810" }}>Outside of code</p>
                <p style={{ fontSize: 13, color: "#050810CC", marginTop: 4 }}>Cricket & problem solving</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24" style={{ background: C.bgAlt }}>
        <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
          <SectionLabel>Get in touch</SectionLabel>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(28px,5vw,42px)" }}>
            Let's build something <GradientText>great</GradientText>
          </h2>
          <p style={{ color: C.sub, fontSize: 15, marginTop: 14 }}>
            Open to full-stack roles, internships, and interesting collaborations.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            <a href={`mailto:${PROFILE.email}`} className="glow flex items-center gap-3 rounded-xl p-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <Mail size={18} color={C.violet} />
              <span style={{ fontSize: 13.5, wordBreak: "break-all" }}>{PROFILE.email}</span>
            </a>
            <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="glow flex items-center gap-3 rounded-xl p-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <Phone size={18} color={C.cyan} />
              <span style={{ fontSize: 13.5 }}>{PROFILE.phone}</span>
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="glow flex items-center gap-3 rounded-xl p-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <Github size={18} color={C.text} />
              <span style={{ fontSize: 13.5 }}>Nileshsanpada</span>
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="glow flex items-center gap-3 rounded-xl p-4" style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <Linkedin size={18} color={C.text} />
              <span style={{ fontSize: 13.5 }}>nilesh-sanpada</span>
            </a>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-5 md:px-8 mt-20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: `1px solid ${C.border}` }}>
          <span style={{ fontSize: 12.5, color: C.sub }}>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={16} color={C.sub} /></a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} color={C.sub} /></a>
            <a href={`mailto:${PROFILE.email}`}><Mail size={16} color={C.sub} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
