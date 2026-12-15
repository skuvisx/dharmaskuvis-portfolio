"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  GitBranch,
  Globe,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<"study" | "live">("study");

  useEffect(() => {
    setTab("study");
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--bg)]/70">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: project.accentHex }}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-semibold truncate">
                      {project.title}
                    </h3>
                    {project.nativeTitle && (
                      <span className="text-sm text-[var(--text-muted)] hidden sm:inline">
                        {project.nativeTitle}
                      </span>
                    )}
                  </div>
                  <p className="font-mono-tech text-[11px] text-[var(--text-muted)] truncate">
                    {project.ownership} · {project.commitsNote}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {project.embeddable && (
                  <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5">
                    <button
                      onClick={() => setTab("study")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        tab === "study"
                          ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-sm"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Case Study</span>
                    </button>
                    <button
                      onClick={() => setTab("live")}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        tab === "live"
                          ? "bg-[var(--bg-elevated)] text-[var(--text)] shadow-sm"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Live Preview</span>
                    </button>
                  </div>
                )}

                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] flex items-center justify-center hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="overflow-y-auto p-5 sm:p-7 space-y-7 flex-1">
              {tab === "live" && project.embeddable ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-emerald-400" />
                      {project.liveUrl}
                    </span>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                    >
                      Open full tab <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="w-full h-[58vh] rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-white">
                    <iframe
                      src={project.liveUrl}
                      title={`${project.title} live preview`}
                      className="w-full h-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              ) : (
                <>
                  {/* Overview + Real Live Screenshot */}
                  <div className="space-y-4">
                    <div className="rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg)]">
                      <img
                        src={project.screenshotPath}
                        alt={`${project.title} live screenshot`}
                        className="w-full h-auto max-h-[300px] object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/12 text-emerald-400 border border-emerald-500/25">
                        ● {project.status}
                      </span>
                      <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-muted)]">
                        {project.category}
                      </span>
                      <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-muted)]">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-base text-[var(--text)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Problem & My Contribution */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-5 space-y-2">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        Problem Statement
                      </p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 p-5 space-y-2">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
                        My Contribution
                      </p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {project.myContribution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Features */}
                  <div className="space-y-3">
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      Verified Implementation &amp; Features (Audited from Repository)
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.verifiedFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]/45 p-3.5 text-sm text-[var(--text-muted)]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Stack & Verified Codebase Modules */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[var(--border)]">
                    <div className="space-y-2.5">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] inline-flex items-center gap-1.5">
                        <Code2 className="w-3.5 h-3.5" /> Verified Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-tech text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] inline-flex items-center gap-1.5">
                        <GitBranch className="w-3.5 h-3.5" /> Key Routes / Modules
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.verifiedModules.map((mod) => (
                          <span
                            key={mod}
                            className="font-mono-tech text-xs px-2.5 py-1 rounded-lg border border-[var(--border)] text-[var(--text-muted)]"
                          >
                            {mod}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-t border-[var(--border)] bg-[var(--bg)]/70">
              <span className="font-mono-tech text-xs text-[var(--text-dim)]">
                {project.liveDomain}
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--text)] text-[var(--bg)] hover:opacity-90 transition-opacity"
                >
                  <span>Visit Live Deployment</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
