"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import * as THREE from "three";

/**
 * Procedural studio environment: a gradient dome plus two bright panels, baked
 * once with PMREM. Chrome needs something to reflect, and this needs no HDR file.
 */
export function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 256;
    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const gradient = context.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.34, "#e9dafa");
    gradient.addColorStop(0.52, "#c4a7e7");
    gradient.addColorStop(0.7, "#6d28d9");
    gradient.addColorStop(1, "#190a2b");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 8, 256);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;

    const envScene = new THREE.Scene();
    const domeGeometry = new THREE.SphereGeometry(20, 32, 32);
    const domeMaterial = new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
    envScene.add(new THREE.Mesh(domeGeometry, domeMaterial));

    const keyGeometry = new THREE.PlaneGeometry(16, 8);
    const keyMaterial = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    const key = new THREE.Mesh(keyGeometry, keyMaterial);
    key.position.set(-6, 7, 6);
    key.lookAt(0, 0, 0);
    envScene.add(key);

    const rimGeometry = new THREE.PlaneGeometry(10, 10);
    const rimMaterial = new THREE.MeshBasicMaterial({ color: "#c084fc" });
    const rim = new THREE.Mesh(rimGeometry, rimMaterial);
    rim.position.set(8, 1, -5);
    rim.lookAt(0, 0, 0);
    envScene.add(rim);

    const generator = new THREE.PMREMGenerator(gl);
    const target = generator.fromScene(envScene, 0.03);
    scene.environment = target.texture;

    return () => {
      scene.environment = null;
      target.dispose();
      generator.dispose();
      domeGeometry.dispose();
      domeMaterial.dispose();
      keyGeometry.dispose();
      keyMaterial.dispose();
      rimGeometry.dispose();
      rimMaterial.dispose();
      texture.dispose();
    };
  }, [gl, scene]);

  return null;
}
