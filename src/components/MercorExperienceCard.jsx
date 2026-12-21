import React from "react";
import { Briefcase, Calendar, ExternalLink, Lock, MapPin } from "lucide-react";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import ContributionCard from "./ContributionCard.jsx";

export default function MercorExperienceCard({ data }) {
  return (
    <article
      onMouseMove={handleSpotlightMove}
      className="pro-card rounded-3xl"
      style={{ borderColor: "var(--border-strong)" }}
      aria-labelledby="mercor-role-heading"
    >
      {/* Subtle hairline top accent */}
      <div
        className="h-[2px] w-full"
        style={{ background: "var(--accent-gradient)" }}
        aria-hidden="true"
      />

      <div className="p-6 md:p-8 lg:p-10">
        {/* Header */}
        <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border-strong)",
              }}
              aria-hidden={!data.logoSrc}
            >
              {data.logoSrc ? (
                <img
                  src={data.logoSrc}
                  alt={`${data.company} logo`}
                  className="w-8 h-8 object-contain"
                />
              ) : (
                <span className="gradient-text font-display font-bold text-[24px] tracking-[-0.04em]">
                  {data.company.charAt(0)}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {data.companyUrl ? (
                  <a
                    href={data.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-display font-semibold text-[15px] hover:opacity-80 transition-opacity"
                    style={{ color: "var(--accent-2)" }}
                  >
                    <span>{data.company}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="font-display font-semibold text-[15px]"
                    style={{ color: "var(--accent-2)" }}
                  >
                    {data.company}
                  </span>
                )}

                <span
                  className="inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                  style={{
                    background: "var(--accent-soft)",
                    border: "1px solid var(--border)",
                    color: "var(--accent-strong)",
                  }}
                >
                  <Briefcase size={10.5} aria-hidden="true" />
                  {data.employmentType}
                </span>

                <span
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-2.5 py-0.5 rounded-full"
                  style={{
                    background: "rgba(34, 197, 94, 0.12)",
                    color: "#22C55E",
                    border: "1px solid rgba(34, 197, 94, 0.25)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
                  Active
                </span>
              </div>

              <h3
                id="mercor-role-heading"
                className="font-display font-bold tracking-[-0.025em] mt-2"
                style={{
                  fontSize: "clamp(20px, 2.7vw, 26px)",
                  lineHeight: 1.2,
                  color: "var(--text)",
                }}
              >
                {data.role}
              </h3>
            </div>
          </div>

          {/* Right Meta Chips */}
          <div className="flex flex-wrap items-center gap-2 lg:justify-end flex-shrink-0">
            <span
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] px-3 py-1.5 rounded-lg"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <Calendar size={12.5} style={{ color: "var(--accent-2)" }} aria-hidden="true" />
              {data.duration}
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px] px-3 py-1.5 rounded-lg"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <MapPin size={12.5} style={{ color: "var(--accent-strong)" }} aria-hidden="true" />
              {data.location}
            </span>
          </div>
        </header>

        {/* Summary */}
        <p
          className="mt-6 text-[15px] leading-[1.78]"
          style={{ color: "var(--text-secondary)", maxWidth: "74ch" }}
        >
          {data.summary}
        </p>

        {/* Contribution Grid */}
        <div className="mt-8">
          <h4
            className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] font-medium mb-4"
            style={{ color: "var(--text-muted)" }}
          >
            Core Contribution Areas
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {data.contributions.map((item) => (
              <ContributionCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Skill Tags */}
        <div className="mt-8">
          <h4
            className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] font-medium mb-3"
            style={{ color: "var(--text-muted)" }}
          >
            Relevant Skills &amp; Technologies
          </h4>
          <ul
            className="flex flex-wrap gap-2"
            aria-label="Skills applied in AI training and evaluation"
          >
            {data.skills.map((skill) => (
              <li
                key={skill}
                className="skill-tag font-mono-tech text-[11.5px] font-medium px-3 py-1 rounded-lg"
                style={{
                  background: "var(--surface-chip)",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Subtle Confidentiality Note */}
        <footer
          className="mt-8 pt-4 flex items-start gap-2.5 text-[12.5px] leading-[1.6]"
          style={{
            borderTop: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <Lock size={13.5} className="flex-shrink-0 mt-[3px]" aria-hidden="true" />
          <p>{data.confidentialityNote}</p>
        </footer>
      </div>
    </article>
  );
}
