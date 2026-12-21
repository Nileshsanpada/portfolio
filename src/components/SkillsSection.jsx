import React from "react";
import { SKILLS } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 md:py-24"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="skills-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Capabilities"
            id="skills-heading"
            title="Technical Stack & Focus"
            subtitle="Structured across AI/GenAI evaluation workflows, backend systems, full-stack web development, and computer science fundamentals."
          />
        </Reveal>

        {/* Bento Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {SKILLS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <Reveal
                key={group.group}
                delay={idx * 45}
                className={group.featured ? "sm:col-span-2 lg:col-span-3" : ""}
              >
                <div
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 h-full"
                  style={
                    group.featured
                      ? {
                          borderColor: "var(--border-strong)",
                          background: "var(--surface)",
                        }
                      : undefined
                  }
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: group.featured
                            ? "var(--accent-soft)"
                            : "var(--surface-chip)",
                          border: "1px solid var(--border)",
                        }}
                        aria-hidden="true"
                      >
                        <Icon
                          size={18}
                          style={{
                            color: group.featured
                              ? "var(--accent-strong)"
                              : "var(--accent-2)",
                          }}
                        />
                      </div>
                      <div>
                        <h3
                          className="font-display font-semibold text-[16px] tracking-[-0.01em]"
                          style={{ color: "var(--text)" }}
                        >
                          {group.group}
                        </h3>
                        {group.subtitle && (
                          <p
                            className="text-xs mt-0.5"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {group.subtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className="font-mono-tech text-[11px] flex-shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {group.index}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="skill-tag font-mono-tech text-[12px] px-3 py-1.5 rounded-lg font-medium"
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
