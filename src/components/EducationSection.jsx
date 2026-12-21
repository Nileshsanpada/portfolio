import React from "react";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="py-16 md:py-20"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="education-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Academic Background"
            id="education-heading"
            title="Education"
          />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4 mt-10 items-stretch">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 55} className="h-full">
              <article
                onMouseMove={handleSpotlightMove}
                className="pro-card rounded-2xl p-6 flex flex-col h-full"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        idx === 0 ? "var(--accent-soft)" : "var(--surface-chip)",
                      border: "1px solid var(--border)",
                    }}
                    aria-hidden="true"
                  >
                    <GraduationCap
                      size={18}
                      style={{
                        color:
                          idx === 0
                            ? "var(--accent-strong)"
                            : "var(--text-secondary)",
                      }}
                    />
                  </div>
                  <span
                    className="font-mono-tech text-[11.5px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {edu.period}
                  </span>
                </div>

                <h3
                  className="font-display font-semibold text-[16px] tracking-[-0.01em] leading-[1.35]"
                  style={{ color: "var(--text)" }}
                >
                  {edu.degree}
                </h3>
                <p
                  className="text-[13.5px] mt-1.5 leading-[1.55] flex-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {edu.school}
                </p>

                <div className="mt-4 pt-3.5" style={{ borderTop: "1px solid var(--border)" }}>
                  <span
                    className="inline-block font-mono-tech text-[11.5px] font-medium px-2.5 py-0.5 rounded-md"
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
      </div>
    </section>
  );
}
