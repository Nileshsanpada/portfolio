import React from "react";
import { ALL_CERTIFICATIONS } from "../data/portfolio.js";
import CertificationCard from "./CertificationCard.jsx";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="py-16 md:py-20"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
      aria-labelledby="certifications-heading"
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Credentials"
            id="certifications-heading"
            title="Professional Certifications"
            subtitle="Completed courses and certifications in AI agents, LLM mechanics, and full-stack software engineering. Verification links are added only when official public URLs are available."
          />
        </Reveal>

        <div className="grid md:grid-cols-3 gap-4 mt-10 items-stretch">
          {ALL_CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 55} className="h-full">
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
