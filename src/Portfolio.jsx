import React, { useEffect, useState } from "react";
import { NAV } from "./data/portfolio.js";
import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import CertificationsSection from "./components/CertificationsSection.jsx";
import EducationSection from "./components/EducationSection.jsx";
import ContactSection from "./components/ContactSection.jsx";

const NAV_IDS = NAV.map((item) => item.id);
const NAV_OFFSET = 96;

/**
 * Deterministic scroll-position spy so sticky header offsets never cause
 * missed or stuck active-section indicators.
 */
function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollY + window.innerHeight >= docHeight - 60) {
        setActive(ids[ids.length - 1]);
        return;
      }

      const probe = scrollY + NAV_OFFSET + 48;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [ids]);

  return active;
}

export default function Portfolio() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("portfolio_theme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    const theme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", isDark ? "#09090B" : "#FCFCFD");
    }
  }, [isDark]);

  const active = useActiveSection(NAV_IDS);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const targetTop = Math.max(
      0,
      el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
    );
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <div
      style={{
        background: "var(--bg)",
        color: "var(--text)",
        minHeight: "100vh",
        transition: "background-color 140ms ease, color 140ms ease",
      }}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        active={active}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onNavigate={goTo}
      />

      <main id="main-content">
        <HeroSection onNavigate={goTo} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <ServicesSection onNavigate={goTo} />
        <CertificationsSection />
        <EducationSection />
        <ContactSection />
      </main>
    </div>
  );
}
