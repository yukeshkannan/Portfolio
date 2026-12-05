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
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const mailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${PORTFOLIO_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
    setSubmitted(false);
    setIsSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Failed to send message. Please email directly.");
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Network error while sending message. Please email directly.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-brand-bg relative w-full scroll-mt-20 border-t border-zinc-200 dark:border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col items-start text-left">
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-zinc-950 dark:text-white tracking-tight uppercase leading-[1.08] mb-3 sm:mb-4">
              Let&apos;s build something solid.
            </h2>

            <p className="font-sans text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md mb-8">
              Open to full-time backend and full-stack software engineering roles. Feel free to reach out directly via email or LinkedIn.
            </p>

            {/* Direct Email Box */}
            <div className="flex flex-col gap-2 mb-6 w-full max-w-md">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Direct Email
              </span>
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-300 dark:hover:border-white/[0.16] transition-colors shadow-sm dark:shadow-none">
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.email}`}
                  className="font-mono text-xs sm:text-sm text-zinc-900 dark:text-white hover:text-zinc-600 dark:hover:text-zinc-200 truncate"
                >
                  {PORTFOLIO_CONFIG.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] text-zinc-800 dark:text-zinc-200 font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] text-sm font-medium transition-colors shadow-sm dark:shadow-none"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} className="text-zinc-400 dark:text-zinc-500" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] text-sm font-medium transition-colors shadow-sm dark:shadow-none"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} className="text-zinc-400 dark:text-zinc-500" />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/[0.2] text-sm font-medium transition-colors shadow-sm dark:shadow-none"
              >
                <FileText size={16} />
                <span>Resume</span>
                <ArrowUpRight size={14} className="text-zinc-400 dark:text-zinc-500" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Inquiry Card */}
          <div className="lg:col-span-7 w-full">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-white dark:bg-[#09090c] border border-zinc-200 dark:border-white/[0.08] p-6 sm:p-8 flex flex-col gap-5 shadow-sm dark:shadow-none"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-white/[0.06] pb-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-950 dark:text-white">
                    Send a Message
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                    Delivered straight to my inbox — I typically reply within 24 hours.
                  </p>
                </div>
                <Mail size={18} className="text-zinc-400 dark:text-zinc-500 hidden sm:block" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    disabled={isSending}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder={PORTFOLIO_CONFIG.name}
                    className="w-full rounded-xl bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/[0.08] focus:border-zinc-400 dark:focus:border-white/30 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors disabled:opacity-60"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    disabled={isSending}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder={PORTFOLIO_CONFIG.email}
                    className="w-full rounded-xl bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/[0.08] focus:border-zinc-400 dark:focus:border-white/30 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  disabled={isSending}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tell me about the role, team, or project..."
                  className="w-full rounded-xl bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/[0.08] focus:border-zinc-400 dark:focus:border-white/30 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none transition-colors resize-none disabled:opacity-60"
                />
              </div>

              {error && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-red-600 dark:text-red-400">
                  <span>{error}</span>
                  <a
                    href={mailtoFallback()}
                    className="underline text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                  >
                    Open email app instead
                  </a>
                </div>
              )}

              {submitted && !error && (
                <p className="font-sans text-xs text-emerald-600 dark:text-emerald-400">
                  Message sent successfully! Thank you — I&apos;ll get back to you soon.
                </p>
              )}

              <div className="flex items-center justify-end pt-1">
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-700 dark:bg-white dark:hover:bg-zinc-200 dark:disabled:bg-zinc-300 text-white dark:text-black font-sans text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send size={15} />
                  <span>{isSending ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
