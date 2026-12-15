"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  GraduationCap,
  Languages,
  MapPin,
  Megaphone,
  Trophy,
  Users,
} from "lucide-react";
import {
  ACADEMIC_COMPETITIONS,
  CERTIFICATIONS,
  COURSEWORK_HIGHLIGHTS,
  EXPERIENCE_TIMELINE,
  LANGUAGES,
  PROFILE,
} from "@/data/portfolio";

const EXP_FILTERS = ["All", "Work", "Leadership", "Marketing & Media"] as const;

export function AboutExperienceSection() {
  const [expFilter, setExpFilter] =
    useState<(typeof EXP_FILTERS)[number]>("All");

  const filteredExp =
    expFilter === "All"
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((item) => item.type === expFilter);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-t border-[var(--border)] bg-[var(--bg-elevated)]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              06 · Background &amp; Track Record
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Computer Science paired with{" "}
              <span className="font-serif-editorial italic font-normal">
                hands-on
              </span>{" "}
              work.
            </h2>
          </div>

          <Link
            href="/cv"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity self-start lg:self-auto"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Open Printable PDF CV</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Academic Record + Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Education, Coursework & Competitions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2.5">
                  <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
                  <div>
                    <h3 className="text-lg font-semibold">
                      {PROFILE.university}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)]">
                      {PROFILE.major} · {PROFILE.faculty} · {PROFILE.cohort}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-mono-tech text-xs">
                  <span className="px-3 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
                    GPA: <strong>{PROFILE.gpa}</strong> / 4.00
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)]">
                    {PROFILE.creditsCompleted}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                  Highlighted Coursework (Official Transcript)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {COURSEWORK_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.course}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-2 text-xs"
                    >
                      <span className="truncate text-[var(--text-muted)]">
                        {item.course}
                      </span>
                      <span
                        className={`font-mono-tech font-semibold shrink-0 px-1.5 py-0.5 rounded ${
                          item.grade === "A"
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-[var(--accent-soft)] text-[var(--accent)]"
                        }`}
                      >
                        {item.grade}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-2">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] inline-flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5" /> Competitions &amp; Campus
                  Milestones
                </p>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
                  {ACADEMIC_COMPETITIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--accent)]">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: 5 Dicoding Certifications + Languages + Identity Summary */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                <div>
                  <p className="text-sm font-semibold">{PROFILE.fullName}</p>
                  <p className="font-mono-tech text-[11px] text-[var(--accent)] mt-0.5">
                    {PROFILE.nickname} · {PROFILE.chineseDisplay}
                  </p>
                </div>
                <span className="text-xs text-[var(--text-muted)] inline-flex items-center gap-1 shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>ID</span>
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-[var(--accent)]" />{" "}
                  Verified Certifications ({CERTIFICATIONS.length})
                </p>
                <ul className="space-y-2">
                  {CERTIFICATIONS.map((cert) => (
                    <li
                      key={`${cert.title}-${cert.credentialId}`}
                      className="rounded-xl border border-[var(--border)] bg-[var(--bg)]/55 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">{cert.title}</p>
                        <p className="font-mono-tech text-[10px] text-[var(--text-muted)]">
                          {cert.issuer} · {cert.period}
                        </p>
                      </div>
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono-tech text-[10px] text-[var(--accent)] inline-flex items-center gap-1 hover:underline shrink-0"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="font-mono-tech text-[10px] text-[var(--accent)] shrink-0">
                          {cert.credentialId}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-2">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] inline-flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5 text-[var(--accent)]" />{" "}
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <span
                      key={lang.name}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)]"
                    >
                      {lang.name}{" "}
                      <span className="text-[var(--text-muted)]">
                        ({lang.level})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Ledger (Handcrafted Editorial Rows) */}
        <div className="space-y-6 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Experience &amp; Roles
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {EXP_FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setExpFilter(f)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    expFilter === f
                      ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]"
                      : "bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border)] hover:text-[var(--text)]"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
            {filteredExp.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-3 space-y-1.5">
                  <p className="font-mono-tech text-xs font-medium text-[var(--text)]">
                    {exp.period}
                  </p>
                  <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--accent)] inline-flex items-center gap-1.5">
                    {exp.type === "Work" && <Briefcase className="w-3 h-3" />}
                    {exp.type === "Leadership" && <Users className="w-3 h-3" />}
                    {exp.type === "Marketing & Media" && (
                      <Megaphone className="w-3 h-3" />
                    )}
                    {exp.type}
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-2.5">
                  <div>
                    <h4 className="text-lg font-semibold leading-snug">
                      {exp.role}{" "}
                      <span className="font-normal text-[var(--text-muted)]">
                        at {exp.organization}
                      </span>
                    </h4>
                    <p className="font-mono-tech text-[11px] text-[var(--text-dim)] mt-0.5">
                      {exp.location}
                    </p>
                  </div>

                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-muted)] pt-1">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="text-[var(--accent)]">–</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
