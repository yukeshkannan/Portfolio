"use client";

import { useState } from "react";
import { Mail, Github, Linkedin, Copy, Check, ArrowUpRight, Send, FileText } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-brand-bg relative w-full scroll-mt-20 border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase leading-[1.08] mb-3 sm:mb-4">
              Let&apos;s build something solid.
            </h2>

            <p className="font-sans text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md mb-8">
              Open to full-time backend and full-stack software engineering roles. Feel free to reach out directly via email or LinkedIn.
            </p>

            {/* Direct Email Box */}
            <div className="flex flex-col gap-2 mb-6 w-full max-w-md">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#09090c] border border-white/[0.08] hover:border-white/[0.16] transition-colors">
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  className="font-mono text-xs sm:text-sm text-white hover:text-zinc-200 truncate"
                >
                  {PORTFOLIO_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Links Row */}
            <div className="flex flex-wrap items-center gap-3 w-full">
              <a
                href={PORTFOLIO_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#09090c] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/[0.2] text-sm font-medium transition-colors"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="text-zinc-500" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#09090c] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/[0.2] text-sm font-medium transition-colors"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} className="text-zinc-500" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#09090c] border border-white/[0.08] text-zinc-300 hover:text-white hover:border-white/[0.2] text-sm font-medium transition-colors"
              >
                <FileText size={16} />
                <span>Resume</span>
                <ArrowUpRight size={14} className="text-zinc-500" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Card */}
          <div className="lg:col-span-7 w-full">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-[#09090c] border border-white/[0.08] p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                    Send a Message
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Opens your email client pre-addressed to {PORTFOLIO_CONFIG.email}
                  </p>
                </div>
                <Mail size={18} className="text-zinc-500 hidden sm:block" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl bg-black/50 border border-white/[0.08] focus:border-white/30 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl bg-black/50 border border-white/[0.08] focus:border-white/30 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tell me about the role, team, or project..."
                  className="w-full rounded-xl bg-black/50 border border-white/[0.08] focus:border-white/30 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="font-sans text-xs text-red-400">
                  {error}
                </p>
              )}

              {submitted && !error && (
                <p className="font-sans text-xs text-emerald-400">
                  Email draft opened. You can also email directly at {PORTFOLIO_CONFIG.email}.
                </p>
              )}

              <div className="flex items-center justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-sans text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send size={15} />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
