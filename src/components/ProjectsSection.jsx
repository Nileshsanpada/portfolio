import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Github, Terminal } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import ArchitectureDiagram from "./ArchitectureDiagram.jsx";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featured = filtered.filter((p) => p.featured);
  const secondary = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-16 md:py-20"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeader
              index="02"
              eyebrow="Selected Work"
              id="projects-heading"
              title="Featured Engineering Projects"
              subtitle="AI/GenAI applications followed by backend systems and full-stack engineering platforms."
            />

            <div
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl self-start lg:self-auto"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
              }}
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(cat)}
                    className="px-3.5 py-1.5 rounded-xl text-[12.5px] font-medium transition-all"
                    style={{
                      background: isActive ? "var(--btn-bg)" : "transparent",
                      color: isActive ? "var(--btn-text)" : "var(--text-secondary)",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Featured Case-Study Cards */}
        {featured.length > 0 && (
          <div className="mt-10 flex flex-col gap-5">
            {featured.map((project, idx) => {
              const hasLinks = Boolean(project.link || project.githubLink);
              return (
                <Reveal key={project.name} delay={idx * 50}>
                  <article
                    onMouseMove={handleSpotlightMove}
                    className="pro-card rounded-3xl p-6 md:p-8"
                  >
                    <div className="grid lg:grid-cols-12 gap-7 items-center">
                      {/* Left Content */}
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5 mb-3">
                          <span
                            className="font-mono-tech text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-md font-medium"
                            style={{
                              background: "var(--accent-soft)",
                              color: "var(--accent-strong)",
                              border: "1px solid var(--border)",
                            }}
                          >
                            {project.label}
                          </span>
                          <span
                            className="font-mono-tech text-[11px]"
                            style={{ color: "var(--text-muted)" }}
                          >
                            {project.subtitle}
                          </span>
                        </div>

                        <h3
                          className="font-display font-bold tracking-[-0.025em]"
                          style={{
                            fontSize: "clamp(21px, 2.7vw, 27px)",
                            color: "var(--text)",
                          }}
                        >
                          {project.name}
                        </h3>

                        <p
                          className="mt-3 text-[14.5px] leading-[1.7]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {project.desc}
                        </p>

                        {(project.problem || project.implementation) && (
                          <div className="grid sm:grid-cols-2 gap-3.5 mt-5">
                            {project.problem && (
                              <div
                                className="rounded-xl p-3.5"
                                style={{
                                  background: "var(--bg-alt)",
                                  border: "1px solid var(--border)",
                                }}
                              >
                                <p
                                  className="font-mono-tech text-[10px] uppercase tracking-[0.12em] mb-1"
                                  style={{ color: "var(--accent-strong)" }}
                                >
                                  Engineering Problem
                                </p>
                                <p
                                  className="text-[12.5px] leading-[1.6]"
                                  style={{ color: "var(--text-secondary)" }}
                                >
                                  {project.problem}
                                </p>
                              </div>
                            )}
                            {project.implementation && (
                              <div
                                className="rounded-xl p-3.5"
                                style={{
                                  background: "var(--bg-alt)",
                                  border: "1px solid var(--border)",
                                }}
                              >
                                <p
                                  className="font-mono-tech text-[10px] uppercase tracking-[0.12em] mb-1"
                                  style={{ color: "var(--accent-2)" }}
                                >
                                  Technical Implementation
                                </p>
                                <p
                                  className="text-[12.5px] leading-[1.6]"
                                  style={{ color: "var(--text-secondary)" }}
                                >
                                  {project.implementation}
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {project.highlights && (
                          <ul className="grid sm:grid-cols-2 gap-2.5 mt-5">
                            {project.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-start gap-2 text-[13px] leading-[1.5]"
                                style={{ color: "var(--text)" }}
                              >
                                <CheckCircle2
                                  size={14}
                                  style={{ color: "var(--accent-2)" }}
                                  className="flex-shrink-0 mt-[3px]"
                                  aria-hidden="true"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex flex-wrap gap-2 mt-5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-tech text-[11.5px] px-2.5 py-1 rounded-md"
                              style={{
                                background: "var(--surface-chip)",
                                border: "1px solid var(--border)",
                                color: "var(--text-secondary)",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {hasLinks && (
                          <div className="flex flex-wrap items-center gap-3 mt-6">
                            {project.link && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary-pro inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold"
                              >
                                Live Demo
                                <ArrowUpRight size={14} aria-hidden="true" />
                              </a>
                            )}
                            {project.githubLink && (
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-secondary-pro inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium"
                              >
                                <Github size={14} aria-hidden="true" />
                                Source Code
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right Architectural Summary Window */}
                      <div className="lg:col-span-5">
                        <div
                          className="rounded-2xl overflow-hidden"
                          style={{
                            background: "var(--bg-alt)",
                            border: "1px solid var(--border-strong)",
                          }}
                        >
                          <div
                            className="flex items-center justify-between px-4 py-2.5"
                            style={{
                              borderBottom: "1px solid var(--border)",
                              background: "var(--surface-chip)",
                            }}
                          >
                            <div className="flex items-center gap-1.5" aria-hidden="true">
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                              <span className="w-2.5 h-2.5 rounded-full bg-zinc-500/40" />
                            </div>
                            <span
                              className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px]"
                              style={{ color: "var(--text-muted)" }}
                            >
                              <Terminal size={11} aria-hidden="true" />
                              architecture.flow
                            </span>
                          </div>
                          <ArchitectureDiagram steps={project.diagram} />
                          <div className="p-4 sm:p-5 flex flex-col gap-3 font-mono-tech text-[11.5px] sm:text-[12px]">
                            {project.previewLines.map((line, lineIdx) => {
                              const [key, ...rest] = line.split("  ");
                              const value = rest.join(" ").trim();
                              const isLast =
                                lineIdx === project.previewLines.length - 1;
                              return (
                                <div
                                  key={line}
                                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                                  style={
                                    isLast
                                      ? undefined
                                      : {
                                          paddingBottom: 10,
                                          borderBottom: "1px dashed var(--border)",
                                        }
                                  }
                                >
                                  <span
                                    className="text-[10.5px] uppercase tracking-[0.1em] w-16 flex-shrink-0"
                                    style={{ color: "var(--accent-strong)" }}
                                  >
                                    {key}
                                  </span>
                                  <span style={{ color: "var(--text-secondary)" }}>
                                    {value}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Secondary Projects Grid */}
        {secondary.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5 items-stretch">
            {secondary.map((project, idx) => (
              <Reveal key={project.name} delay={idx * 45} className="h-full">
                <article
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 h-full flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <span
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] px-2.5 py-0.5 rounded-md font-medium"
                      style={{
                        background: "var(--surface-chip)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {project.label}
                    </span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="p-1.5 rounded-lg hover:opacity-75 transition-opacity"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <Github size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} live demo`}
                          className="p-1.5 rounded-lg hover:opacity-75 transition-opacity"
                          style={{ color: "var(--accent-2)" }}
                        >
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3
                    className="font-display font-semibold text-[18px] tracking-[-0.015em]"
                    style={{ color: "var(--text)" }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="font-mono-tech text-[11px] mt-0.5"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="mt-3 text-[13.5px] leading-[1.68] flex-1"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.desc}
                  </p>

                  <div
                    className="flex flex-wrap gap-1.5 mt-5 pt-4"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[11px] px-2 py-0.5 rounded"
                        style={{
                          background: "var(--surface-chip)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
