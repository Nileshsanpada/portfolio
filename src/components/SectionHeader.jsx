import React from "react";

export default function SectionHeader({ index, eyebrow, title, subtitle, align = "left", id }) {
  const centered = align === "center";
  return (
    <div className={centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <div
        className={`inline-flex items-center gap-2.5 mb-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        {index && (
          <span
            className="font-mono-tech text-xs font-medium px-2 py-0.5 rounded"
            style={{
              background: "var(--accent-soft)",
              color: "var(--accent-strong)",
              border: "1px solid var(--border)",
            }}
          >
            {index}
          </span>
        )}
        <span
          className="font-mono-tech text-xs uppercase tracking-[0.16em] font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        id={id}
        className="font-display font-bold tracking-[-0.03em] leading-[1.12]"
        style={{
          fontSize: "clamp(28px, 4vw, 40px)",
          color: "var(--text)",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-3.5 text-[15px] leading-[1.7]"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
