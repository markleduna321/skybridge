"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import type * as Three from "three";
import { onboardingSteps } from "@/features/site-content/onboarding";

export function OnboardingBridgeScene({
  progress,
}: {
  progress: RefObject<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let loading = false;
    let visible = false;
    let failed = false;
    let frame = 0;
    let draw: ((value: number) => void) | undefined;
    let resize: (() => void) | undefined;
    let release: (() => void) | undefined;
    let lastProgress = -1;

    const loop = () => {
      if (disposed || failed || !visible || document.hidden || motion.matches) return;
      if (draw && lastProgress !== progress.current) {
        draw(progress.current);
        lastProgress = progress.current;
      }
      frame = requestAnimationFrame(loop);
    };

    const initialize = async () => {
      if (loading || draw || failed || motion.matches) return;
      loading = true;
      try {
        const THREE = await import("three");
        if (disposed || motion.matches) return;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        const resources: { dispose: () => void }[] = [];
        const track = <T extends { dispose: () => void }>(resource: T) => {
          resources.push(resource);
          return resource;
        };
        release = () => {
          resources.forEach((resource) => resource.dispose());
          renderer.dispose();
        };
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0xffffff, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-6, 6, 2, -2, 0.1, 100);
        camera.position.set(0, 3.8, 9);
        camera.lookAt(0, 0.2, 0);
        const bridge = new THREE.Group();
        scene.add(bridge);
        scene.add(new THREE.AmbientLight(0xffffff, 2));
        const light = new THREE.DirectionalLight(0xffffff, 3);
        light.position.set(-3, 5, 6);
        scene.add(light);

        const waypoints = onboardingSteps.map((_, index) => {
          const t = index / (onboardingSteps.length - 1);
          return new THREE.Vector3(
            (t - 0.5) * 10,
            Math.sin(t * Math.PI) * 0.95,
            Math.sin(t * Math.PI * 2) * 0.65,
          );
        });
        const curve = new THREE.CatmullRomCurve3(waypoints);
        const segments = 140;
        const tube = track(new THREE.TubeGeometry(curve, segments, 0.045, 8, false));
        const route = track(tube.clone());
        const baseMaterial = track(new THREE.MeshStandardMaterial({ color: 0xcbd8f3 }));
        const goldMaterial = track(
          new THREE.MeshStandardMaterial({
            color: 0xd4af37,
            metalness: 0.45,
            roughness: 0.3,
          }),
        );
        bridge.add(new THREE.Mesh(tube, baseMaterial));
        const completedRoute = new THREE.Mesh(route, goldMaterial);
        completedRoute.scale.setScalar(1.002);
        bridge.add(completedRoute);

        const nodeGeometry = track(new THREE.SphereGeometry(0.13, 20, 12));
        const ringGeometry = track(new THREE.TorusGeometry(0.23, 0.025, 8, 32));
        const supportGeometry = track(new THREE.CylinderGeometry(0.025, 0.045, 1, 8));
        const nodeMaterials: Three.MeshStandardMaterial[] = [];
        waypoints.forEach((point) => {
          const material = track(
            new THREE.MeshStandardMaterial({ color: 0x94a9d8, roughness: 0.35 }),
          );
          nodeMaterials.push(material);
          const node = new THREE.Mesh(nodeGeometry, material);
          node.position.copy(point);
          bridge.add(node);
          const ring = new THREE.Mesh(ringGeometry, material);
          ring.position.copy(point);
          ring.rotation.x = -Math.PI / 2;
          bridge.add(ring);
          const height = point.y + 0.85;
          const support = new THREE.Mesh(supportGeometry, baseMaterial);
          support.scale.y = height;
          support.position.set(point.x, point.y - height / 2, point.z);
          bridge.add(support);
        });
        const traveler = new THREE.Mesh(
          track(new THREE.SphereGeometry(0.2, 24, 16)),
          goldMaterial,
        );
        bridge.add(traveler);

        draw = (value) => {
          const p = THREE.MathUtils.clamp(value, 0, 1);
          bridge.rotation.y = 0.12 - p * 0.24;
          route.setDrawRange(0, Math.floor(p * segments) * 8 * 6);
          traveler.position.copy(curve.getPointAt(p));
          traveler.position.y += 0.3;
          const step = Math.floor(p * (onboardingSteps.length - 1));
          nodeMaterials.forEach((material, index) => {
            material.color.setHex(index <= step ? 0x1d4ed8 : 0x94a9d8);
          });
          renderer.render(scene, camera);
        };
        resize = () => {
          const { width, height } = container.getBoundingClientRect();
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          const aspect = width / height;
          const halfHeight = Math.max(1.2, 6 / aspect);
          camera.left = -halfHeight * aspect;
          camera.right = halfHeight * aspect;
          camera.top = halfHeight;
          camera.bottom = -halfHeight;
          camera.updateProjectionMatrix();
          draw?.(progress.current);
        };
        resize();
        setActive(true);
      } catch (error) {
        failed = true;
        release?.();
        release = undefined;
        console.warn("Could not start the onboarding bridge; showing its static path.", error);
      } finally {
        loading = false;
      }
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      if (disposed) return;
      setActive(Boolean(draw) && !failed && !motion.matches);
      if (visible && !document.hidden && !motion.matches && !failed) {
        void initialize();
        lastProgress = -1;
        frame = requestAnimationFrame(loop);
      }
    };
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "150px" },
    );
    const observer = new ResizeObserver(() => resize?.());
    const onContextLost = (event: Event) => {
      event.preventDefault();
      failed = true;
      setActive(false);
      cancelAnimationFrame(frame);
      console.warn("The onboarding WebGL context was lost; showing its static path.");
    };
    intersection.observe(container);
    observer.observe(container);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      intersection.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      release?.();
    };
  }, [progress]);

  return (
    <div
      ref={containerRef}
      data-onboarding-scene={active ? "webgl" : "fallback"}
      aria-hidden="true"
      className="pointer-events-none relative h-40 w-full sm:h-52 lg:h-60"
    >
      <svg
        viewBox="0 0 1000 200"
        className={`absolute inset-0 h-full w-full ${active ? "invisible" : ""}`}
        fill="none"
      >
        <path d="M60 155Q500 -80 940 155" stroke="#cbd8f3" strokeWidth="3" />
        {onboardingSteps.map((step, index) => {
          const t = index / (onboardingSteps.length - 1);
          const x = 60 + t * 880;
          const y = 155 - 470 * t * (1 - t);
          return (
            <g key={step.number}>
              <path d={`M${x} ${y}V180`} stroke="#e2e8f0" strokeWidth="2" />
              <circle cx={x} cy={y} r="9" fill="#1d4ed8" stroke="white" strokeWidth="4" />
            </g>
          );
        })}
      </svg>
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full ${active ? "" : "invisible"}`}
      />
    </div>
  );
}
