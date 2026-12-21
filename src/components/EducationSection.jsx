import React from "react";
import { Award, GraduationCap, Terminal } from "lucide-react";
import { CERTS, EDUCATION } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-20 md:py-24"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="education-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Academic Background"
            id="education-heading"
            title="Education & Credentials"
          />
        </Reveal>

        <div className="grid md:grid-cols-12 gap-6 mt-12">
          {/* Left Timeline Column */}
          <div className="md:col-span-7 flex flex-col gap-4">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.degree} delay={idx * 60}>
                <article
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 flex items-start gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: idx === 0 ? "var(--accent-soft)" : "var(--surface-chip)",
                      border: "1px solid var(--border)",
                    }}
                    aria-hidden="true"
                  >
                    <GraduationCap
                      size={18}
                      style={{ color: idx === 0 ? "var(--accent-strong)" : "var(--text-secondary)" }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3
                        className="font-display font-semibold text-[16px] tracking-[-0.01em]"
                        style={{ color: "var(--text)" }}
                      >
                        {edu.degree}
                      </h3>
                      <span
                        className="font-mono-tech text-[11.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p
                      className="text-[13.5px] mt-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {edu.school}
                    </p>
                    <span
                      className="inline-block font-mono-tech text-[11.5px] font-medium mt-3 px-2.5 py-0.5 rounded-md"
                      style={{
                        background: "var(--surface-chip)",
                        border: "1px solid var(--border)",
                        color: "var(--accent-2)",
                      }}
                    >
                      {edu.score}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Right Column */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {CERTS.map((cert) => (
              <Reveal key={cert.name} delay={80}>
                <article
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 flex items-start gap-4"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--accent-2-soft)",
                      border: "1px solid var(--border)",
                    }}
                    aria-hidden="true"
                  >
                    <Award size={18} style={{ color: "var(--accent-2)" }} />
                  </div>
                  <div>
                    <h3
                      className="font-display font-semibold text-[16px] tracking-[-0.01em]"
                      style={{ color: "var(--text)" }}
                    >
                      {cert.name}
                    </h3>
                    <p
                      className="text-[13px] font-medium mt-0.5"
                      style={{ color: "var(--accent-strong)" }}
                    >
                      {cert.issuer}
                    </p>
                    <p
                      className="text-[13px] mt-2.5 leading-[1.65]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {cert.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={140}>
              <div
                className="rounded-2xl p-6"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-strong)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <Terminal size={16} style={{ color: "var(--accent-strong)" }} aria-hidden="true" />
                  <h3
                    className="font-display font-semibold text-[15px]"
                    style={{ color: "var(--text)" }}
                  >
                    Outside of Code
                  </h3>
                </div>
                <p
                  className="text-[13.5px] leading-[1.65]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cricket enthusiast &amp; competitive problem solving — always learning how reliable systems and modern AI models work under the hood.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
