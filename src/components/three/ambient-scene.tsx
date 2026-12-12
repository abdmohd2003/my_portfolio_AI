"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { useScrollProgress } from "@/components/three/scene-hooks";

type AmbientSceneProps = {
  active: boolean;
  reduced: boolean;
  compact: boolean;
};

type ScrollRef = RefObject<number>;

const gridVertex = /* glsl */ `
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vDepth = -view.z;
    gl_Position = projectionMatrix * view;
  }
`;

const gridFragment = /* glsl */ `
  uniform float uScroll;
  uniform vec3 uLine;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vec2 coord = (vUv - 0.5) * 140.0;
    coord.y -= uScroll * 28.0;

    vec2 width = max(fwidth(coord) * 1.15, vec2(0.0001));
    vec2 cell = abs(fract(coord - 0.5) - 0.5) / width;
    float line = 1.0 - min(min(cell.x, cell.y), 1.0);

    float far = 1.0 - smoothstep(12.0, 58.0, vDepth);
    float near = smoothstep(0.0, 7.0, vDepth);
    float alpha = line * far * near * 0.32;

    gl_FragColor = vec4(uLine, alpha);
  }
`;

const particleVertex = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uScroll;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.22 + aPhase) * 0.7 + uScroll * 1.6;

    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * (320.0 / max(-view.z, 0.1));
    gl_Position = projectionMatrix * view;
    vAlpha = smoothstep(55.0, 6.0, -view.z) * 0.75;
  }
`;

const particleFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function HorizonGrid({ reduced, progress }: { reduced: boolean; progress: ScrollRef }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uScroll: { value: 0 },
          uLine: { value: new THREE.Color("#7c3aed") },
        },
        vertexShader: gridVertex,
        fragmentShader: gridFragment,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((_, delta) => {
    if (reduced) {
      return;
    }
    material.uniforms.uScroll.value = THREE.MathUtils.damp(
      material.uniforms.uScroll.value,
      progress.current,
      3,
      Math.min(delta, 0.05),
    );
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, -6]} material={material}>
      <planeGeometry args={[140, 140]} />
    </mesh>
  );
}

function buildParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  // Deterministic pseudo-random keeps render pure and the field stable on reload.
  let seed = 9781;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let index = 0; index < count; index += 1) {
    positions[index * 3] = (random() - 0.5) * 34;
    positions[index * 3 + 1] = (random() - 0.5) * 16;
    positions[index * 3 + 2] = (random() - 0.5) * 16 - 2;
    sizes[index] = 0.5 + random() * 1.6;
    phases[index] = random() * Math.PI * 2;
  }

  const buffer = new THREE.BufferGeometry();
  buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  buffer.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  buffer.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

  return buffer;
}

function Drift({
  reduced,
  compact,
  progress,
}: {
  reduced: boolean;
  compact: boolean;
  progress: ScrollRef;
}) {
  const group = useRef<THREE.Group>(null);
  const count = compact ? 260 : 620;

  const { geometry, material } = useMemo(() => {
    const shader = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uColor: { value: new THREE.Color("#8b5cf6") },
      },
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry: buildParticles(count), material: shader };
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((state, delta) => {
    const damping = Math.min(delta, 0.05);
    if (!reduced) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
      material.uniforms.uScroll.value = THREE.MathUtils.damp(
        material.uniforms.uScroll.value,
        progress.current,
        3,
        damping,
      );
    }
    if (group.current && !reduced) {
      group.current.rotation.y += damping * 0.014;
      group.current.position.x = state.pointer.x * 0.5;
      group.current.position.y = -state.pointer.y * 0.3;
    }
  });

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}

export default function AmbientScene({ active, reduced, compact }: AmbientSceneProps) {
  const progress = useScrollProgress();

  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, compact ? 1.2 : 1.5]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 1.5, 6], fov: 52 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <HorizonGrid reduced={reduced} progress={progress} />
      <Drift reduced={reduced} compact={compact} progress={progress} />
    </Canvas>
  );
}
