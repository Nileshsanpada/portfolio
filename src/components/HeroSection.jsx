import React from "react";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import profilePic from "../assets/profile.png";
import { HERO_METRICS, PROFILE } from "../data/portfolio.js";

export default function HeroSection({ onNavigate }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16"
    >
      {/* Subtle architectural grid background */}
      <div
        className="hero-grid-bg absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Restrained top ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(129, 140, 248, 0.14) 0%, rgba(34, 211, 238, 0.05) 45%, transparent 72%)",
          filter: "blur(36px)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            {/* Availability Status Pill */}
            <div
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium mb-7"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border-strong)",
                color: "var(--text-secondary)",
              }}
            >
              <span
                className="status-dot w-2 h-2 rounded-full flex-shrink-0"
                style={{ background: "#22C55E" }}
                aria-hidden="true"
              />
              <span>{PROFILE.availability}</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-[-0.04em] leading-[1.04]"
              style={{
                fontSize: "clamp(42px, 6.4vw, 72px)",
                color: "var(--text)",
              }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="font-display font-semibold tracking-[-0.02em] mt-4"
              style={{ fontSize: "clamp(20px, 2.8vw, 28px)" }}
            >
              <span className="gradient-text">{PROFILE.role}</span>
            </p>

            <p
              className="font-mono-tech text-xs md:text-[13px] mt-2 tracking-[0.02em]"
              style={{ color: "var(--text-muted)" }}
            >
              {PROFILE.subRole}
            </p>

            <p
              className="mt-6 text-[15.5px] md:text-[16.5px] leading-[1.75] max-w-[58ch]"
              style={{ color: "var(--text-secondary)" }}
            >
              {PROFILE.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mt-9">
              <a
                href={PROFILE.resumeUrl}
                download="Nilesh_Sanpada_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-primary-pro inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold"
              >
                <Download size={16} aria-hidden="true" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="btn-secondary-pro inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-semibold"
              >
                Explore Projects
                <ArrowRight size={15} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate("experience")}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13.5px] font-medium hover:opacity-75 transition-opacity"
                style={{ color: "var(--text-secondary)" }}
              >
                View Experience
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex flex-wrap items-center gap-3 mt-8 pt-7" style={{ borderTop: "1px solid var(--border)" }}>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                <Github size={14} aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors hover:opacity-80 max-w-full break-all"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                <Mail size={14} className="flex-shrink-0" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                <MapPin size={13} aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Right Editorial Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[360px]">
              <div
                className="rounded-3xl p-3"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-strong)",
                  boxShadow: "var(--shadow-elevated)",
                }}
              >
                {/* Portrait Frame */}
                <div
                  className="relative rounded-2xl overflow-hidden aspect-[4/4.3]"
                  style={{ background: "var(--surface-chip)" }}
                >
                  <img
                    src={profilePic}
                    alt="Nilesh Sanpada"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Subtle bottom vignette for grounded look */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(9, 9, 11, 0.72), transparent)",
                    }}
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full text-white" style={{ background: "rgba(9, 9, 11, 0.65)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.16)" }}>
                      Bengaluru, IN
                    </span>
                    <span className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full text-white" style={{ background: "rgba(9, 9, 11, 0.65)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.16)" }}>
                      B.Tech &apos;25
                    </span>
                  </div>
                </div>

                {/* Grounded Info Strip */}
                <div className="mt-3 flex flex-col gap-2 px-1 pb-1">
                  <div
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs"
                    style={{
                      background: "var(--surface-elevated)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2 font-medium" style={{ color: "var(--text)" }}>
                      <Briefcase size={13} style={{ color: "var(--accent-strong)" }} aria-hidden="true" />
                      Mercor
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: "var(--text-secondary)" }}>
                      Contract · 2026–Present
                    </span>
                  </div>
                  <div
                    className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs"
                    style={{
                      background: "var(--surface-elevated)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span className="inline-flex items-center gap-2 font-medium" style={{ color: "var(--text)" }}>
                      <GraduationCap size={13} style={{ color: "var(--accent-2)" }} aria-hidden="true" />
                      Medi-Caps Univ.
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: "var(--text-secondary)" }}>
                      CSE · 8.0 CGPA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Editorial Metrics Bar */}
        <div
          className="mt-12 md:mt-14 grid grid-cols-2 md:grid-cols-4 rounded-2xl overflow-hidden"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          {HERO_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`px-6 py-5 md:py-6 ${idx < 2 ? "border-b md:border-b-0" : ""} ${
                idx % 2 === 0 ? "border-r" : ""
              } ${idx < 3 ? "md:border-r" : "md:border-r-0"}`}
              style={{ borderColor: "var(--border)" }}
            >
              <p
                className="font-display font-bold tracking-[-0.03em] text-[24px] md:text-[28px]"
                style={{ color: "var(--text)" }}
              >
                {item.value}
              </p>
              <p
                className="font-mono-tech text-[11.5px] mt-1 tracking-[0.02em]"
                style={{ color: "var(--text-muted)" }}
              >
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
