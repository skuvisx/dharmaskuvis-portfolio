"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/components/ThemeProvider";

export interface CatalogScrollState {
  progress: number;
  activeChapter: number;
  exploded: boolean;
}

interface MonolithCanvasProps {
  mode: "hero" | "catalog";
  scrollStateRef?: React.MutableRefObject<CatalogScrollState>;
  activeChapter?: number;
  exploded?: boolean;
}

const CHAPTER_ACCENTS = ["#4F80FF", "#10B981", "#F59E0B", "#A855F7"];

function MonolithAssembly({
  mode,
  scrollStateRef,
  activeChapter = 0,
  exploded = false,
  isLight,
}: {
  mode: "hero" | "catalog";
  scrollStateRef?: React.MutableRefObject<CatalogScrollState>;
  activeChapter?: number;
  exploded?: boolean;
  isLight: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const glassLayerRef = useRef<THREE.Group>(null);
  const coreLayerRef = useRef<THREE.Group>(null);
  const shieldRingOuterRef = useRef<THREE.Mesh>(null);
  const shieldRingInnerRef = useRef<THREE.Mesh>(null);
  const baseLayerRef = useRef<THREE.Group>(null);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const smoothProgress = useRef(0);
  const smoothExplode = useRef(0);

  const accentColors = useMemo(
    () => CHAPTER_ACCENTS.map((hex) => new THREE.Color(hex)),
    []
  );
  const targetColor = useMemo(() => new THREE.Color(CHAPTER_ACCENTS[0]), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    const progress =
      mode === "catalog" && scrollStateRef
        ? scrollStateRef.current.progress
        : 0;
    const isExploded =
      mode === "catalog" && scrollStateRef
        ? scrollStateRef.current.exploded
        : exploded;
    const chapter =
      mode === "catalog" && scrollStateRef
        ? scrollStateRef.current.activeChapter
        : activeChapter;

    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      progress,
      1 - Math.exp(-dt * 6)
    );

    // Explode automatically peaks in the middle scroll chapters (02 & 03) or when user toggles Explode
    const autoExplode =
      mode === "catalog"
        ? Math.sin(smoothProgress.current * Math.PI) * 1.05
        : 0.12;
    const desiredExplode = isExploded ? 1.15 : autoExplode;
    smoothExplode.current = THREE.MathUtils.lerp(
      smoothExplode.current,
      desiredExplode,
      1 - Math.exp(-dt * 5.5)
    );

    const ex = smoothExplode.current;
    const p = smoothProgress.current;

    if (rootRef.current) {
      if (mode === "hero") {
        // Tactile flagship device showcase with pointer parallax
        const targetRotY = state.pointer.x * 0.42 + t * 0.22;
        const targetRotX = -state.pointer.y * 0.25 + Math.sin(t * 0.7) * 0.08 + 0.14;
        const targetRotZ = -0.14 + state.pointer.x * 0.06;

        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          1 - Math.exp(-dt * 4)
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          1 - Math.exp(-dt * 4)
        );
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          targetRotZ,
          1 - Math.exp(-dt * 4)
        );
      } else {
        // Full 360+ degree product-catalog scroll choreography
        const targetRotY = p * Math.PI * 2.35 + state.pointer.x * 0.2 + 0.35;
        const targetRotX =
          0.22 + Math.sin(p * Math.PI * 2) * 0.28 - state.pointer.y * 0.14;
        const targetRotZ = -0.18 + Math.cos(p * Math.PI * 1.5) * 0.16;

        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetRotY,
          1 - Math.exp(-dt * 6)
        );
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetRotX,
          1 - Math.exp(-dt * 6)
        );
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          targetRotZ,
          1 - Math.exp(-dt * 6)
        );
      }
    }

    // Exploded hardware layers along Z-axis (like flagship smartphone teardown catalog)
    if (glassLayerRef.current) {
      glassLayerRef.current.position.z = 0.24 + ex * 0.72;
    }
    if (coreLayerRef.current) {
      coreLayerRef.current.position.z = ex * 0.12;
    }
    if (baseLayerRef.current) {
      baseLayerRef.current.position.z = -0.24 - ex * 0.62;
    }

    // Rotating Cybersecurity Gyroscope Rings (accentuated on chapter 03 / index 2)
    const shieldScale =
      mode === "catalog" && chapter === 2
        ? 1.18
        : mode === "catalog"
        ? 0.92 + ex * 0.14
        : 0.94;

    if (shieldRingOuterRef.current) {
      shieldRingOuterRef.current.rotation.z = t * 0.45 + p * 4;
      shieldRingOuterRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.6) * 0.22;
      shieldRingOuterRef.current.scale.lerp(
        new THREE.Vector3(shieldScale, shieldScale, shieldScale),
        1 - Math.exp(-dt * 5)
      );
    }
    if (shieldRingInnerRef.current) {
      shieldRingInnerRef.current.rotation.y = -t * 0.65 - p * 5;
      shieldRingInnerRef.current.rotation.x = Math.cos(t * 0.5) * 0.3;
      shieldRingInnerRef.current.scale.lerp(
        new THREE.Vector3(shieldScale, shieldScale, shieldScale),
        1 - Math.exp(-dt * 5)
      );
    }

    // Smoothly shift accent telemetry strip color by active chapter
    const safeIdx = Math.max(0, Math.min(accentColors.length - 1, chapter));
    targetColor.copy(accentColors[safeIdx]);
    if (accentMatRef.current) {
      accentMatRef.current.color.lerp(targetColor, 1 - Math.exp(-dt * 5));
      accentMatRef.current.emissive.lerp(targetColor, 1 - Math.exp(-dt * 5));
    }
  });

  const frameColor = isLight ? "#c9c4ba" : "#242834";
  const chassisDark = isLight ? "#222630" : "#11131a";
  const plateColor = isLight ? "#191c24" : "#171a24";

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.28}>
      <group ref={rootRef} scale={mode === "hero" ? 1.04 : 1.08}>
        {/* LAYER 1: FRONT SAPPHIRE GLASS UI PLATE */}
        <group ref={glassLayerRef} position={[0, 0, 0.24]}>
          <RoundedBox args={[1.64, 2.74, 0.08]} radius={0.14} smoothness={4}>
            <meshPhysicalMaterial
              color={isLight ? "#eef2ff" : "#182032"}
              transmission={0.58}
              opacity={0.92}
              transparent
              roughness={0.08}
              metalness={0.15}
              ior={1.48}
              thickness={0.4}
              clearcoat={1}
              clearcoatRoughness={0.06}
            />
          </RoundedBox>

          {/* Editorial bezel accent strip */}
          <mesh position={[0, 1.12, 0.052]}>
            <boxGeometry args={[0.52, 0.055, 0.015]} />
            <meshStandardMaterial
              ref={accentMatRef}
              color="#4F80FF"
              emissive="#4F80FF"
              emissiveIntensity={1.6}
              roughness={0.2}
            />
          </mesh>

          {/* Minimal UI wireframe bars etched onto front glass */}
          <mesh position={[-0.26, 0.42, 0.05]}>
            <boxGeometry args={[0.78, 0.035, 0.01]} />
            <meshStandardMaterial color="#e5e7eb" metalness={0.6} roughness={0.25} />
          </mesh>
          <mesh position={[-0.4, 0.24, 0.05]}>
            <boxGeometry args={[0.5, 0.024, 0.01]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.4} roughness={0.4} />
          </mesh>
          {/* Micro bento grid blocks on glass */}
          <RoundedBox args={[0.62, 0.56, 0.015]} radius={0.04} position={[-0.34, -0.32, 0.048]}>
            <meshStandardMaterial color={chassisDark} metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <RoundedBox args={[0.62, 0.56, 0.015]} radius={0.04} position={[0.34, -0.32, 0.048]}>
            <meshStandardMaterial color={chassisDark} metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <RoundedBox args={[1.3, 0.34, 0.015]} radius={0.04} position={[0, -0.88, 0.048]}>
            <meshStandardMaterial color={chassisDark} metalness={0.7} roughness={0.25} />
          </RoundedBox>
        </group>

        {/* LAYER 2: MACHINED TITANIUM CHASSIS & FULL-STACK LOGIC CORE */}
        <group ref={coreLayerRef} position={[0, 0, 0]}>
          {/* Outer Titanium Unibody Frame */}
          <RoundedBox args={[1.76, 2.86, 0.18]} radius={0.18} smoothness={4}>
            <meshStandardMaterial
              color={frameColor}
              metalness={0.92}
              roughness={0.2}
            />
          </RoundedBox>

          {/* Recessed Dark Silicon Wafer Core */}
          <RoundedBox args={[1.44, 2.46, 0.2]} radius={0.1} smoothness={4}>
            <meshStandardMaterial
              color={chassisDark}
              metalness={0.75}
              roughness={0.32}
            />
          </RoundedBox>

          {/* Central Processor Die ("SKUVISX CORE") */}
          <RoundedBox args={[0.72, 0.72, 0.26]} radius={0.06} smoothness={4} position={[0, 0.16, 0.02]}>
            <meshStandardMaterial
              color="#1e2433"
              metalness={0.95}
              roughness={0.14}
            />
          </RoundedBox>

          {/* Precision Die Accent Rim */}
          <mesh position={[0, 0.16, 0.155]}>
            <ringGeometry args={[0.2, 0.24, 32]} />
            <meshStandardMaterial
              color="#4F80FF"
              emissive="#4F80FF"
              emissiveIntensity={1.4}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Architectural Bus Trace Bars */}
          {[-0.44, -0.22, 0, 0.22, 0.44].map((xPos, i) => (
            <mesh key={i} position={[xPos, -0.68, 0.115]}>
              <boxGeometry args={[0.04, 0.56, 0.02]} />
              <meshStandardMaterial
                color={i === 2 ? "#4F80FF" : "#64748b"}
                emissive={i === 2 ? "#4F80FF" : "#000000"}
                emissiveIntensity={i === 2 ? 1.1 : 0}
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          ))}

          {/* Side Hardware Buttons (flagship phone silhouette detail) */}
          <RoundedBox args={[0.05, 0.44, 0.08]} radius={0.02} position={[0.9, 0.48, 0]}>
            <meshStandardMaterial color={frameColor} metalness={0.95} roughness={0.16} />
          </RoundedBox>
          <RoundedBox args={[0.05, 0.26, 0.08]} radius={0.02} position={[-0.9, 0.56, 0]}>
            <meshStandardMaterial color={frameColor} metalness={0.95} roughness={0.16} />
          </RoundedBox>
          <RoundedBox args={[0.05, 0.26, 0.08]} radius={0.02} position={[-0.9, 0.18, 0]}>
            <meshStandardMaterial color={frameColor} metalness={0.95} roughness={0.16} />
          </RoundedBox>
        </group>

        {/* LAYER 3: CYBERSECURITY LAYERED DEFENSE GYROSCOPE RINGS */}
        <mesh ref={shieldRingOuterRef} position={[0, 0, 0]}>
          <torusGeometry args={[1.68, 0.018, 16, 96]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.92}
            roughness={0.16}
          />
        </mesh>
        <mesh ref={shieldRingInnerRef} position={[0, 0, 0]}>
          <torusGeometry args={[1.38, 0.014, 16, 72]} />
          <meshStandardMaterial
            color="#4F80FF"
            emissive="#4F80FF"
            emissiveIntensity={0.85}
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* LAYER 4: DATA & ENTERPRISE ARCHITECTURE TITANIUM BACKPLATE */}
        <group ref={baseLayerRef} position={[0, 0, -0.24]}>
          <RoundedBox args={[1.66, 2.76, 0.09]} radius={0.15} smoothness={4}>
            <meshStandardMaterial
              color={plateColor}
              metalness={0.86}
              roughness={0.26}
            />
          </RoundedBox>

          {/* Precision Camera/Sensor Array Module on Backplate (catalog signature!) */}
          <RoundedBox args={[0.76, 0.76, 0.08]} radius={0.12} smoothness={4} position={[-0.32, 0.82, -0.07]}>
            <meshStandardMaterial color={frameColor} metalness={0.92} roughness={0.18} />
          </RoundedBox>
          {[
            [-0.48, 0.98],
            [-0.16, 0.98],
            [-0.48, 0.66],
          ].map(([cx, cy], idx) => (
            <mesh key={idx} position={[cx, cy, -0.115]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.115, 0.115, 0.04, 28]} />
              <meshPhysicalMaterial
                color="#090d16"
                metalness={0.9}
                roughness={0.05}
                clearcoat={1}
              />
            </mesh>
          ))}
          {/* Subtle Telemetry Ring on Backplate */}
          <mesh position={[0, -0.22, -0.055]} rotation={[0, Math.PI, 0]}>
            <ringGeometry args={[0.38, 0.42, 48]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.22} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticMonolithFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="relative w-44 h-72 rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl flex flex-col justify-between p-5">
        <div className="w-16 h-1.5 rounded-full bg-[var(--accent)] mx-auto" />
        <div className="text-center space-y-1">
          <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[var(--text-muted)]">
            SKUVISX // 3D CORE
          </p>
          <p className="text-xs font-medium">Modular Architecture</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-12 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]" />
          <div className="h-12 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]" />
        </div>
      </div>
    </div>
  );
}

export function MonolithCanvas({
  mode,
  scrollStateRef,
  activeChapter = 0,
  exploded = false,
}: MonolithCanvasProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <StaticMonolithFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<StaticMonolithFallback />}>
      <div className="w-full h-full relative">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, mode === "hero" ? 5.6 : 5.9], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <ambientLight intensity={theme === "light" ? 0.9 : 0.45} />
          <directionalLight position={[5, 6, 5]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-5, -3, -4]} intensity={0.9} color="#7aa2ff" />
          <pointLight position={[0, 3, 3]} intensity={0.7} color="#ffffff" />

          {/* Procedural Studio Softbox Environment (no external HDRI fetch) */}
          <Environment resolution={256}>
            <Lightformer
              form="rect"
              intensity={2.2}
              position={[0, 5, 3]}
              scale={[8, 2, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[-6, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[6, 4, 1]}
              color="#8ab4ff"
            />
            <Lightformer
              form="rect"
              intensity={1.2}
              position={[6, -1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[6, 4, 1]}
              color="#f3efe6"
            />
          </Environment>

          <MonolithAssembly
            mode={mode}
            scrollStateRef={scrollStateRef}
            activeChapter={activeChapter}
            exploded={exploded}
            isLight={theme === "light"}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
