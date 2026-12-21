import React from "react";
import { Calendar, MapPin, Briefcase, Lock, ExternalLink } from "lucide-react";
import ContributionCard from "./ContributionCard.jsx";

export default function MercorExperienceCard({ data, C, isDark, fontDisplay }) {
  const accentVioletText = isDark ? "#A499FF" : C.violet;

  return (
    <article
      className="rounded-2xl overflow-hidden transition-shadow duration-300"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        boxShadow: C.cardShadow,
      }}
      aria-labelledby="mercor-role-heading"
    >
      {/* Subtle top accent bar */}
      <div
        className="h-1 w-full"
        style={{ background: C.gradient }}
        aria-hidden="true"
      />

      <div className="p-6 md:p-8 lg:p-9">
        {/* Card Header: Logo/Monogram + Role + Metadata */}
        <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          <div className="flex items-start gap-4">
            {/* Official logo when provided, clean typographic monogram otherwise */}
            <div
              className="w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
              style={{
                background: isDark ? "#0D1320" : "#F1F5F9",
                border: `1px solid ${isDark ? C.violet + "4D" : C.violet + "33"}`,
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
                <span
                  style={{
                    fontFamily: fontDisplay,
                    fontWeight: 700,
                    fontSize: 22,
                    letterSpacing: -0.5,
                    background: C.gradient,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {data.company.charAt(0)}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                {data.companyUrl ? (
                  <a
                    href={data.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:opacity-85 transition-opacity"
                    style={{
                      fontFamily: fontDisplay,
                      fontWeight: 600,
                      fontSize: 15,
                      color: C.cyan,
                    }}
                  >
                    <span>{data.company}</span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    style={{
                      fontFamily: fontDisplay,
                      fontWeight: 600,
                      fontSize: 15,
                      color: C.cyan,
                    }}
                  >
                    {data.company}
                  </span>
                )}

                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    background: isDark ? `${C.violet}1F` : `${C.violet}12`,
                    border: `1px solid ${isDark ? C.violet + "44" : C.violet + "33"}`,
                    color: accentVioletText,
                  }}
                >
                  <Briefcase size={11} aria-hidden="true" />
                  {data.employmentType}
                </span>
              </div>

              <h3
                id="mercor-role-heading"
                style={{
                  fontFamily: fontDisplay,
                  fontWeight: 700,
                  fontSize: "clamp(19px, 2.6vw, 24px)",
                  lineHeight: 1.25,
                  color: C.text,
                  marginTop: 6,
                }}
              >
                {data.role}
              </h3>
            </div>
          </div>

          {/* Right Metadata Pills */}
          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end flex-shrink-0">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: C.chipBg,
                border: `1px solid ${C.border}`,
                color: C.text,
              }}
            >
              <Calendar size={13} color={C.cyan} aria-hidden="true" />
              {data.duration}
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
              style={{
                background: C.chipBg,
                border: `1px solid ${C.border}`,
                color: C.text,
              }}
            >
              <MapPin size={13} color={accentVioletText} aria-hidden="true" />
              {data.location}
            </span>
          </div>
        </header>

        {/* Professional Summary */}
        <p
          className="mt-6"
          style={{
            fontSize: 15,
            lineHeight: 1.75,
            color: C.sub,
            maxWidth: "74ch",
          }}
        >
          {data.summary}
        </p>

        {/* Core Contribution Areas */}
        <div className="mt-8">
          <h4
            className="mb-4"
            style={{
              fontFamily: fontDisplay,
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: 1.4,
              textTransform: "uppercase",
              color: accentVioletText,
            }}
          >
            Core Contribution Areas
          </h4>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.contributions.map((item) => (
              <ContributionCard
                key={item.id}
                item={item}
                C={C}
                isDark={isDark}
                fontDisplay={fontDisplay}
              />
            ))}
          </div>
        </div>

        {/* Technical Skill Tags */}
        <div className="mt-8">
          <h4
            className="mb-3"
            style={{
              fontFamily: fontDisplay,
              fontWeight: 600,
              fontSize: 12.5,
              letterSpacing: 1.2,
              textTransform: "uppercase",
              color: C.sub,
            }}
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
                className="skill-tag px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  background: isDark ? `${C.violet}12` : `${C.violet}0D`,
                  border: `1px solid ${isDark ? C.violet + "33" : C.violet + "28"}`,
                  color: isDark ? "#D7DDF0" : "#1E293B",
                }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        {/* Subtle Confidentiality Note */}
        <footer
          className="mt-8 pt-4 flex items-start gap-2.5"
          style={{
            borderTop: `1px solid ${C.border}`,
            fontSize: 12.5,
            lineHeight: 1.6,
            color: C.sub,
          }}
        >
          <Lock
            size={14}
            color={C.sub}
            className="flex-shrink-0 mt-[3px]"
            aria-hidden="true"
          />
          <p>{data.confidentialityNote}</p>
        </footer>
      </div>
    </article>
  );
}
