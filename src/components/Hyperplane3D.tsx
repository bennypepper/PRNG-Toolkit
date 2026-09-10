"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Hyperplane3DProps {
  numbers: number[] | null;
  modulus: number;
  algorithmName: string;
}

export const Hyperplane3D: React.FC<Hyperplane3DProps> = ({
  numbers,
  modulus,
  algorithmName
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const autoRotateRef = useRef<boolean>(true);

  // Sync ref with state so animation loop sees live updates immediately
  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const pointsMeshRef = useRef<THREE.Points | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const prevPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 320;
    const height = width; // 1:1 aspect ratio

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111214);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(2.5, 2.1, 2.5);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const group = new THREE.Group();
    scene.add(group);
    groupRef.current = group;

    // Unit Cube Wireframe
    const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
    const edges = new THREE.EdgesGeometry(boxGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x3a3f47,
      linewidth: 1
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    group.add(wireframe);

    // Inner coordinate axes
    const axesHelper = new THREE.AxesHelper(1.15);
    group.add(axesHelper);

    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // LIVE check using autoRotateRef
      if (autoRotateRef.current && groupRef.current && !isDraggingRef.current) {
        groupRef.current.rotation.y += 0.005;
        groupRef.current.rotation.x += 0.0015;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const w = mount.clientWidth;
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      renderer.setSize(w, w);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      boxGeometry.dispose();
      edges.dispose();
      lineMaterial.dispose();
    };
  }, []);

  // Update Points Geometry
  useEffect(() => {
    const group = groupRef.current;
    if (!group || !numbers || numbers.length < 3) return;

    if (pointsMeshRef.current) {
      group.remove(pointsMeshRef.current);
      pointsMeshRef.current.geometry.dispose();
      (pointsMeshRef.current.material as THREE.Material).dispose();
      pointsMeshRef.current = null;
    }

    const maxPoints = 5000;
    const totalPoints = Math.min(maxPoints, Math.floor(numbers.length / 3));
    const positions = new Float32Array(totalPoints * 3);
    const colors = new Float32Array(totalPoints * 3);

    const isFloat = modulus === 1;

    for (let i = 0; i < totalPoints; i++) {
      const idx = i * 3;
      const xVal = isFloat ? numbers[idx] : numbers[idx] / modulus;
      const yVal = isFloat ? numbers[idx + 1] : numbers[idx + 1] / modulus;
      const zVal = isFloat ? numbers[idx + 2] : numbers[idx + 2] / modulus;

      positions[idx] = (xVal - 0.5) * 2;
      positions[idx + 1] = (yVal - 0.5) * 2;
      positions[idx + 2] = (zVal - 0.5) * 2;

      // Clean monochromatic scientific point styling
      colors[idx] = 0.75 + xVal * 0.2;
      colors[idx + 1] = 0.8 + yVal * 0.15;
      colors[idx + 2] = 0.9;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });

    const points = new THREE.Points(geometry, material);
    group.add(points);
    pointsMeshRef.current = points;
  }, [numbers, modulus]);

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !groupRef.current) return;
    const deltaX = e.clientX - prevPointerRef.current.x;
    const deltaY = e.clientY - prevPointerRef.current.y;

    groupRef.current.rotation.y += deltaX * 0.008;
    groupRef.current.rotation.x += deltaY * 0.008;

    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const setMarsagliaAlignment = () => {
    if (!groupRef.current) return;
    groupRef.current.rotation.set(0.65, 0.78, 0.15);
    setAutoRotate(false);
  };

  const resetView = () => {
    if (!groupRef.current) return;
    groupRef.current.rotation.set(0, 0, 0);
  };

  return (
    <div>
      <div className="flex justify-between items-baseline mb-3.5">
        <div>
          <h3 className="text-[15px] font-semibold mb-1" style={{ color: "var(--ink)" }}>
            Kubus hiperplanar 3D
          </h3>
          <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
            Marsaglia lattice — plot triplet (Xₙ, Xₙ₊₁, Xₙ₊₂), Teorema Marsaglia (1968).
          </p>
        </div>

        <div className="flex gap-2 text-xs">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="border px-2 py-0.5 rounded cursor-pointer transition-colors bg-transparent"
            style={{
              borderColor: autoRotate ? "var(--accent)" : "var(--line-strong)",
              color: autoRotate ? "var(--accent)" : "var(--ink-soft)"
            }}
          >
            Auto-putar: {autoRotate ? "ON" : "OFF"}
          </button>
          <button
            onClick={setMarsagliaAlignment}
            className="border px-2 py-0.5 rounded cursor-pointer transition-colors bg-transparent"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)"
            }}
          >
            Sudut Marsaglia
          </button>
          <button
            onClick={resetView}
            className="border px-2 py-0.5 rounded cursor-pointer transition-colors bg-transparent"
            style={{
              borderColor: "var(--line-strong)",
              color: "var(--ink-soft)"
            }}
          >
            Reset
          </button>
        </div>
      </div>

      <div
        className="w-full aspect-square rounded overflow-hidden relative shadow-inner cursor-grab active:cursor-grabbing"
        style={{ background: "var(--canvas)" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="absolute top-3 left-3 text-[11px] pointer-events-none select-none" style={{ color: "rgba(255,255,255,0.55)" }}>
          Geser kursor untuk memutar sudut pandang
        </div>
        <div ref={mountRef} className="w-full h-full block" />
      </div>

      <p className="text-[13px] leading-relaxed mt-3.5" style={{ color: "var(--ink-soft)" }}>
        Generator modern seperti <i className="serif" style={{ color: "var(--ink)" }}>PCG32</i> dan <i className="serif" style={{ color: "var(--ink)" }}>MT19937</i> mengisi volume ruang secara seragam. Menguji <i className="serif" style={{ color: "var(--ink)" }}>RANDU</i> akan memperlihatkan seluruh titik terperangkap rapi hanya dalam 15 bidang datar paralel.
      </p>
    </div>
  );
};
