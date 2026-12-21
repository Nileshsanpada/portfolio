import React from "react";
import { SKILLS } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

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
            title="Technical Expertise"
            subtitle="Technologies and engineering capabilities across artificial intelligence, backend architecture, and modern software development."
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4 mt-10 items-stretch">
          {SKILLS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <Reveal key={group.group} delay={idx * 30} className="h-full">
                <div
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 h-full flex flex-col"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            idx % 2 === 0
                              ? "var(--accent-soft)"
                              : "var(--accent-2-soft)",
                          border: "1px solid var(--border)",
                        }}
                        aria-hidden="true"
                      >
                        <Icon
                          size={17}
                          style={{
                            color:
                              idx % 2 === 0
                                ? "var(--accent-strong)"
                                : "var(--accent-2)",
                          }}
                        />
                      </div>
                      <h3
                        className="font-display font-semibold text-[16px] tracking-[-0.01em]"
                        style={{ color: "var(--text)" }}
                      >
                        {group.group}
                      </h3>
                    </div>

                    <span
                      className="font-mono-tech text-[11px] flex-shrink-0"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {group.index}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-auto pt-1">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="skill-tag font-mono-tech text-[11.5px] px-2.5 py-1 rounded-lg font-medium"
                        style={{
                          background: "var(--surface-chip)",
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
