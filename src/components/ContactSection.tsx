"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";
import { PROFILE } from "@/data/portfolio";

const INQUIRY_TYPES = [
  "Full-Time, Part-Time or Internship",
  "Freelance Project (Web, Video, Marketing, etc.)",
  "Event, Speaking or Collaboration",
  "General Inquiry / Say Hello",
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildPayload = () => {
    const intro = senderName.trim()
      ? `Halo ${PROFILE.nickname}, saya ${senderName.trim()}.`
      : `Halo ${PROFILE.nickname},`;
    const body = message.trim()
      ? message.trim()
      : "Saya tertarik untuk berdiskusi lebih lanjut setelah melihat portofolio web Anda.";
    return `${intro}\n\nTopik: ${inquiryType}\n\n${body}`;
  };

  const sendViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(buildPayload());
    window.open(`${PROFILE.whatsappUrl}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  const sendViaEmail = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${inquiryType}`);
    const body = encodeURIComponent(buildPayload());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-[var(--border)] editorial-grid-bg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Pitch & Direct Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                07 · Contact
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06]">
                Let&apos;s work together,{" "}
                <span className="font-serif-editorial italic font-normal text-[var(--accent)]">
                  whatever
                </span>{" "}
                you have in mind.
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
                This portfolio is open beyond IT. Whether you are reaching out
                for a full-time role, internship, website build, video edit,
                marketing campaign, operations help, event crew, or a general
                collaboration, feel free to message{" "}
                <span className="text-[var(--text)] font-medium">
                  {PROFILE.nickname}
                </span>{" "}
                directly below.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                      Direct Email
                    </p>
                    <p className="text-sm font-medium truncate">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/12 text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                      WhatsApp (Fastest Response)
                    </p>
                    <p className="text-sm font-medium">
                      {PROFILE.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)]" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                { label: "GitHub · skuvisx", href: PROFILE.githubUrl, icon: GithubIcon },
                { label: "LinkedIn · putradhrm", href: PROFILE.linkedinUrl, icon: LinkedinIcon },
                { label: "Instagram · skuvis_", href: PROFILE.instagramUrl, icon: InstagramIcon },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Inquiry Builder */}
          <div className="lg:col-span-6">
            <form
              onSubmit={sendViaWhatsApp}
              className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-5 shadow-xl"
            >
              <div className="space-y-1">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  QUICK BRIEF COMPOSER
                </p>
                <h3 className="text-xl font-semibold">
                  Send a direct inquiry in 10 seconds
                </h3>
              </div>

              <div className="space-y-2">
                <label className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Inquiry Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        inquiryType === type
                          ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                          : "bg-[var(--bg)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="senderName"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Your Name / Company
                </label>
                <input
                  id="senderName"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g., Recruiter, Brand Owner, Event Organizer, or Friend"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="inquiryMessage"
                  className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  Your Message or Brief
                </label>
                <textarea
                  id="inquiryMessage"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you would like to discuss, whether it is a job opportunity, freelance brief, video project, event, or collaboration."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm focus:outline-none focus:border-[var(--accent)] transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={sendViaEmail}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium border border-[var(--border-strong)] bg-[var(--bg)] hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
