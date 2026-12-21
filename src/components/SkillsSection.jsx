import React from "react";
import { SKILLS } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

function levelStyle(level) {
  if (level === "Foundational") {
    return {
      background: "rgba(34, 211, 238, 0.1)",
      color: "var(--accent-2)",
      border: "1px solid rgba(34, 211, 238, 0.24)",
    };
  }
  if (level === "Practical & Foundational") {
    return {
      background: "var(--accent-soft)",
      color: "var(--accent-strong)",
      border: "1px solid var(--border)",
    };
  }
  return {
    background: "rgba(34, 197, 94, 0.1)",
    color: "#4ADE80",
    border: "1px solid rgba(34, 197, 94, 0.22)",
  };
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 md:py-20"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Capabilities"
            id="skills-heading"
            title="Technical Stack & Depth"
            subtitle="Organized by domain with clear distinction between practical hands-on experience and foundational working knowledge."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 items-stretch">
          {SKILLS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <Reveal
                key={group.group}
                delay={idx * 35}
                className={`h-full ${group.featured ? "sm:col-span-2 lg:col-span-3" : ""}`}
              >
                <div
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-5 md:p-6 h-full flex flex-col"
                  style={
                    group.featured
                      ? { borderColor: "var(--border-strong)" }
                      : undefined
                  }
                >
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: group.featured
                            ? "var(--accent-soft)"
                            : "var(--surface-chip)",
                          border: "1px solid var(--border)",
                        }}
                        aria-hidden="true"
                      >
                        <Icon
                          size={17}
                          style={{
                            color: group.featured
                              ? "var(--accent-strong)"
                              : "var(--accent-2)",
                          }}
                        />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className="font-display font-semibold text-[15.5px] tracking-[-0.01em]"
                          style={{ color: "var(--text)" }}
                        >
                          {group.group}
                        </h3>
                        {group.subtitle && (
                          <p
                            className="text-[12px] mt-0.5 leading-[1.45]"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {group.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span
                        className="font-mono-tech text-[10.5px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {group.index}
                      </span>
                      {group.level && (
                        <span
                          className="font-mono-tech text-[9.5px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-full whitespace-nowrap"
                          style={levelStyle(group.level)}
                        >
                          {group.level}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="skill-tag font-mono-tech text-[11.5px] px-2.5 py-1 rounded-lg font-medium"
                        style={{
                          background: group.featured
                            ? "var(--accent-soft)"
                            : "var(--surface-chip)",
                          border: "1px solid var(--border)",
                          color: "var(--text)",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
