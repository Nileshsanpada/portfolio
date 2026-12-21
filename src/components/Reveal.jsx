import React from "react";
import { useScrollReveal } from "../hooks/useScrollReveal.js";

export default function Reveal({ children, delay = 0, className = "", style }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? "reveal-visible" : ""} ${className}`}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
