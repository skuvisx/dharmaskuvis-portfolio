"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers, RotateCw } from "lucide-react";
import { ENGINEERING_CHAPTERS } from "@/data/portfolio";
import type { CatalogScrollState } from "@/components/three/MonolithCanvas";

gsap.registerPlugin(ScrollTrigger);

const MonolithCanvas = dynamic(
  () =>
    import("@/components/three/MonolithCanvas").then((m) => m.MonolithCanvas),
  { ssr: false }
);

export function ScrollShowcase3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollStateRef = useRef<CatalogScrollState>({
    progress: 0,
    activeChapter: 0,
    exploded: false,
  });

  const [activeChapter, setActiveChapter] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    scrollStateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: "top center",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          scrollStateRef.current.progress = p;
          const idx = Math.min(
            ENGINEERING_CHAPTERS.length - 1,
            Math.floor(p * ENGINEERING_CHAPTERS.length)
          );
          scrollStateRef.current.activeChapter = idx;
          setActiveChapter((prev) => (prev !== idx ? idx : prev));
          setProgressPct(Math.round(p * 100));
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const jumpToChapter = (index: number) => {
    setActiveChapter(index);
    scrollStateRef.current.activeChapter = index;
    scrollStateRef.current.progress =
      (index + 0.35) / ENGINEERING_CHAPTERS.length;
    const target = chapterRefs.current[index];
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const currentChapter = ENGINEERING_CHAPTERS[activeChapter];

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative py-20 sm:py-28 border-t border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              01 · 3D Stack Breakdown
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Scroll to rotate &amp;{" "}
              <span className="font-serif-editorial italic font-normal">
                inspect
              </span>{" "}
              how I build.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
            Scrolling rotates the 3D monolith and separates its four layers,
            covering frontend motion, FastAPI backends, XSS security research,
            and workplace automation.
          </p>
        </div>

        {/* Split Sticky Catalog Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Scrollable Editorial Chapters */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-12 order-2 lg:order-1">
            {ENGINEERING_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeChapter;
              return (
                <div
                  key={chapter.index}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => jumpToChapter(idx)}
                  className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 cursor-pointer lg:min-h-[300px] flex flex-col justify-between ${
                    isActive
                      ? "bg-[var(--bg-elevated)] border-[var(--accent)] shadow-[0_20px_50px_rgba(0,0,0,0.22)]"
                      : "bg-[var(--bg-elevated)]/45 border-[var(--border)] opacity-75 hover:opacity-100"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                        {chapter.tag}
                      </span>
                      <span className="font-mono-tech text-xs px-2.5 py-1 rounded-md border border-[var(--border)] text-[var(--text-muted)]">
                        {chapter.index} / 04
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                        {chapter.title}
                      </h3>
                      <p className="text-sm font-medium text-[var(--text)]/85">
                        {chapter.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[var(--text-muted)] leading-relaxed">
                      {chapter.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[var(--border)] space-y-3">
                    <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {chapter.metricsLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {chapter.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border)] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky 3D Product Catalog Viewport */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 order-1 lg:order-2">
            <div className="relative rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] overflow-hidden">
              {/* Top Telemetry Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg)]/60">
                <div className="flex items-center gap-2.5">
                  <RotateCw className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em]">
                    {currentChapter.layerName}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    SCROLL {progressPct}%
                  </span>
                  <button
                    onClick={() => setExploded((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-mono-tech text-[11px] border transition-colors cursor-pointer ${
                      exploded
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]"
                        : "border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>{exploded ? "Assemble" : "Explode View"}</span>
                  </button>
                </div>
              </div>

              {/* 3D Canvas Viewport */}
              <div className="h-[320px] sm:h-[430px] lg:h-[510px] relative editorial-grid-bg">
                <MonolithCanvas
                  mode="catalog"
                  scrollStateRef={scrollStateRef}
                  activeChapter={activeChapter}
                  exploded={exploded}
                />

                {/* Corner Crosshair Markers */}
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-dim)]">
                  <span>ROTATION: {Math.round(progressPct * 3.6)}°</span>
                  <span>
                    LAYER {currentChapter.index} ·{" "}
                    {exploded ? "EXPLODED" : "SCROLL-SYNCED"}
                  </span>
                </div>
              </div>

              {/* Interactive Chapter Switcher Footer (UX Shortcut!) */}
              <div className="grid grid-cols-4 border-t border-[var(--border)]">
                {ENGINEERING_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.index}
                    onClick={() => jumpToChapter(idx)}
                    className={`py-3 px-2 text-center font-mono-tech text-[11px] transition-colors border-r last:border-r-0 border-[var(--border)] cursor-pointer ${
                      idx === activeChapter
                        ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    {chap.index} ·{" "}
                    <span className="hidden sm:inline">
                      {chap.layerName.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
