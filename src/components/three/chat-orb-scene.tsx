"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type ChatOrbSceneProps = {
  busy: boolean;
  reduced: boolean;
  /** Phones get a smaller canvas and no anti-aliasing on the small avatar. */
  compact?: boolean;
};

const orbVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vLocal;

  void main() {
    vLocal = position;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vView = -view.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * view;
  }
`;

const orbFragment = /* glsl */ `
  uniform float uTime;
  uniform float uBusy;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vLocal;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 view = normalize(vView);
    float fresnel = pow(1.0 - clamp(abs(dot(normal, view)), 0.0, 1.0), 2.2);

    float scan = smoothstep(0.86, 1.0, sin(vLocal.y * 7.0 + uTime * 2.2));
    float sweep = smoothstep(0.55, 1.0, sin(vLocal.x * 2.4 + vLocal.y * 3.0 - uTime * 1.4));

    vec3 deep = vec3(0.16, 0.06, 0.35);
    vec3 base = mix(deep, vec3(0.62, 0.4, 1.0), sweep * 0.6);
    vec3 color = base + vec3(0.78, 0.55, 1.0) * fresnel * 1.35;
    color += vec3(0.72, 0.55, 1.0) * scan * (0.35 + uBusy * 0.7);
    color += vec3(0.95, 0.92, 1.0) * pow(max(dot(normal, normalize(vec3(-0.4, 0.6, 0.7))), 0.0), 12.0) * 0.7;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function Orb({ busy, reduced, compact }: ChatOrbSceneProps) {
  const shell = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uBusy: { value: 0 } },
        vertexShader: orbVertex,
        fragmentShader: orbFragment,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, delta) => {
    const damping = Math.min(delta, 0.05);
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uBusy.value = THREE.MathUtils.damp(
      material.uniforms.uBusy.value,
      busy ? 1 : 0,
      4,
      damping,
    );
    if (reduced) {
      return;
    }
    if (shell.current) {
      shell.current.rotation.y += damping * (busy ? 1.5 : 0.55);
    }
    if (ring.current) {
      ring.current.rotation.z += damping * (busy ? 1.9 : 0.7);
      ring.current.scale.setScalar(1 + (busy ? Math.sin(state.clock.elapsedTime * 6) * 0.06 : 0));
    }
  });

  return (
    <group scale={1.55}>
      <mesh ref={shell} material={material}>
        <sphereGeometry args={[0.62, compact ? 24 : 32, compact ? 24 : 32]} />
      </mesh>
      <mesh ref={ring} rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[0.86, 0.018, 8, 64]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.85} />
      </mesh>
    </group>
  );
}

export default function ChatOrbScene({ busy, reduced, compact = false }: ChatOrbSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={compact ? [1, 1.5] : [1, 2]}
      frameloop={reduced ? "demand" : "always"}
      camera={{ position: [0, 0, 2.6], fov: 40 }}
      gl={{ antialias: !compact, alpha: true, powerPreference: "low-power" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <Orb busy={busy} reduced={reduced} compact={compact} />
    </Canvas>
  );
}
