"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Mail,
  MessageCircle,
} from "lucide-react";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";
import { MARQUEE_TOKENS, PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const Portrait3DStage = dynamic(
  () =>
    import("@/components/three/Portrait3DStage").then((m) => m.Portrait3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[460px] sm:h-[540px] rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
        <img
          src={PROFILE.profileImage}
          alt={PROFILE.fullName}
          className="w-full h-full object-cover object-top"
        />
      </div>
    ),
  }
);

const FACT_STRIP = [
  { label: "University", value: "Bunda Mulia · GPA 3.11" },
  { label: "Live Work", value: "6 Deployed Web Apps" },
  { label: "Credentials", value: "Google Gemini · 5 Dicoding" },
  { label: "Availability", value: "Work, Freelance & Collab" },
];

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="relative pt-24 pb-8 sm:pt-32 sm:pb-12 overflow-x-clip w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Top Editorial Meta Line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-4 mb-6 sm:mb-8 border-b border-[var(--border)] font-mono-tech text-[11px] text-[var(--text-muted)]"
        >
          <span className="break-words">
            {PROFILE.chineseDisplay} · {PROFILE.location}
          </span>
          <span className="text-[var(--text)]">{PROFILE.availability}</span>
        </motion.div>

        {/* Main Split Grid: Big Bold 3D Portrait + Editorial Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Identity, LinkedIn-inspired Personal Bio & Actions */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="space-y-4"
            >
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Hi, call me {PROFILE.nickname}
              </p>

              <h1 className="text-[1.95rem] sm:text-5xl xl:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.08] break-words">
                {PROFILE.fullName}
              </h1>

              <p className="font-serif-editorial italic text-xl sm:text-3xl text-[var(--text-muted)] leading-snug">
                Computer Science student building web applications, workplace
                automation, creative videos, and real-world projects.
              </p>

              <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl leading-relaxed pt-1">
                {PROFILE.heroBio}
              </p>
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={() => scrollTo("#work")}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl text-sm font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <Link
                href="/cv"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent)] transition-colors"
              >
                <FileText className="w-4 h-4 text-[var(--accent)]" />
                <span>Resume / CV</span>
              </Link>

              <button
                onClick={() => scrollTo("#architecture")}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
              >
                <span>3D Architecture ↓</span>
              </button>
            </motion.div>

            {/* Direct Contact & Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 text-xs text-[var(--text-muted)]"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{PROFILE.whatsappDisplay}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github/{PROFILE.handle}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>in/putradhrm</span>
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>@{PROFILE.igHandle}</span>
              </a>
            </motion.div>
          </div>

          {/* Right (Top on Mobile): Large Interactive 3D Sculpted Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <Portrait3DStage
              primarySrc={PROFILE.profileImage}
              baristaSrc={PROFILE.profileBaristaImage}
              stageSrc={PROFILE.profileStageImage}
              streetSrc={PROFILE.profileStreetImage}
              alt={PROFILE.fullName}
            />
          </motion.div>
        </div>

        {/* Clean Architectural Fact Ledger (No SaaS Card Clutter) */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--border)] divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-[var(--border)]">
          {FACT_STRIP.map((fact) => (
            <div key={fact.label} className="py-4 sm:px-5 first:sm:pl-0">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-dim)]">
                {fact.label}
              </p>
              <p className="text-sm font-medium mt-1">{fact.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee */}
      <div className="mt-10 border-b border-[var(--border)] py-3 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, i) => (
            <span
              key={`${token}-${i}`}
              className="inline-flex items-center gap-5 px-5 font-mono-tech text-[11px] tracking-[0.2em] text-[var(--text-muted)] whitespace-nowrap"
            >
              <span>{token}</span>
              <span className="opacity-35">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
