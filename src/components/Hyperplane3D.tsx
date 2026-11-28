"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Translations } from "../lib/i18n/translations";

interface Hyperplane3DProps {
  numbers: number[] | null;
  modulus: number;
  t: Translations;
}

function checkWebGLSupport(): boolean {
  if (typeof document === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export const Hyperplane3D: React.FC<Hyperplane3DProps> = ({
  numbers,
  modulus,
  t
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [webglUnavailable] = useState<boolean>(() => !checkWebGLSupport());
  const autoRotateRef = useRef<boolean>(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const pointsMeshRef = useRef<THREE.Points | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const prevPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    if (webglUnavailable) return;
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 320;
    const height = width;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111214);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(2.5, 2.1, 2.5);
    camera.lookAt(0, 0, 0);

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);
    groupRef.current = group;

    const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
    const edges = new THREE.EdgesGeometry(boxGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x3a3f47,
      linewidth: 1
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    group.add(wireframe);

    const axesHelper = new THREE.AxesHelper(1.15);
    group.add(axesHelper);

    let animationId = 0;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      if (autoRotateRef.current && groupRef.current && !isDraggingRef.current) {
        groupRef.current.rotation.y += 0.005;
        groupRef.current.rotation.x += 0.0015;
      }

      renderer.render(scene, camera);
    };
    animate();

    const updateSize = () => {
      if (!mount) return;
      const w = mount.clientWidth;
      if (w <= 0) return;
      camera.aspect = 1;
      camera.updateProjectionMatrix();
      renderer.setSize(w, w);
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateSize) : null;
    resizeObserver?.observe(mount);
    window.addEventListener("resize", updateSize);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateSize);
      if (pointsMeshRef.current) {
        group.remove(pointsMeshRef.current);
        pointsMeshRef.current.geometry.dispose();
        (pointsMeshRef.current.material as THREE.Material).dispose();
        pointsMeshRef.current = null;
      }
      if (mount && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      axesHelper.dispose();
      renderer.dispose();
      boxGeometry.dispose();
      edges.dispose();
      lineMaterial.dispose();
      groupRef.current = null;
    };
  }, [webglUnavailable]);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || !numbers || numbers.length < 3) return;

    if (pointsMeshRef.current) {
      group.remove(pointsMeshRef.current);
      pointsMeshRef.current.geometry.dispose();
      (pointsMeshRef.current.material as THREE.Material).dispose();
      pointsMeshRef.current = null;
    }

    // Use overlapping consecutive triplets (X_i, X_{i+1}, X_{i+2}) so RANDU's 15 planes are vivid
    const maxPoints = 12000;
    const totalPoints = Math.min(maxPoints, numbers.length - 2);
    const positions = new Float32Array(totalPoints * 3);
    const colors = new Float32Array(totalPoints * 3);

    const safeMod = modulus > 0 ? modulus : 4294967296;
    const isFloat = safeMod === 1;

    for (let i = 0; i < totalPoints; i++) {
      const rawX = isFloat ? numbers[i] : numbers[i] / safeMod;
      const rawY = isFloat ? numbers[i + 1] : numbers[i + 1] / safeMod;
      const rawZ = isFloat ? numbers[i + 2] : numbers[i + 2] / safeMod;

      const xVal = Math.max(0, Math.min(1, rawX));
      const yVal = Math.max(0, Math.min(1, rawY));
      const zVal = Math.max(0, Math.min(1, rawZ));

      const p = i * 3;
      positions[p] = (xVal - 0.5) * 2;
      positions[p + 1] = (yVal - 0.5) * 2;
      positions[p + 2] = (zVal - 0.5) * 2;

      colors[p] = 0.72 + xVal * 0.22;
      colors[p + 1] = 0.78 + yVal * 0.16;
      colors[p + 2] = 0.92;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.026,
      vertexColors: true,
      transparent: true,
      opacity: 0.78
    });

    const points = new THREE.Points(geometry, material);
    group.add(points);
    pointsMeshRef.current = points;
  }, [numbers, modulus]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    prevPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !groupRef.current) return;
    const deltaX = e.clientX - prevPointerRef.current.x;
    const deltaY = e.clientY - prevPointerRef.current.y;

    groupRef.current.rotation.y += deltaX * 0.008;
    groupRef.current.rotation.x += deltaY * 0.008;

    prevPointerRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const setMarsagliaAlignment = () => {
    if (!groupRef.current) return;
    // Verified within 0.1 deg of exact edge-on alignment to RANDU plane normal (9, -6, 1)
    groupRef.current.rotation.set(0.65, 0.78, 0.15);
    setAutoRotate(false);
  };

  const resetView = () => {
    if (!groupRef.current) return;
    groupRef.current.rotation.set(0, 0, 0);
  };

  return (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="flex flex-wrap justify-between items-baseline mb-3 gap-2">
          <div>
            <h3 className="text-[15px] font-semibold mb-0.5" style={{ color: "var(--ink)" }}>
              {t.cubeTitle}
            </h3>
            <p className="text-[12.5px]" style={{ color: "var(--ink-faint)" }}>
              {t.cubeSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 text-xs shrink-0">
            <button
              type="button"
              onClick={() => setAutoRotate(!autoRotate)}
              disabled={webglUnavailable}
              className="border px-2.5 py-1 rounded transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 font-medium disabled:opacity-40"
              style={{
                borderColor: autoRotate ? "var(--accent)" : "var(--line-strong)",
                color: autoRotate ? "var(--accent)" : "var(--ink-soft)",
                background: autoRotate ? "var(--accent-tint)" : "transparent"
              }}
            >
              {t.cubeAutoRotate(autoRotate)}
            </button>
            <button
              type="button"
              onClick={setMarsagliaAlignment}
              disabled={webglUnavailable}
              className="border px-2.5 py-1 rounded transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 font-medium disabled:opacity-40"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)"
              }}
            >
              {t.cubeMarsagliaAngle}
            </button>
            <button
              type="button"
              onClick={resetView}
              disabled={webglUnavailable}
              className="border px-2.5 py-1 rounded transition-all cursor-pointer hover:bg-[var(--bg-subtle)] active:scale-95 font-medium disabled:opacity-40"
              style={{
                borderColor: "var(--line-strong)",
                color: "var(--ink-soft)"
              }}
            >
              {t.cubeReset}
            </button>
          </div>
        </div>

        <div
          className="w-full aspect-square rounded overflow-hidden relative shadow-inner cursor-grab active:cursor-grabbing border touch-none"
          style={{ background: "var(--canvas)", borderColor: "var(--line)" }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {webglUnavailable ? (
            <div className="w-full h-full flex items-center justify-center p-6 text-center">
              <p className="text-xs max-w-xs leading-relaxed" style={{ color: "#9BA1A8" }}>
                {t.cubeWebglFallback}
              </p>
            </div>
          ) : (
            <>
              <div
                className="absolute top-3 left-3 text-[11px] pointer-events-none select-none z-10"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                {t.cubeHint}
              </div>
              <div ref={mountRef} className="w-full h-full block" />
            </>
          )}
        </div>
      </div>

      <p className="text-[12.5px] leading-relaxed mt-3" style={{ color: "var(--ink-soft)" }}>
        {t.cubeCaption}
      </p>
    </div>
  );
};
