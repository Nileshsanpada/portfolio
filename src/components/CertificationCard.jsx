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
      className="pro-card rounded-2xl p-6 flex flex-col h-full"
    >
      <div className="flex items-start justify-between gap-3 mb-4">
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

      <h3
        className="font-display font-semibold text-[17px] tracking-[-0.015em]"
        style={{ color: "var(--text)", lineHeight: 1.3 }}
      >
        {cert.title}
      </h3>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        {cert.issuer && (
          <span
            className="text-[13px] font-semibold"
            style={{ color: accentColor }}
          >
            {cert.issuer}
          </span>
        )}
        {cert.credentialType && (
          <span
            className="font-mono-tech text-[10.5px] px-2 py-0.5 rounded-md"
            style={{
              background: "var(--surface-chip)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
            }}
          >
            {cert.credentialType}
          </span>
        )}
      </div>

      {cert.topics && (
        <p
          className="mt-3 text-[13px] leading-[1.65] flex-1"
          style={{ color: "var(--text-secondary)" }}
        >
          {cert.topics}
        </p>
      )}

      {cert.category && (
        <div
          className="mt-5 pt-3.5"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <span
            className="font-mono-tech text-[11px]"
            style={{ color: "var(--text-muted)" }}
          >
            {cert.category}
          </span>
        </div>
      )}
    </article>
  );
}
