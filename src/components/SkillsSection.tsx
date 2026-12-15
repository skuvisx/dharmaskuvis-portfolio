"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              04 · Tools &amp; Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Skills mapped to{" "}
              <span className="font-serif-editorial italic font-normal">
                real projects
              </span>{" "}
              &amp; shifts.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
            Instead of arbitrary percentage bars, every tool listed below
            connects directly to a repository, certification, research track, or
            real workplace where I used it.
          </p>
        </div>

        {/* Handcrafted Swiss Editorial Ledger Rows */}
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              <div className="lg:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs text-[var(--accent)]">
                    {group.code}
                  </span>
                  <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                    {group.category}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {group.description}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5 hover:border-[var(--border-strong)] transition-colors"
                  >
                    <p className="text-sm font-medium leading-tight">
                      {item.name}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[var(--text-muted)] mt-1">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
