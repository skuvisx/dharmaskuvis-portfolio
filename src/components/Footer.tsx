"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="border-t border-[var(--border)] py-10 bg-[var(--bg)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold">
            {PROFILE.fullName}{" "}
            <span className="font-normal text-[var(--text-muted)]">
              · {PROFILE.chineseDisplay}
            </span>
          </p>
          <p className="font-mono-tech text-[11px] text-[var(--text-dim)]">
            Handcrafted by {PROFILE.nickname} · Next.js, TypeScript, Three.js,
            GSAP &amp; Lenis
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono-tech text-[11px] text-[var(--text-dim)]">
            © {new Date().getFullYear()} @{PROFILE.handle}
          </span>
          <button
            onClick={() => scrollTo(0)}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-mono-tech text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
