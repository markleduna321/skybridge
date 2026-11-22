"use client";

import { useEffect, useRef } from "react";
import { HeroStaticFallback } from "./hero-static-fallback";
import { ThreeErrorBoundary } from "./three-error-boundary";

export function HeroBridgeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let frame = 0;
    let renderer: import("three").WebGLRenderer | undefined;
    let scene: import("three").Scene | undefined;
    let camera: import("three").PerspectiveCamera | undefined;
    let network: import("three").Group | undefined;
    const geometries: import("three").BufferGeometry[] = [];
    const materials: import("three").Material[] = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      if (!renderer || !camera) return;
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      renderer?.setAnimationLoop(null);
    };

    const start = () => {
      if (disposed || !renderer || !scene || !camera || !network) return;
      if (
        reducedMotion.matches ||
        window.matchMedia("(max-width: 767px)").matches
      ) {
        canvas.style.opacity = "0";
        stop();
        return;
      }

      canvas.style.opacity = "1";
      resize();
      const render = (time: number) => {
        if (disposed || !renderer || !scene || !camera || !network) return;
        network.rotation.z = Math.sin(time * 0.00015) * 0.025;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };

    const initialize = async () => {
      try {
        const THREE = await import("three");
        if (disposed) return;

        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setClearColor(0xffffff, 0);

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
        camera.position.set(0, 0, 10);
        network = new THREE.Group();
        scene.add(network);

        const nodes = [
          new THREE.Vector3(-3.7, -0.65, 0),
          new THREE.Vector3(-1.25, 1.45, 0),
          new THREE.Vector3(1.05, 0.05, 0),
          new THREE.Vector3(3.55, 1.85, 0),
        ];
        const arcMaterial = new THREE.LineBasicMaterial({
          color: 0x1d4ed8,
          transparent: true,
          opacity: 0.42,
        });
        const nodeMaterial = new THREE.PointsMaterial({
          color: 0x1d4ed8,
          size: 0.12,
          sizeAttenuation: true,
        });
        const goldMaterial = new THREE.PointsMaterial({
          color: 0xd4af37,
          size: 0.085,
          sizeAttenuation: true,
        });
        materials.push(arcMaterial, nodeMaterial, goldMaterial);

        for (let index = 0; index < nodes.length - 1; index += 1) {
          const from = nodes[index];
          const to = nodes[index + 1];
          if (!from || !to) continue;
          const control = new THREE.Vector3(
            (from.x + to.x) / 2,
            Math.max(from.y, to.y) + 1.1,
            0,
          );
          const curve = new THREE.QuadraticBezierCurve3(from, control, to);
          const geometry = new THREE.BufferGeometry().setFromPoints(
            curve.getPoints(48),
          );
          geometries.push(geometry);
          network.add(new THREE.Line(geometry, arcMaterial));
        }

        const nodeGeometry = new THREE.BufferGeometry().setFromPoints(nodes);
        geometries.push(nodeGeometry);
        network.add(new THREE.Points(nodeGeometry, nodeMaterial));

        const glintGeometry = new THREE.BufferGeometry().setFromPoints([
          nodes[1],
          nodes[3],
        ]);
        geometries.push(glintGeometry);
        network.add(new THREE.Points(glintGeometry, goldMaterial));

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        reducedMotion.addEventListener("change", start);
        window.addEventListener("resize", start);
        start();

        return () => {
          observer.disconnect();
          reducedMotion.removeEventListener("change", start);
          window.removeEventListener("resize", start);
        };
      } catch (error) {
        console.warn("WebGL is unavailable; showing the static hero artwork.", error);
        canvas.style.opacity = "0";
      }
    };

    let removeListeners: (() => void) | undefined;
    void initialize().then((cleanup) => {
      removeListeners = cleanup;
    });

    return () => {
      disposed = true;
      stop();
      removeListeners?.();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer?.dispose();
    };
  }, []);

  return (
    <ThreeErrorBoundary>
      <div className="relative aspect-square w-full max-w-[36rem]">
        <div className="absolute inset-0">
          <HeroStaticFallback />
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-700 motion-reduce:transition-none"
        />
      </div>
    </ThreeErrorBoundary>
  );
}
