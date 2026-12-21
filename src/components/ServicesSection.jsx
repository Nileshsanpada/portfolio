import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function ServicesSection({ onNavigate }) {
  return (
    <section
      id="services"
      className="py-16 md:py-20"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="What I Deliver"
            id="services-heading"
            title="Engineering Services"
            subtitle="AI application development, RAG assistants, agent workflow orchestration, LLM evaluation, and full-stack backend systems."
          />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-4 mt-10 items-stretch">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <Reveal key={srv.title} delay={idx * 50} className="h-full">
                <article
                  onMouseMove={handleSpotlightMove}
                  className="pro-card rounded-2xl p-6 md:p-7 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{
                          background: "var(--surface-chip)",
                          border: "1px solid var(--border)",
                        }}
                        aria-hidden="true"
                      >
                        <Icon size={20} style={{ color: "var(--accent-strong)" }} />
                      </div>
                      <span
                        className="font-mono-tech text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {srv.index}
                      </span>
                    </div>

                    <h3
                      className="font-display font-semibold text-[19px] tracking-[-0.02em]"
                      style={{ color: "var(--text)" }}
                    >
                      {srv.title}
                    </h3>
                    <p
                      className="mt-2.5 text-[14px] leading-[1.7]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {srv.desc}
                    </p>

                    <ul className="mt-5 flex flex-col gap-2">
                      {srv.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-[13px]"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <Check
                            size={14}
                            style={{ color: "var(--accent-2)" }}
                            className="flex-shrink-0"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="mt-7 pt-4"
                    style={{ borderTop: "1px solid var(--border)" }}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate("contact")}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold hover:opacity-75 transition-opacity"
                      style={{ color: "var(--text)" }}
                    >
                      Discuss a project
                      <ArrowUpRight size={15} style={{ color: "var(--accent-strong)" }} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
