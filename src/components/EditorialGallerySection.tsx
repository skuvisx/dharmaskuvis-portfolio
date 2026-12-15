"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import {
  CREATIVE_HIGHLIGHTS,
  PROFILE,
  VISUAL_DOSSIER,
  type GalleryPhoto,
} from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ["All", "Stage & Campus", "Leadership", "Creative & Craft"] as const;

export function EditorialGallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos =
    filter === "All"
      ? VISUAL_DOSSIER
      : VISUAL_DOSSIER.filter((p) => p.category === filter);

  // Subtle INNER image parallax so grid alignment stays 100% flush with zero empty holes
  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>(".editorial-inner-img");
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [filter]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, photos.length]);

  const activePhoto: GalleryPhoto | null =
    lightboxIdx !== null ? photos[lightboxIdx] ?? null : null;

  return (
    <section
      id="dossier"
      ref={sectionRef}
      className="py-16 sm:py-24 border-t border-[var(--border)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              05 · Snapshots &amp; Media
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Outside the screen: stages, shifts &amp; visual craft.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-md leading-relaxed">
            Real moments across UBM auditorium panels, KMB leadership, Kopi
            Konnichiwa shifts, and creative experiments from{" "}
            <span className="text-[var(--text)] font-medium">
              @{PROFILE.igHandle}
            </span>
            . Click any frame to inspect it in full size.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setLightboxIdx(null);
                  setFilter(cat);
                }}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "text-[var(--bg)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] border border-[var(--border)] bg-[var(--bg-elevated)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dossierFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[var(--text)] -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Gap-Free Editorial Grid:
            - "All" uses mathematically flush 12-col rows (5+7, 4+4+4, 7+5, 6+6) -> ZERO empty holes!
            - Filtered views use clean balanced 3-col grid -> ZERO empty holes! */}
        <div
          className={
            filter === "All"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          }
        >
          {photos.map((photo, idx) => (
            <motion.button
              type="button"
              key={photo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
              onClick={() => setLightboxIdx(idx)}
              className={`group relative rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)] text-left cursor-pointer h-[280px] sm:h-[320px] lg:h-[360px] ${
                filter === "All" ? photo.desktopSpan : ""
              }`}
            >
              <img
                src={photo.src}
                alt={photo.title}
                loading="lazy"
                className={`editorial-inner-img w-full h-[112%] -mt-[6%] object-cover ${
                  photo.objectPosition || "object-center"
                } transition-transform duration-700 ease-out group-hover:scale-105`}
              />

              {/* Bottom Scrim for Effortless Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Top Tag */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md border border-white/15 text-white/90">
                  {photo.figure}
                </span>
                <span className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white space-y-1">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/75">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{photo.location}</span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold leading-snug">
                  {photo.title}
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Reels & Commercial Video Strip */}
        <div className="pt-8 border-t border-[var(--border)] space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2">
              <Film className="w-4 h-4 text-[var(--accent)]" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em]">
                Video Editing, Reels &amp; Marketing · @{PROFILE.igHandle}
              </span>
            </div>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono-tech text-xs text-[var(--accent)] hover:underline"
            >
              <span>Instagram @{PROFILE.igHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CREATIVE_HIGHLIGHTS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group hairline-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[var(--accent)]">
                    {item.tag}
                  </span>
                  <h4 className="text-base font-semibold group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--border)] font-mono-tech text-[10px] text-[var(--text-dim)]">
                  <span>{item.platform}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Full-Screen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-lg flex items-center justify-center p-3 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-[#0c0e14] text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-8 bg-black flex items-center justify-center max-h-[60vh] lg:max-h-[82vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="w-full h-full object-contain max-h-[60vh] lg:max-h-[82vh]"
                />
              </div>

              <div className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[11px] text-[#4f80ff]">
                      {activePhoto.figure}
                    </span>
                    <button
                      onClick={() => setLightboxIdx(null)}
                      aria-label="Close lightbox"
                      className="w-9 h-9 rounded-xl border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/60">
                      {activePhoto.category} · {activePhoto.location}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold leading-tight">
                      {activePhoto.title}
                    </h3>
                    <p className="text-sm text-white/75 leading-relaxed pt-1">
                      {activePhoto.caption}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <span className="font-mono-tech text-xs text-white/50">
                    {(lightboxIdx ?? 0) + 1} / {photos.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        setLightboxIdx((prev) =>
                          prev === null
                            ? null
                            : (prev - 1 + photos.length) % photos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="w-9 h-9 rounded-xl border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        setLightboxIdx((prev) =>
                          prev === null ? null : (prev + 1) % photos.length
                        )
                      }
                      aria-label="Next photo"
                      className="w-9 h-9 rounded-xl border border-white/15 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
