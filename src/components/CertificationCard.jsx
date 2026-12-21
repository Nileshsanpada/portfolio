import React from "react";
import { Award, ExternalLink } from "lucide-react";

export default function CertificationCard({ cert, C, isDark, fontDisplay }) {
  const Icon = cert.icon || Award;
  const isViolet = cert.accent === "violet";
  const accentColor = isViolet ? (isDark ? "#9D90FA" : C.violet) : C.cyan;
  const accentSoftBg = isViolet ? `${C.violet}16` : `${C.cyan}16`;
  const accentBorder = isViolet ? `${C.violet}36` : `${C.cyan}36`;

  return (
    <article
      className="glow rounded-2xl p-5 md:p-6 flex items-start gap-4 h-full"
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        boxShadow: C.cardShadow,
      }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: accentSoftBg,
          border: `1px solid ${accentBorder}`,
        }}
        aria-hidden="true"
      >
        <Icon size={21} color={accentColor} strokeWidth={1.9} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4
            style={{
              fontFamily: fontDisplay,
              fontWeight: 600,
              fontSize: 16,
              color: C.text,
              lineHeight: 1.35,
            }}
          >
            {cert.title}
          </h4>

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold hover:opacity-80 transition-opacity flex-shrink-0"
              style={{ color: C.cyan }}
              aria-label={`Verify ${cert.title} certificate`}
            >
              Verify <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-2">
          {cert.category && (
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-medium"
              style={{
                background: C.chipBg,
                border: `1px solid ${C.border}`,
                color: C.sub,
              }}
            >
              {cert.category}
            </span>
          )}
          {cert.issuer && (
            <span
              className="text-xs font-medium"
              style={{ color: isDark ? "#9D90FA" : C.violet }}
            >
              {cert.issuer}
            </span>
          )}
          {cert.issuedDate && (
            <span className="text-xs" style={{ color: C.sub }}>
              {cert.issuedDate}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
