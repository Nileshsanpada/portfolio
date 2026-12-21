import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";

export default function CertificationCard({ cert }) {
  const Icon = cert.icon || Award;
  const isViolet = cert.accent === "violet";
  const accentColor = isViolet ? "var(--accent-strong)" : "var(--accent-2)";
  const accentSoft = isViolet ? "var(--accent-soft)" : "var(--accent-2-soft)";

  return (
    <article
      onMouseMove={handleSpotlightMove}
      className="pro-card rounded-2xl p-5 md:p-6 flex items-start gap-4 h-full"
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: accentSoft,
          border: "1px solid var(--border)",
        }}
        aria-hidden="true"
      >
        <Icon size={20} style={{ color: accentColor }} strokeWidth={1.9} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h4
            className="font-display font-semibold text-[16px] tracking-[-0.01em]"
            style={{ color: "var(--text)", lineHeight: 1.35 }}
          >
            {cert.title}
          </h4>

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold hover:opacity-75 transition-opacity flex-shrink-0"
              style={{ color: "var(--accent-2)" }}
              aria-label={`Verify ${cert.title} certificate`}
            >
              Verify <ExternalLink size={12.5} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          {cert.category && (
            <span
              className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded-md font-medium"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {cert.category}
            </span>
          )}
          {cert.issuer && (
            <span className="text-xs font-medium" style={{ color: "var(--accent-strong)" }}>
              {cert.issuer}
            </span>
          )}
          {cert.issuedDate && (
            <span className="font-mono-tech text-[11px]" style={{ color: "var(--text-muted)" }}>
              {cert.issuedDate}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
