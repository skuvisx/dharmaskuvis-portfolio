"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export type PortraitLensMode = "barista" | "stage" | "street";

interface Portrait3DStageProps {
  primarySrc: string;
  baristaSrc: string;
  stageSrc: string;
  streetSrc: string;
  alt: string;
}

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  radius: number;
}

const PERSONA_META: Record<
  PortraitLensMode,
  { label: string; hint: string; focusY: number }
> = {
  barista: {
    label: "Barista Side",
    hint: "Peeking behind the bar at Kopi Konnichiwa",
    focusY: 0.2,
  },
  stage: {
    label: "Stage Speaker",
    hint: "Public speaking & leadership in batik",
    focusY: 0.16,
  },
  street: {
    label: "Street Editorial",
    hint: "0.5x creative direction & visual mood",
    focusY: 0.45,
  },
};

export function Portrait3DStage({
  primarySrc,
  baristaSrc,
  stageSrc,
  streetSrc,
  alt,
}: Portrait3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Record<PortraitLensMode, HTMLImageElement | null>>({
    barista: null,
    stage: null,
    street: null,
  });
  const trailRef = useRef<TrailPoint[]>([]);
  const isInteractingRef = useRef(false);
  const modeRef = useRef<PortraitLensMode>("barista");

  const [mode, setMode] = useState<PortraitLensMode>("barista");
  const [hasInteracted, setHasInteracted] = useState(false);

  // Smooth spring-damped 3D perspective tilt values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), {
    stiffness: 160,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), {
    stiffness: 160,
    damping: 24,
  });

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  // Preload all 3 real persona photos for instant zero-lag brush reveal
  useEffect(() => {
    const entries: [PortraitLensMode, string][] = [
      ["barista", baristaSrc],
      ["stage", stageSrc],
      ["street", streetSrc],
    ];
    entries.forEach(([key, src]) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = src;
      img.onload = () => {
        imagesRef.current[key] = img;
      };
    });
  }, [baristaSrc, stageSrc, streetSrc]);

  const drawCoverFocused = (
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    w: number,
    h: number,
    focusY: number
  ) => {
    const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
    const boxRatio = w / Math.max(h, 1);
    let drawW = w;
    let drawH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (boxRatio > imgRatio) {
      drawW = w;
      drawH = w / imgRatio;
      offsetY = (h - drawH) * focusY;
    } else {
      drawH = h;
      drawW = h * imgRatio;
      offsetX = (w - drawW) / 2;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Real-time 60fps fluid brush ("usap") reveal loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const offscreen = document.createElement("canvas");
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;

    const render = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const trail = trailRef.current;
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age += isInteractingRef.current ? 0.011 : 0.018;
        if (trail[i].age >= 1) {
          trail.splice(i, 1);
        }
      }

      const activeMode = modeRef.current;
      const personaImg = imagesRef.current[activeMode];

      if (trail.length > 0 && personaImg && w > 0 && h > 0) {
        offCtx.clearRect(0, 0, w, h);
        offCtx.globalCompositeOperation = "source-over";

        // 1. Paint soft fluid brush trail into offscreen mask
        for (let i = 0; i < trail.length; i++) {
          const pt = trail[i];
          const alpha = Math.pow(1 - pt.age, 1.35);
          const r = pt.radius * (0.9 + pt.age * 0.35);
          const grad = offCtx.createRadialGradient(
            pt.x,
            pt.y,
            r * 0.18,
            pt.x,
            pt.y,
            r
          );
          grad.addColorStop(0, `rgba(255,255,255,${alpha})`);
          grad.addColorStop(0.62, `rgba(255,255,255,${alpha * 0.78})`);
          grad.addColorStop(1, "rgba(255,255,255,0)");
          offCtx.fillStyle = grad;
          offCtx.beginPath();
          offCtx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
          offCtx.fill();
        }

        // 2. Reveal the chosen real persona photo inside the brushed area
        offCtx.globalCompositeOperation = "source-in";
        offCtx.save();
        offCtx.filter = "contrast(105%) saturate(108%)";
        drawCoverFocused(
          offCtx,
          personaImg,
          w,
          h,
          PERSONA_META[activeMode].focusY
        );
        offCtx.restore();

        // 3. Draw composited brush reveal onto canvas
        ctx.drawImage(offscreen, 0, 0, w, h);

        // 4. Subtle crisp lens outline at latest pointer position
        const latest = trail[trail.length - 1];
        if (latest && latest.age < 0.32) {
          ctx.save();
          ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.arc(latest.x, latest.y, latest.radius * 0.76, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const nx = x / Math.max(rect.width, 1) - 0.5;
      const ny = y / Math.max(rect.height, 1) - 0.5;

      mouseX.set(nx);
      mouseY.set(ny);
      isInteractingRef.current = true;
      if (!hasInteracted) setHasInteracted(true);

      const radius = Math.min(rect.width, rect.height) * 0.27;
      trailRef.current.push({ x, y, age: 0, radius });
      if (trailRef.current.length > 42) {
        trailRef.current.shift();
      }
    },
    [hasInteracted, mouseX, mouseY]
  );

  const handleLeave = useCallback(() => {
    isInteractingRef.current = false;
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
      >
        {/* Top Minimal Caption */}
        <div className="flex items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]/85">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] truncate">
            {hasInteracted
              ? PERSONA_META[mode].hint
              : "Hover or Swipe Portrait to Reveal"}
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--accent)] shrink-0">
            Interactive 3D
          </span>
        </div>

        {/* Large Prominent Portrait Viewport */}
        <div
          ref={containerRef}
          onPointerMove={(e) => handlePointer(e.clientX, e.clientY)}
          onPointerDown={(e) => handlePointer(e.clientX, e.clientY)}
          onPointerLeave={handleLeave}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              handlePointer(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onTouchEnd={handleLeave}
          className="relative w-full h-[380px] sm:h-[480px] lg:h-[530px] bg-[#dedad2] overflow-hidden select-none cursor-crosshair"
        >
          {/* Instant-Load Crisp High-Res Formal Portrait */}
          <img
            src={primarySrc}
            alt={alt}
            draggable={false}
            className="w-full h-full object-cover object-[50%_34%] pointer-events-none"
          />

          {/* Fluid Interactive Brush Reveal Canvas ("Usap" Layer) */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Subtle Dynamic 3D Specular Rim Glaze */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-35 mix-blend-soft-light"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([gx, gy]) =>
                  `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.65), transparent 55%)`
              ),
            }}
          />

          {/* Bottom Scrim & Floating 3D Identity Plate */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div
            style={{ transform: "translateZ(26px)" }}
            className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2"
          >
            <div className="px-3 py-2 rounded-xl bg-black/65 backdrop-blur-md border border-white/15 text-white max-w-full">
              <p className="text-xs font-semibold leading-tight truncate">
                Putra Dharma Prajna Adhitthana Bun
              </p>
              <p className="font-mono-tech text-[10px] text-white/80 mt-0.5 truncate">
                Dharma · 温志量 (Wēn Zhì Liàng)
              </p>
            </div>
          </div>
        </div>

        {/* 3 Real Persona Reveal Switcher */}
        <div className="grid grid-cols-3 border-t border-[var(--border)] bg-[var(--bg)]/80">
          {(["barista", "stage", "street"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`py-2.5 px-1.5 font-mono-tech text-[10px] sm:text-[11px] border-r last:border-r-0 border-[var(--border)] transition-colors cursor-pointer truncate ${
                mode === id
                  ? "bg-[var(--accent-soft)] text-[var(--accent)] font-semibold"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {PERSONA_META[id].label}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
