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
  const [pointCount, setPointCount] = useState<number>(4000);

  // References for three.js objects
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
    const height = 320;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050811);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(2.4, 2.0, 2.4);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Group for rotatable content
    const group = new THREE.Group();
    scene.add(group);
    groupRef.current = group;

    // Unit Cube Wireframe
    const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
    const edges = new THREE.EdgesGeometry(boxGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x334155,
      linewidth: 1
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    group.add(wireframe);

    // Coordinate Axes inside the cube
    const axesHelper = new THREE.AxesHelper(1.2);
    group.add(axesHelper);

    // Animation Loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (autoRotate && groupRef.current && !isDraggingRef.current) {
        groupRef.current.rotation.y += 0.006;
        groupRef.current.rotation.x += 0.002;
      }

      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!mount || !renderer || !camera) return;
      const w = mount.clientWidth;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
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

  // Update Points Geometry when numbers change
  useEffect(() => {
    const group = groupRef.current;
    if (!group || !numbers || numbers.length < 3) return;

    // Remove existing points
    if (pointsMeshRef.current) {
      group.remove(pointsMeshRef.current);
      pointsMeshRef.current.geometry.dispose();
      (pointsMeshRef.current.material as THREE.Material).dispose();
      pointsMeshRef.current = null;
    }

    const totalPoints = Math.min(pointCount, Math.floor(numbers.length / 3));
    const positions = new Float32Array(totalPoints * 3);
    const colors = new Float32Array(totalPoints * 3);

    const isFloat = modulus === 1;

    for (let i = 0; i < totalPoints; i++) {
      const idx = i * 3;
      const xVal = isFloat ? numbers[idx] : numbers[idx] / modulus;
      const yVal = isFloat ? numbers[idx + 1] : numbers[idx + 1] / modulus;
      const zVal = isFloat ? numbers[idx + 2] : numbers[idx + 2] / modulus;

      // Map from [0, 1] to [-1, 1]
      const px = (xVal - 0.5) * 2;
      const py = (yVal - 0.5) * 2;
      const pz = (zVal - 0.5) * 2;

      positions[idx] = px;
      positions[idx + 1] = py;
      positions[idx + 2] = pz;

      // Color mapping: subtle gradient based on z-depth
      colors[idx] = 0.2 + xVal * 0.4;
      colors[idx + 1] = 0.5 + yVal * 0.4;
      colors[idx + 2] = 0.9;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.85
    });

    const points = new THREE.Points(geometry, material);
    group.add(points);
    pointsMeshRef.current = points;
  }, [numbers, modulus, pointCount]);

  // Pointer drag controls for smooth rotation
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !groupRef.current) return;
    const deltaX = e.clientX - prevPointerRef.current.x;
    const deltaY = e.clientY - prevPointerRef.current.y;

    groupRef.current.rotation.y += deltaX * 0.01;
    groupRef.current.rotation.x += deltaY * 0.01;

    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const setMarsagliaAlignment = () => {
    if (!groupRef.current) return;
    // Specific rotational angle where RANDU planes align into distinct parallel stripes
    groupRef.current.rotation.set(0.65, 0.78, 0.15);
    setAutoRotate(false);
  };

  const resetView = () => {
    if (!groupRef.current) return;
    groupRef.current.rotation.set(0, 0, 0);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-3 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white">
            Kubus Hiperplanar 3D (Marsaglia Lattice)
          </h3>
          <p className="text-xs text-slate-400">
            Plot triplet (X_n, X_n+1, X_n+2) untuk membuktikan Teorema Marsaglia (1968)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`rounded border px-2.5 py-1 text-xs font-mono transition-colors ${
              autoRotate
                ? "border-blue-500 bg-blue-500/20 text-blue-300"
                : "border-slate-700 bg-slate-800 text-slate-300"
            }`}
          >
            Auto-Rotate: {autoRotate ? "ON" : "OFF"}
          </button>
          <button
            onClick={setMarsagliaAlignment}
            className="rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-mono text-amber-300 hover:bg-amber-500/20"
          >
            Sudut Marsaglia
          </button>
          <button
            onClick={resetView}
            className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-xs font-mono text-slate-300 hover:text-white"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div
          ref={mountRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-full h-[320px] rounded-lg overflow-hidden border border-slate-800 bg-slate-950 cursor-grab active:cursor-grabbing relative"
        >
          <div className="absolute top-2 left-2 pointer-events-none rounded bg-slate-900/80 px-2 py-1 text-[11px] font-mono text-slate-400 border border-slate-800">
            Geser kursor mouse untuk memutar sudut pandang 3D
          </div>
        </div>

        <div className="mt-4 w-full rounded-lg bg-slate-950/60 border border-slate-800/80 p-3 text-xs text-slate-300">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-semibold text-blue-400">Efek Hiperplanar Marsaglia:</span>
            <span className="text-[11px] font-mono text-slate-400">{algorithmName}</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Pada tahun 1968, George Marsaglia mempublikasikan makalah legendaris <em>"Random Numbers Fall Mainly in the Planes"</em>.
            Jika Anda menguji <strong>RANDU</strong>, putar kubus atau klik tombol &quot;Sudut Marsaglia&quot;: seluruh titik akan terperangkap rapi hanya dalam <strong>15 bidang datar paralel</strong>.
            Sebaliknya, generator modern seperti <strong>PCG32</strong> atau <strong>MT19937</strong> mengisi volume ruang secara seragam.
          </p>
        </div>
      </div>
    </div>
  );
};
