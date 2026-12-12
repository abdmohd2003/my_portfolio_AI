"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { SKILL_LOGOS } from "@/components/three/skill-logos";
import { skillGroups } from "@/content/portfolio";

type SkillNode = {
  label: string;
  group: string;
  position: [number, number, number];
  size: number;
  phase: number;
  speed: number;
  amplitude: number;
};

type SkillsSceneProps = {
  active: boolean;
  reduced: boolean;
  compact: boolean;
  dark: boolean;
  onHover: (label: string | null) => void;
};

/** Deterministic pseudo-random so the field is identical on every load. */
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

const FIELD = { x: 6.2, y: 1.45, z: 1.4 };
const COLUMNS = 12;
const BADGE = 128;
const INK_LIGHT = "#4c1d95";
const INK_DARK = "#c4a7e7";

/**
 * Free-floating field of brand marks. Only skills that have a logo are placed,
 * so every badge reads as a real mark. Each mark gets a random spot inside its
 * own cell of a loose grid, so the field stays even without looking ordered.
 */
function buildField(): SkillNode[] {
  const random = seeded(20260101);
  const entries: { label: string; group: string }[] = [];

  skillGroups.forEach((group) => {
    group.items.forEach((item) => {
      if (SKILL_LOGOS[item]) {
        entries.push({ label: item, group: group.title });
      }
    });
  });

  // Shuffle so the groups mix across the field.
  for (let index = entries.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [entries[index], entries[swap]] = [entries[swap], entries[index]];
  }

  const rows = Math.max(1, Math.ceil(entries.length / COLUMNS));
  const cellW = (FIELD.x * 2) / COLUMNS;
  const cellH = (FIELD.y * 2) / rows;

  return entries.map((entry, index) => {
    const column = index % COLUMNS;
    const row = Math.floor(index / COLUMNS);

    return {
      ...entry,
      position: [
        -FIELD.x + (column + 0.5) * cellW + (random() - 0.5) * cellW * 0.6,
        -FIELD.y + (row + 0.5) * cellH + (random() - 0.5) * cellH * 0.44,
        (random() * 2 - 1) * FIELD.z,
      ],
      size: 0.72 + random() * 0.12,
      phase: random() * Math.PI * 2,
      speed: 0.14 + random() * 0.2,
      amplitude: 0.08 + random() * 0.12,
    };
  });
}

/** Draws one brand mark on a transparent canvas. No disc, no ring. */
function makeLogo(path: string, dark: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = BADGE;
  canvas.height = BADGE;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return null;
  }

  const scale = (BADGE * 0.9) / 24;
  ctx.translate((BADGE - 24 * scale) / 2, (BADGE - 24 * scale) / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = dark ? INK_DARK : INK_LIGHT;
  ctx.fill(new Path2D(path));

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Node({
  node,
  active,
  reduced,
  dark,
  onHover,
}: {
  node: SkillNode;
  active: boolean;
  reduced: boolean;
  dark: boolean;
  onHover: (label: string | null) => void;
}) {
  const ref = useRef<THREE.Sprite>(null);
  const base = useMemo(() => new THREE.Vector3(...node.position), [node.position]);
  const texture = useMemo(() => {
    const path = SKILL_LOGOS[node.label];
    return path ? makeLogo(path, dark) : null;
  }, [node.label, dark]);

  useEffect(() => () => texture?.dispose(), [texture]);

  useFrame((state, delta) => {
    if (!ref.current) {
      return;
    }

    const step = Math.min(delta, 0.05);

    if (!reduced) {
      const time = state.clock.elapsedTime;
      ref.current.position.set(
        base.x + Math.sin(time * node.speed + node.phase) * node.amplitude,
        base.y + Math.cos(time * node.speed * 0.82 + node.phase) * node.amplitude * 0.8,
        base.z + Math.sin(time * node.speed * 0.64 + node.phase * 1.7) * node.amplitude * 0.6,
      );
    }

    const target = node.size * (active ? 1.4 : 1);
    const next = THREE.MathUtils.damp(ref.current.scale.x, target, 9, step);
    ref.current.scale.setScalar(next);
  });

  if (!texture) {
    return null;
  }

  return (
    <sprite
      ref={ref}
      position={node.position}
      scale={node.size}
      onPointerOver={(event) => {
        event.stopPropagation();
        onHover(node.label);
        document.body.style.cursor = "crosshair";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
    >
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

function FieldBody({ reduced, compact, dark, onHover }: Omit<SkillsSceneProps, "active">) {
  const group = useRef<THREE.Group>(null);
  const nodes = useMemo(() => buildField(), []);
  const [hovered, setHovered] = useState<number | null>(null);

  const handleHover = (index: number) => (label: string | null) => {
    setHovered(label ? index : null);
    onHover(label);
  };

  useFrame((state, delta) => {
    if (reduced || !group.current) {
      return;
    }
    const damping = Math.min(delta, 0.05);
    // A slow sway keeps the field readable; a full spin would flatten it.
    group.current.rotation.y = 0.1 + Math.sin(state.clock.elapsedTime * 0.16) * 0.16 + state.pointer.x * 0.07;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.06;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -state.pointer.y * 0.12,
      2,
      damping,
    );
  });

  return (
    <group ref={group} scale={compact ? 0.82 : 1}>
      {nodes.map((node, index) => (
        <Node
          key={`${node.group}-${node.label}`}
          node={node}
          active={hovered === index}
          reduced={reduced}
          dark={dark}
          onHover={handleHover(index)}
        />
      ))}
    </group>
  );
}

export default function SkillsScene({ active, reduced, compact, dark, onHover }: SkillsSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={compact ? [1, 1.3] : [1, 1.6]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0.2, compact ? 9.5 : 6.2], fov: compact ? 46 : 48 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <FieldBody reduced={reduced} compact={compact} dark={dark} onHover={onHover} />
    </Canvas>
  );
}
