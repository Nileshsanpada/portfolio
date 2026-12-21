import React from "react";
import { ArrowRight } from "lucide-react";

/**
 * Compact architecture flow diagram reflecting each project's real system layers.
 */
export default function ArchitectureDiagram({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div
      className="px-4 py-4 grid grid-cols-2 gap-2.5"
      style={{ borderBottom: "1px solid var(--border)" }}
      role="img"
      aria-label={`Architecture flow: ${steps.map((s) => s.label).join(" to ")}`}
    >
      {steps.map((step, idx) => (
        <div
          key={step.label}
          className="relative rounded-xl px-3 py-2.5 flex items-center justify-between gap-2 min-w-0"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="min-w-0">
            <div
              className="font-mono-tech text-[10px] tracking-[0.06em]"
              style={{ color: idx % 2 === 0 ? "var(--accent-strong)" : "var(--accent-2)" }}
            >
              0{idx + 1}
            </div>
            <div
              className="font-display font-semibold text-[12px] truncate"
              style={{ color: "var(--text)" }}
            >
              {step.label}
            </div>
            <div
              className="font-mono-tech text-[10px] truncate"
              style={{ color: "var(--text-muted)" }}
            >
              {step.sub}
            </div>
          </div>
          {idx < steps.length - 1 && (
            <ArrowRight
              size={12}
              className="flex-shrink-0"
              style={{ color: "var(--text-muted)" }}
              aria-hidden="true"
            />
          )}
        </div>
      ))}
    </div>
  );
}
