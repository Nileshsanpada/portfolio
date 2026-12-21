import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContributionCard({ item }) {
  const Icon = item.icon;
  const isViolet = item.accent === "violet";
  const accentColor = isViolet ? "var(--accent-strong)" : "var(--accent-2)";
  const accentSoft = isViolet ? "var(--accent-soft)" : "var(--accent-2-soft)";

  return (
    <article
      className="contribution-card rounded-xl p-5 flex flex-col h-full"
      style={{
        background: "var(--surface-elevated)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 flex-shrink-0"
        style={{
          background: accentSoft,
          border: "1px solid var(--border)",
        }}
        aria-hidden="true"
      >
        <Icon size={17} style={{ color: accentColor }} strokeWidth={1.9} />
      </div>

      <h5
        className="font-display font-semibold text-[15px] tracking-[-0.01em]"
        style={{ color: "var(--text)", lineHeight: 1.35 }}
      >
        {item.title}
      </h5>

      <ul className="mt-3 flex flex-col gap-2.5 flex-1">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2 text-[13px] leading-[1.55]"
            style={{ color: "var(--text-secondary)" }}
          >
            <CheckCircle2
              size={13.5}
              style={{ color: accentColor }}
              className="flex-shrink-0 mt-[3px]"
              aria-hidden="true"
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
