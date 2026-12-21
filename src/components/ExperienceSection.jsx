import React from "react";
import { Award, Briefcase, Calendar, MapPin } from "lucide-react";
import {
  ADDITIONAL_EXPERIENCE,
  AI_CERTIFICATIONS,
  MERCOR_EXPERIENCE,
} from "../data/experience.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import MercorExperienceCard from "./MercorExperienceCard.jsx";
import CertificationCard from "./CertificationCard.jsx";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 md:py-24"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="professional-experience-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="Career & Contributions"
            id="professional-experience-heading"
            title="Professional Experience"
            subtitle="Applying software engineering fundamentals and technical reasoning to large language model evaluation, AI training workflows, and full-stack development."
          />
        </Reveal>

        {/* Timeline Wrapper */}
        <div className="mt-12 flex flex-col gap-6">
          <Reveal delay={60}>
            <MercorExperienceCard data={MERCOR_EXPERIENCE} />
          </Reveal>

          {ADDITIONAL_EXPERIENCE.map((job, idx) => (
            <Reveal key={`${job.org}-${job.role}`} delay={120 + idx * 60}>
              <article
                onMouseMove={handleSpotlightMove}
                className="pro-card rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--accent-2-soft)",
                      border: "1px solid var(--border)",
                    }}
                    aria-hidden="true"
                  >
                    <Briefcase size={18} style={{ color: "var(--accent-2)" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-display font-semibold text-[14px]"
                            style={{ color: "var(--accent-2)" }}
                          >
                            {job.org}
                          </span>
                          {job.employmentType && (
                            <span
                              className="font-mono-tech text-[11px] px-2 py-0.5 rounded-full"
                              style={{
                                background: "var(--surface-chip)",
                                border: "1px solid var(--border)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              {job.employmentType}
                            </span>
                          )}
                        </div>
                        <h3
                          className="font-display font-bold text-[19px] tracking-[-0.02em] mt-1"
                          style={{ color: "var(--text)" }}
                        >
                          {job.role}
                        </h3>
                      </div>

                      <div
                        className="flex flex-wrap items-center gap-3 font-mono-tech text-[11.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar size={12.5} style={{ color: "var(--accent-2)" }} aria-hidden="true" />
                          {job.period}
                        </span>
                        {job.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={12.5} style={{ color: "var(--accent-strong)" }} aria-hidden="true" />
                            {job.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                      {job.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-2.5 text-[13.5px] leading-[1.65]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <span style={{ color: "var(--accent-strong)" }} aria-hidden="true">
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

        {/* Certifications Subsection */}
        <Reveal delay={140} className="mt-14">
          <div className="flex items-center gap-2.5 mb-5">
            <Award size={18} style={{ color: "var(--accent-2)" }} aria-hidden="true" />
            <h3
              className="font-display font-semibold text-[20px] tracking-[-0.02em]"
              style={{ color: "var(--text)" }}
            >
              Certifications
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {AI_CERTIFICATIONS.map((cert) => (
              <CertificationCard key={cert.id} cert={cert} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
