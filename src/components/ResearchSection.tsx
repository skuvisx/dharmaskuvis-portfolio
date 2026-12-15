"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, ShieldCheck, Workflow } from "lucide-react";
import { RESEARCH_AND_RD } from "@/data/portfolio";

const XSS_LAYERS = [
  {
    code: "K0",
    label: "Baseline Target",
    detail: "Unprotected student portal used as experimental control for Reflected & Stored XSS detection.",
  },
  {
    code: "K1",
    label: "Sanitization & Encoding",
    detail: "Strict server/client input sanitization paired with context-aware output encoding.",
  },
  {
    code: "K2",
    label: "CSP + Trusted Types",
    detail: "Content Security Policy headers and DOM sink restrictions blocking script execution.",
  },
  {
    code: "K3",
    label: "Full Layered Defense",
    detail: "Combined controls + redirect allowlisting verified automatically via OWASP ZAP + Selenium.",
  },
];

export function ResearchSection() {
  const [selectedLayer, setSelectedLayer] = useState(3);

  return (
    <section
      id="research"
      className="py-20 sm:py-28 border-t border-[var(--border)] bg-[var(--bg-elevated)]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              03 · Research &amp; Side Builds
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Security research &amp;{" "}
              <span className="font-serif-editorial italic font-normal">
                work in progress
              </span>
              .
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
            Workplace tax automation, undergraduate cybersecurity research,
            small-business tooling demos, and architecture studies, each labeled
            by its real stage.
          </p>
        </div>

        {/* Interactive XSS Thesis Architecture Spotlight */}
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--accent)]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em]">
                Undergraduate Thesis · OWASP ZAP × Selenium
              </span>
            </div>
            <span className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-amber-500/12 text-amber-400 border border-amber-500/30">
              In Progress · UBM
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {XSS_LAYERS.map((layer, idx) => {
              const active = idx === selectedLayer;
              return (
                <button
                  key={layer.code}
                  onClick={() => setSelectedLayer(idx)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--bg)]/60 hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono-tech text-xs font-semibold text-[var(--accent)]">
                      CONFIG {layer.code}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-dim)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{layer.label}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    {layer.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 R&D Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {RESEARCH_AND_RD.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="hairline-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--text-dim)] inline-flex items-center gap-1.5">
                    {idx === 0 ? (
                      <FlaskConical className="w-3.5 h-3.5 text-[var(--accent)]" />
                    ) : (
                      <Workflow className="w-3.5 h-3.5 text-[var(--accent)]" />
                    )}
                    {item.code}
                  </span>
                  <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text)]">
                    {item.status}
                  </span>
                </div>

                <div>
                  <p className="text-xs text-[var(--accent)] font-medium mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
                  {item.methodology.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="text-[var(--accent)] mt-0.5">→</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--border)] space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="font-mono-tech text-[11px] text-[var(--text-dim)]">
                  NOTE: {item.highlightNote}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
