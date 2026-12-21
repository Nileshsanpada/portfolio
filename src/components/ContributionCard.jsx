import React from "react";
import { CheckCircle2 } from "lucide-react";

export default function ContributionCard({ item, C, isDark, fontDisplay }) {
  const Icon = item.icon;
  const isViolet = item.accent === "violet";
  const accentColor = isViolet ? (isDark ? "#9D90FA" : C.violet) : C.cyan;
  const accentSoftBg = isViolet ? `${C.violet}16` : `${C.cyan}16`;
  const accentBorder = isViolet ? `${C.violet}36` : `${C.cyan}36`;

  return (
    <article
      className="contribution-card rounded-xl p-5 flex flex-col h-full"
      style={{
        background: isDark ? "#0D1320" : "#F8FAFC",
        border: `1px solid ${C.border}`,
      }}
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 flex-shrink-0"
        style={{
          background: accentSoftBg,
          border: `1px solid ${accentBorder}`,
        }}
        aria-hidden="true"
      >
        <Icon size={19} color={accentColor} strokeWidth={1.9} />
      </div>

      <h4
        style={{
          fontFamily: fontDisplay,
          fontWeight: 600,
          fontSize: 15.5,
          color: C.text,
          lineHeight: 1.35,
        }}
      >
        {item.title}
      </h4>

      <ul className="mt-3.5 flex flex-col gap-2.5 flex-1">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2"
            style={{
              fontSize: 13.5,
              lineHeight: 1.55,
              color: C.sub,
            }}
          >
            <CheckCircle2
              size={14}
              color={accentColor}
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
