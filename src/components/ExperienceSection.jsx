import React from "react";
import { Briefcase, Award, Calendar, MapPin } from "lucide-react";
import {
  MERCOR_EXPERIENCE,
  ADDITIONAL_EXPERIENCE,
  AI_CERTIFICATIONS,
} from "../data/experience.js";
import MercorExperienceCard from "./MercorExperienceCard.jsx";
import CertificationCard from "./CertificationCard.jsx";
import Reveal from "./Reveal.jsx";

export default function ExperienceSection({ C, isDark, fontDisplay, SectionLabel }) {
  const accentVioletText = isDark ? "#A499FF" : C.violet;

  return (
    <section
      id="experience"
      className="py-20"
      style={{ background: C.bgAlt }}
      aria-labelledby="professional-experience-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionLabel>Career &amp; Contributions</SectionLabel>
          <h2
            id="professional-experience-heading"
            style={{
              fontFamily: fontDisplay,
              fontWeight: 700,
              fontSize: "clamp(26px,4vw,36px)",
              color: C.text,
            }}
          >
            Professional Experience
          </h2>
          <p
            style={{
              color: C.sub,
              fontSize: 15,
              marginTop: 10,
              maxWidth: 660,
              lineHeight: 1.7,
            }}
          >
            Applying software engineering fundamentals and technical reasoning to
            large language model evaluation, AI training workflows, and full-stack
            development.
          </p>
        </Reveal>

        {/* Featured Mercor Contract Role */}
        <Reveal delay={80} className="mt-10">
          <MercorExperienceCard
            data={MERCOR_EXPERIENCE}
            C={C}
            isDark={isDark}
            fontDisplay={fontDisplay}
          />
        </Reveal>

        {/* Additional Experience (Preserved from original portfolio) */}
        {ADDITIONAL_EXPERIENCE.length > 0 && (
          <div className="mt-8 flex flex-col gap-6">
            {ADDITIONAL_EXPERIENCE.map((job, idx) => (
              <Reveal key={`${job.org}-${job.role}`} delay={120 + idx * 60}>
                <article
                  className="glow rounded-2xl p-6 md:p-8"
                  style={{
                    background: C.card,
                    border: `1px solid ${C.border}`,
                    boxShadow: C.cardShadow,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: isDark ? `${C.cyan}16` : `${C.cyan}12`,
                        border: `1px solid ${C.cyan}33`,
                      }}
                      aria-hidden="true"
                    >
                      <Briefcase size={19} color={C.cyan} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              style={{
                                fontFamily: fontDisplay,
                                color: C.cyan,
                                fontSize: 14,
                                fontWeight: 600,
                              }}
                            >
                              {job.org}
                            </span>
                            {job.employmentType && (
                              <span
                                className="px-2 py-0.5 rounded-full text-xs font-medium"
                                style={{
                                  background: C.chipBg,
                                  border: `1px solid ${C.border}`,
                                  color: C.sub,
                                }}
                              >
                                {job.employmentType}
                              </span>
                            )}
                          </div>
                          <h3
                            style={{
                              fontFamily: fontDisplay,
                              fontWeight: 700,
                              fontSize: 18,
                              color: C.text,
                              marginTop: 4,
                            }}
                          >
                            {job.role}
                          </h3>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: C.sub }}>
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={13} color={C.cyan} aria-hidden="true" />
                            {job.period}
                          </span>
                          {job.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={13} color={accentVioletText} aria-hidden="true" />
                              {job.location}
                            </span>
                          )}
                        </div>
                      </div>
                      <ul className="mt-4 flex flex-col gap-2">
                        {job.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-2.5"
                            style={{ fontSize: 14, color: C.sub, lineHeight: 1.7 }}
                          >
                            <span style={{ color: accentVioletText }} aria-hidden="true">
                              —
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Certifications Subsection */}
        <Reveal delay={140} className="mt-14">
          <div className="flex items-center gap-2.5 mb-5">
            <Award size={20} color={C.cyan} aria-hidden="true" />
            <h3
              style={{
                fontFamily: fontDisplay,
                fontWeight: 700,
                fontSize: "clamp(20px, 2.5vw, 24px)",
                color: C.text,
              }}
            >
              Certifications
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {AI_CERTIFICATIONS.map((cert) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                C={C}
                isDark={isDark}
                fontDisplay={fontDisplay}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
