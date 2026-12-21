import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "../data/portfolio.js";
import { handleSpotlightMove } from "../hooks/useSpotlight.js";
import SectionHeader from "./SectionHeader.jsx";
import Reveal from "./Reveal.jsx";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable on non-secure contexts
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const mailtoUri = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      formData.subject || "Inquiry from Portfolio"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUri;

    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const inputStyle = {
    background: "var(--bg-alt)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    fontSize: 14,
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 md:py-20"
        style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
        aria-labelledby="contact-heading"
      >
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <Reveal>
            <SectionHeader
              index="07"
              eyebrow="Get in Touch"
              id="contact-heading"
              align="center"
              title="Let's build something reliable together"
              subtitle="Open to AI/GenAI Engineering, LLM Evaluation, Backend, and Software Engineering roles in Bengaluru and remote teams."
            />
          </Reveal>

          <div className="grid md:grid-cols-5 gap-6 mt-12">
            {/* Direct Channels */}
            <Reveal delay={60} className="md:col-span-2 flex flex-col gap-3.5">
              {/* Quick Copy Email Card */}
              <div
                onMouseMove={handleSpotlightMove}
                className="pro-card rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--accent-soft)",
                      border: "1px solid var(--border)",
                    }}
                    aria-hidden="true"
                  >
                    <Mail size={17} style={{ color: "var(--accent-strong)" }} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Email
                    </p>
                    <p
                      className="text-[13px] font-medium truncate"
                      style={{ color: "var(--text)" }}
                    >
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{
                    background: "var(--surface-chip)",
                    border: "1px solid var(--border)",
                    color: copied ? "#22C55E" : "var(--text-secondary)",
                  }}
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                onMouseMove={handleSpotlightMove}
                className="pro-card flex items-center gap-3.5 rounded-2xl p-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--accent-2-soft)",
                    border: "1px solid var(--border)",
                  }}
                  aria-hidden="true"
                >
                  <Phone size={17} style={{ color: "var(--accent-2)" }} />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Telephone
                  </p>
                  <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <a
                href={`https://wa.me/${PROFILE.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                onMouseMove={handleSpotlightMove}
                className="pro-card flex items-center gap-3.5 rounded-2xl p-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(34, 197, 94, 0.12)",
                    border: "1px solid rgba(34, 197, 94, 0.25)",
                  }}
                  aria-hidden="true"
                >
                  <MessageCircle size={17} style={{ color: "#22C55E" }} />
                </div>
                <div className="min-w-0">
                  <p
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    WhatsApp
                  </p>
                  <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>
                    Message on WhatsApp
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                onMouseMove={handleSpotlightMove}
                className="pro-card flex items-center gap-3.5 rounded-2xl p-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--accent-soft)",
                    border: "1px solid var(--border)",
                  }}
                  aria-hidden="true"
                >
                  <Linkedin size={17} style={{ color: "var(--accent-strong)" }} />
                </div>
                <div>
                  <p
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    LinkedIn
                  </p>
                  <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>
                    Nilesh Sanpada
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                onMouseMove={handleSpotlightMove}
                className="pro-card flex items-center gap-3.5 rounded-2xl p-4"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--accent-2-soft)",
                    border: "1px solid var(--border)",
                  }}
                  aria-hidden="true"
                >
                  <Github size={17} style={{ color: "var(--accent-2)" }} />
                </div>
                <div>
                  <p
                    className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    GitHub
                  </p>
                  <p className="text-[13px] font-medium" style={{ color: "var(--text)" }}>
                    @Nileshsanpada
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Message Form */}
            <Reveal delay={110} className="md:col-span-3">
              <div
                className="surface-card rounded-3xl p-6 md:p-8 h-full"
                style={{ borderColor: "var(--border-strong)" }}
              >
                <h3
                  className="font-display font-semibold text-[18px] tracking-[-0.015em] mb-5"
                  style={{ color: "var(--text)" }}
                >
                  Send a Direct Message
                </h3>

                {formSubmitted ? (
                  <div
                    role="status"
                    className="p-8 rounded-2xl text-center flex flex-col items-center gap-3"
                    style={{
                      background: "var(--accent-soft)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <CheckCircle2 size={34} style={{ color: "var(--accent-2)" }} aria-hidden="true" />
                    <p
                      className="font-display font-semibold text-[16px]"
                      style={{ color: "var(--text)" }}
                    >
                      Message Prepared
                    </p>
                    <p className="text-[13px]" style={{ color: "var(--text-secondary)" }}>
                      Your email client has opened so you can review and send your message.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="font-mono-tech text-[11px] uppercase tracking-[0.08em] block mb-1.5"
                          style={{ color: "var(--text-muted)" }}
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                          style={inputStyle}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="font-mono-tech text-[11px] uppercase tracking-[0.08em] block mb-1.5"
                          style={{ color: "var(--text-muted)" }}
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                          style={inputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="font-mono-tech text-[11px] uppercase tracking-[0.08em] block mb-1.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder="Role opportunity / Collaboration"
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                        style={inputStyle}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="font-mono-tech text-[11px] uppercase tracking-[0.08em] block mb-1.5"
                        style={{ color: "var(--text-muted)" }}
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        placeholder="Hi Nilesh, I'd like to discuss..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl outline-none transition-colors resize-none"
                        style={inputStyle}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary-pro inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-[14px] mt-1"
                    >
                      <Send size={15} aria-hidden="true" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <footer
        className="py-8"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="w-7 h-7 rounded-md flex items-center justify-center font-display font-bold text-xs"
              style={{ background: "var(--btn-bg)", color: "var(--btn-text)" }}
            >
              {PROFILE.shortName}
            </span>
            <span className="text-[13px]" style={{ color: "var(--text-muted)" }}>
              © {new Date().getFullYear()} {PROFILE.name} · Bengaluru, India
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hover:opacity-75 transition-opacity"
              style={{ color: "var(--text-secondary)" }}
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hover:opacity-75 transition-opacity"
              style={{ color: "var(--text-secondary)" }}
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="hover:opacity-75 transition-opacity"
              style={{ color: "var(--text-secondary)" }}
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
