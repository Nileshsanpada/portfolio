import React, { useEffect, useState } from "react";
import { Download, FileText, Menu, Moon, Sun, X } from "lucide-react";
import { NAV, PROFILE } from "../data/portfolio.js";

export default function Navbar({ active, isDark, onToggleTheme, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(top > 24);
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Hairline scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{ background: "transparent" }}
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            background: "var(--accent-gradient)",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-3.5">
        <div
          className="pointer-events-auto flex items-center justify-between gap-4 px-4 md:px-5 py-2.5 rounded-2xl md:rounded-full transition-all duration-300"
          style={{
            background: "var(--nav-bg)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: `1px solid ${scrolled ? "var(--border-strong)" : "var(--border)"}`,
            boxShadow: scrolled ? "var(--shadow-elevated)" : "none",
          }}
        >
          {/* Brand */}
          <a
            href="#about"
            onClick={(e) => handleLink(e, "about")}
            className="flex items-center gap-2.5 flex-shrink-0"
            aria-label="Nilesh Sanpada — Back to top"
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm"
              style={{
                background: "var(--btn-bg)",
                color: "var(--btn-text)",
              }}
            >
              {PROFILE.shortName}
            </span>
            <span
              className="hidden sm:inline font-display font-semibold text-[14.5px] tracking-[-0.01em]"
              style={{ color: "var(--text)" }}
            >
              Nilesh Sanpada
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLink(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className="px-2.5 py-1.5 rounded-full text-[12.5px] font-medium transition-all whitespace-nowrap"
                  style={{
                    color: isActive ? "var(--text)" : "var(--text-secondary)",
                    background: isActive ? "var(--surface-chip)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download="Nilesh_Sanpada_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary-pro inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium"
            >
              <FileText size={14} aria-hidden="true" />
              Resume
            </a>

            <a
              href="#contact"
              onClick={(e) => handleLink(e, "contact")}
              className="btn-primary-pro inline-flex items-center px-4 py-1.5 rounded-full text-[13px] font-semibold"
            >
              Let&apos;s talk
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((s) => !s)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background: "var(--surface-chip)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="pointer-events-auto md:hidden mt-2 p-3 rounded-2xl flex flex-col gap-1"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border-strong)",
              boxShadow: "var(--shadow-elevated)",
            }}
          >
            {NAV.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLink(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className="px-3.5 py-2.5 rounded-xl text-[14.5px] font-medium transition-colors"
                  style={{
                    color: isActive ? "var(--text)" : "var(--text-secondary)",
                    background: isActive ? "var(--surface-chip)" : "transparent",
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download="Nilesh_Sanpada_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn-primary-pro mt-2 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[14px] font-semibold"
            >
              <Download size={15} aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
