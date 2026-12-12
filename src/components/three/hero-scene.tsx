"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { StudioEnvironment } from "@/components/three/studio-environment";
import { useElementScrollProgress } from "@/components/three/scene-hooks";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type HeroSceneProps = {
  active: boolean;
  reduced: boolean;
  compact: boolean;
};

const discVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const discFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p) * 2.0;
    if (r > 1.0) discard;

    float angle = atan(p.y, p.x);
    // Holographic sheen: three offset cosine waves read as a thin-film rainbow.
    vec3 rainbow = 0.5 + 0.5 * cos(uTime * 0.22 + angle * 1.3 + vec3(0.0, 2.1, 4.2));
    rainbow = mix(vec3(0.49, 0.23, 0.93), rainbow, 0.62);

    float rings = pow(0.5 + 0.5 * sin(r * 30.0 - uTime * 0.8), 8.0);
    float rim = 1.0 - smoothstep(0.72, 1.0, r);
    float core = 1.0 - smoothstep(0.0, 0.42, r);
    float alpha = (rings * 0.14 + core * 0.2) * rim;

    gl_FragColor = vec4(rainbow * (0.65 + rings * 1.1), alpha);
  }
`;

const glowFragment = /* glsl */ `
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    float r = length(vUv - 0.5) * 2.0;
    if (r > 1.0) discard;
    float alpha = pow(1.0 - r, 2.4) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function HoloDisc({ reduced }: { reduced: boolean }) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: discVertex,
        fragmentShader: discFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  useFrame(({ clock }) => {
    if (!reduced) {
      material.uniforms.uTime.value = clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -1.1]} scale={2.3} material={material}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

/** Soft contact shadow that grounds the sculpture without shadow maps. */
function ContactGlow() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color("#5b21b6") },
          uOpacity: { value: 0.26 },
        },
        vertexShader: discVertex,
        fragmentShader: glowFragment,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.85, 0]} scale={[4.4, 2.6, 1]} material={material}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

function ChromeBody({ reduced }: { reduced: boolean }) {
  const ring = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (reduced || !ring.current) {
      return;
    }
    ring.current.rotation.z += Math.min(delta, 0.05) * 0.16;
  });

  return (
    <group>
      {/* Core sphere: polished chrome, reflections come from the studio environment. */}
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          color="#f4e9fb"
          metalness={1}
          roughness={0.055}
          envMapIntensity={1.45}
        />
      </mesh>

      {/* Outer gyro ring. */}
      <mesh ref={ring} rotation={[1.15, 0.18, 0.36]}>
        <torusGeometry args={[1.48, 0.075, 40, 200]} />
        <meshStandardMaterial
          color="#faf4ff"
          metalness={1}
          roughness={0.12}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Thin holographic tracer ring. */}
      <mesh rotation={[-0.92, 0.52, 0.12]} scale={1.1}>
        <torusGeometry args={[1.48, 0.014, 8, 200]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.62} />
      </mesh>

      {/* Collar: a flat chrome band that catches a hard specular line. */}
      <mesh rotation={[Math.PI / 2.06, 0, 0]} position={[0, 0.06, 0]}>
        <cylinderGeometry args={[1.16, 1.16, 0.045, 96, 1, true]} />
        <meshStandardMaterial
          color="#dccde6"
          metalness={1}
          roughness={0.2}
          envMapIntensity={1.2}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function OrbitBeads({ compact, reduced }: { compact: boolean; reduced: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const count = compact ? 12 : 22;

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) {
      return;
    }
    const dummy = new THREE.Object3D();
    for (let index = 0; index < count; index += 1) {
      const angle = (index / count) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * 1.68, Math.sin(angle * 2) * 0.14, Math.sin(angle) * 0.9);
      dummy.scale.setScalar(0.6 + (index % 3) * 0.22);
      // Voxel beads: chrome cubes, each turned a little differently.
      dummy.rotation.set(angle * 0.9, angle * 1.6, angle * 0.5);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count]);

  useFrame((_, delta) => {
    if (reduced || !group.current) {
      return;
    }
    group.current.rotation.y += Math.min(delta, 0.05) * 0.08;
  });

  return (
    <group ref={group} rotation={[0.3, 0, 0.2]}>
      <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry args={[0.085, 0.085, 0.085]} />
        <meshStandardMaterial color="#f7faff" metalness={1} roughness={0.1} envMapIntensity={1.6} />
      </instancedMesh>
    </group>
  );
}

function Sigil({ reduced, compact }: { reduced: boolean; compact: boolean }) {
  const parallax = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);
  const scroll = useElementScrollProgress("#home");
  const entered = useRef(0);

  useFrame((state, delta) => {
    const damping = Math.min(delta, 0.05);
    const parallaxGroup = parallax.current;
    const spinnerGroup = spinner.current;
    if (!parallaxGroup || !spinnerGroup) {
      return;
    }

    entered.current = THREE.MathUtils.damp(entered.current, 1, 3.2, damping);
    const scrollValue = scroll.current;

    if (reduced) {
      spinnerGroup.scale.setScalar(1);
      return;
    }

    parallaxGroup.rotation.y = THREE.MathUtils.damp(
      parallaxGroup.rotation.y,
      state.pointer.x * 0.26 - scrollValue * 0.18,
      2.4,
      damping,
    );
    parallaxGroup.rotation.x = THREE.MathUtils.damp(
      parallaxGroup.rotation.x,
      -state.pointer.y * 0.16 + scrollValue * 0.3,
      2.4,
      damping,
    );
    parallaxGroup.position.y = Math.sin(state.clock.elapsedTime * 0.52) * 0.05 - scrollValue * 0.55;

    spinnerGroup.rotation.y += damping * 0.1;
    spinnerGroup.rotation.z = Math.sin(state.clock.elapsedTime * 0.23) * 0.035;
    spinnerGroup.scale.setScalar((0.82 + entered.current * 0.18) * (1 - scrollValue * 0.1));
  });

  return (
    <group ref={parallax}>
      <group ref={spinner}>
        <ChromeBody reduced={reduced || compact} />
        <OrbitBeads compact={compact} reduced={reduced} />
        <HoloDisc reduced={reduced} />
        <ContactGlow />
      </group>
    </group>
  );
}

export default function HeroScene({ active, reduced, compact }: HeroSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={compact ? [1, 1.35] : [1, 1.7]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0, compact ? 6.4 : 5.6], fov: compact ? 46 : 38 }}
      gl={{ antialias: !compact, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <StudioEnvironment />

      <ambientLight intensity={0.2} />
      <directionalLight position={[4, 6, 6]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-5, -2, 3]} intensity={1.1} color="#c084fc" />

      <Sigil reduced={reduced} compact={compact} />
    </Canvas>
  );
}
