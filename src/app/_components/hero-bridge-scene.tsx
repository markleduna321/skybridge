"use client";

import { useEffect, useRef, useState } from "react";
import type * as Three from "three";
import { forEachLandDot, LAT_STEP } from "./globe-land-mask";
import { HeroStaticFallback } from "./hero-static-fallback";
import { ThreeErrorBoundary } from "./three-error-boundary";

const GLOBE_RADIUS = 2;
const TILT_X = 0.38;
// Longitude facing the camera on load (between Europe and the Philippines).
const START_LONGITUDE = 78;
const ROTATION_SPEED = 0.07;

const hubs = [
  { label: "Philippines", lat: 12.9, lon: 121.8 },
  { label: "USA", lat: 37.1, lon: -95.7 },
  { label: "Europe", lat: 52.2, lon: 19.1 },
] as const;

const routes: readonly [number, number][] = [
  [0, 2],
  [2, 1],
  [0, 1],
];

const BRAND = {
  royal: [0x1d, 0x4e, 0xd8],
  navy: [0x0f, 0x29, 0x5c],
  gold: [0xd4, 0xaf, 0x37],
  // Dark-hero palette: graphite ocean, silver land dots, subtle cool rim light.
  ocean: [0x14, 0x17, 0x1e],
  land: [0xc4, 0xcc, 0xda],
  rim: [0x3a, 0x42, 0x55],
  glow: [0x8a, 0x9b, 0xc0],
  pulse: [0xff, 0xff, 0xff],
} as const;

export function HeroBridgeScene() {
  return (
    <ThreeErrorBoundary>
      <GlobeScene />
    </ThreeErrorBoundary>
  );
}

function GlobeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [webglActive, setWebglActive] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    let disposed = false;
    let cleanup: (() => void) | undefined;

    const initialize = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: Three.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch (error) {
        console.warn("WebGL is unavailable; showing the static hero artwork.", error);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0xffffff, 0);

      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(item: T) => {
        disposables.push(item);
        return item;
      };
      const color = (rgb: readonly number[]) =>
        new THREE.Vector3(rgb[0]! / 255, rgb[1]! / 255, rgb[2]! / 255);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(27, 1, 0.1, 100);
      camera.position.set(0, 0, 9.6);

      const tilt = new THREE.Group();
      tilt.rotation.x = TILT_X;
      scene.add(tilt);
      const globe = new THREE.Group();
      tilt.add(globe);

      // Globe: dotted world map baked into a texture, shaded with a soft rim.
      const landTexture = track(createLandTexture(THREE));
      landTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      globe.add(
        new THREE.Mesh(
          track(new THREE.SphereGeometry(GLOBE_RADIUS, 96, 64)),
          track(
            new THREE.ShaderMaterial({
              uniforms: {
                map: { value: landTexture },
                ocean: { value: color(BRAND.ocean) },
                land: { value: color(BRAND.land) },
                rim: { value: color(BRAND.rim) },
              },
              vertexShader: /* glsl */ `
                varying vec2 vUv;
                varying vec3 vNormal;
                void main() {
                  vUv = uv;
                  vNormal = normalize(normalMatrix * normal);
                  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
              `,
              fragmentShader: /* glsl */ `
                uniform sampler2D map;
                uniform vec3 ocean;
                uniform vec3 land;
                uniform vec3 rim;
                varying vec2 vUv;
                varying vec3 vNormal;
                void main() {
                  float facing = max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
                  float dots = texture2D(map, vUv).a;
                  vec3 base = mix(ocean, land, dots * mix(0.65, 1.0, facing));
                  float fresnel = pow(1.0 - facing, 2.2);
                  vec3 shaded = mix(base, rim, fresnel * 0.75);
                  shaded *= 0.94 + 0.06 * dot(vNormal, normalize(vec3(-0.4, 0.6, 0.7)));
                  gl_FragColor = vec4(shaded, 1.0);
                }
              `,
            }),
          ),
        ),
      );

      // Atmosphere halo just outside the silhouette.
      const atmosphere = new THREE.Mesh(
        track(new THREE.SphereGeometry(GLOBE_RADIUS * 1.14, 64, 48)),
        track(
          new THREE.ShaderMaterial({
            uniforms: { glow: { value: color(BRAND.glow) } },
            vertexShader: /* glsl */ `
              varying vec3 vNormal;
              void main() {
                vNormal = normalize(normalMatrix * normal);
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `,
            fragmentShader: /* glsl */ `
              uniform vec3 glow;
              varying vec3 vNormal;
              void main() {
                float edge = clamp(-vNormal.z / 0.52, 0.0, 1.0);
                gl_FragColor = vec4(glow, pow(edge, 2.4) * 0.3);
              }
            `,
            side: THREE.BackSide,
            transparent: true,
            depthWrite: false,
          }),
        ),
      );
      scene.add(atmosphere);

      // Arcs with a gold comet travelling along each route.
      const hubVectors = hubs.map((hub) => latLonToVector(THREE, hub.lat, hub.lon, GLOBE_RADIUS));
      const time = { value: 0 };
      const arcGeometry = (from: Three.Vector3, to: Three.Vector3) => {
        const angle = from.angleTo(to);
        const height = 0.05 + (angle / Math.PI) * 0.16;
        const points: Three.Vector3[] = [];
        for (let step = 0; step <= 64; step += 1) {
          const t = step / 64;
          points.push(slerp(THREE, from, to, t).multiplyScalar(1 + Math.sin(Math.PI * t) * height));
        }
        return track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 128, 0.011, 8, false));
      };
      routes.forEach(([from, to], index) => {
        globe.add(
          new THREE.Mesh(
            arcGeometry(hubVectors[from]!, hubVectors[to]!),
            track(
              new THREE.ShaderMaterial({
                uniforms: {
                  time,
                  offset: { value: index / routes.length },
                  base: { value: color(BRAND.gold) },
                  pulse: { value: color(BRAND.pulse) },
                },
                vertexShader: /* glsl */ `
                  varying float vAlong;
                  void main() {
                    vAlong = uv.x;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                  }
                `,
                fragmentShader: /* glsl */ `
                  uniform float time;
                  uniform float offset;
                  uniform vec3 base;
                  uniform vec3 pulse;
                  varying float vAlong;
                  void main() {
                    float head = fract(time * 0.16 + offset) * 1.3 - 0.15;
                    float tail = head - vAlong;
                    float comet = tail >= 0.0 ? pow(1.0 - clamp(tail / 0.22, 0.0, 1.0), 2.0) : 0.0;
                    gl_FragColor = vec4(mix(base, pulse, comet), 0.8 + comet * 0.2);
                  }
                `,
                transparent: true,
                depthWrite: false,
              }),
            ),
          ),
        );
      });

      // Hub markers with expanding gold ripples.
      const markerTexture = track(createMarkerTexture(THREE));
      globe.add(
        new THREE.Points(
          track(
            new THREE.BufferGeometry().setFromPoints(
              hubVectors.map((hub) => hub.clone().multiplyScalar(1.004)),
            ),
          ),
          track(
            new THREE.PointsMaterial({
              size: 0.26,
              map: markerTexture,
              transparent: true,
              depthWrite: false,
            }),
          ),
        ),
      );
      const rippleGeometry = track(new THREE.RingGeometry(0.82, 1, 48));
      const forward = new THREE.Vector3(0, 0, 1);
      const ripples = hubVectors.flatMap((hub, hubIndex) =>
        [0, 0.5].map((phase) => {
          const material = track(
            new THREE.MeshBasicMaterial({
              color: 0xd4af37,
              transparent: true,
              depthWrite: false,
              side: THREE.DoubleSide,
            }),
          );
          const mesh = new THREE.Mesh(rippleGeometry, material);
          mesh.position.copy(hub).multiplyScalar(1.003);
          mesh.quaternion.setFromUnitVectors(forward, hub.clone().normalize());
          globe.add(mesh);
          return { mesh, material, phase: phase + hubIndex * 0.21 };
        }),
      );

      const startRotation = THREE.MathUtils.degToRad(-90 - START_LONGITUDE);
      globe.rotation.y = startRotation;
      const pointer = { x: 0, y: 0 };
      const eased = { x: 0, y: 0 };
      const projected = new THREE.Vector3();
      const normal = new THREE.Vector3();
      const toCamera = new THREE.Vector3();
      let frame = 0;
      let running = false;
      let visible = true;
      let last = performance.now();
      let elapsed = 0;

      const resize = () => {
        const { width, height } = container.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const update = (delta: number) => {
        elapsed += delta;
        time.value = elapsed;
        globe.rotation.y = startRotation + elapsed * ROTATION_SPEED;
        eased.x += (pointer.x - eased.x) * 0.05;
        eased.y += (pointer.y - eased.y) * 0.05;
        tilt.rotation.x = TILT_X + eased.y * 0.12;
        tilt.rotation.y = eased.x * 0.22;
        for (const ripple of ripples) {
          const progress = (elapsed * 0.45 + ripple.phase) % 1;
          ripple.mesh.scale.setScalar(0.04 + progress * 0.2);
          ripple.material.opacity = (1 - progress) * 0.75;
        }
      };

      const placeLabels = () => {
        scene.updateMatrixWorld();
        const { width, height } = container.getBoundingClientRect();
        hubVectors.forEach((hub, index) => {
          const label = labelRefs.current[index];
          if (!label) return;
          projected.copy(hub).applyMatrix4(globe.matrixWorld);
          normal.copy(projected).normalize();
          toCamera.copy(camera.position).sub(projected).normalize();
          const facing = normal.dot(toCamera);
          projected.project(camera);
          const x = (projected.x * 0.5 + 0.5) * width;
          const y = (-projected.y * 0.5 + 0.5) * height;
          label.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -165%)`;
          label.style.opacity = String(Math.max(0, Math.min(1, (facing - 0.15) * 4)));
        });
      };

      const render = () => {
        renderer.render(scene, camera);
        placeLabels();
      };

      const loop = (now: number) => {
        if (!running) return;
        const delta = Math.min((now - last) / 1000, 0.05);
        last = now;
        update(delta);
        render();
        frame = requestAnimationFrame(loop);
      };

      const sync = () => {
        if (disposed) return;
        if (narrow.matches) {
          running = false;
          cancelAnimationFrame(frame);
          setWebglActive(false);
          return;
        }
        resize();
        setWebglActive(true);
        if (reducedMotion.matches) {
          running = false;
          cancelAnimationFrame(frame);
          update(0);
          render();
          return;
        }
        if (visible && !running) {
          running = true;
          last = performance.now();
          frame = requestAnimationFrame(loop);
        } else if (!visible) {
          running = false;
          cancelAnimationFrame(frame);
        }
      };

      const onPointerMove = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      };

      const resizeObserver = new ResizeObserver(() => {
        resize();
        if (!running && !narrow.matches) render();
      });
      resizeObserver.observe(container);
      const intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = entry?.isIntersecting ?? true;
        sync();
      });
      intersectionObserver.observe(container);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      reducedMotion.addEventListener("change", sync);
      narrow.addEventListener("change", sync);
      sync();

      cleanup = () => {
        running = false;
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        reducedMotion.removeEventListener("change", sync);
        narrow.removeEventListener("change", sync);
        disposables.forEach((item) => item.dispose());
        renderer.dispose();
      };
    };

    void initialize().catch((error: unknown) => {
      console.warn("Could not start the hero scene; showing the static artwork.", error);
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-hero-scene={webglActive ? "webgl" : "fallback"}
      className="relative aspect-square w-full"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07)_0%,rgba(212,175,55,0.04)_45%,transparent_72%)]" />
      <div
        className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${webglActive ? "opacity-0" : "opacity-100"}`}
      >
        <HeroStaticFallback />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 motion-reduce:transition-none ${webglActive ? "opacity-100" : "opacity-0"}`}
      />
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${webglActive ? "" : "hidden"}`}>
        {hubs.map((hub, index) => (
          <span
            key={hub.label}
            ref={(element) => {
              labelRefs.current[index] = element;
            }}
            className="absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/15 bg-(--marketing-dark-raised)/90 px-3 py-1 text-xs font-semibold text-white opacity-0 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.6)] will-change-transform"
          >
            <span className="size-1.5 rounded-full bg-(--marketing-brand-gold)" />
            {hub.label}
          </span>
        ))}
      </div>
      <ul aria-label="Regional connectivity" className="pointer-events-none absolute inset-0">
        {[
          { label: "PH Hub • PHT", position: "bottom-[12%] right-[4%]" },
          { label: "USA • EST", position: "left-[2%] top-[24%]" },
          { label: "EU • CET", position: "right-[4%] top-[10%]" },
        ].map(({ label, position }) => (
          <li key={label} className={`absolute ${position} flex items-center gap-2           rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur-md sm:px-4 sm:py-3`}>
                      <span aria-hidden="true" className="size-2 rounded-full bg-(--marketing-brand-gold)" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function latLonToVector(THREE: typeof Three, lat: number, lon: number, radius: number) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function slerp(THREE: typeof Three, from: Three.Vector3, to: Three.Vector3, t: number) {
  const start = from.clone().normalize();
  const end = to.clone().normalize();
  const angle = start.angleTo(end);
  if (angle < 1e-6) return start.multiplyScalar(from.length());
  const sinAngle = Math.sin(angle);
  return new THREE.Vector3()
    .addScaledVector(start, Math.sin((1 - t) * angle) / sinAngle)
    .addScaledVector(end, Math.sin(t * angle) / sinAngle)
    .multiplyScalar(from.length());
}

/** Equirectangular alpha mask of land dots; dots are widened toward the poles so they stay round on the sphere. */
function createLandTexture(THREE: typeof Three) {
  const width = 4096;
  const height = 2048;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) {
    const radius = (height / 180) * LAT_STEP * 0.3;
    context.fillStyle = "#fff";
    forEachLandDot((lat, lon) => {
      const x = ((lon + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      const stretch = 1 / Math.max(Math.cos(THREE.MathUtils.degToRad(lat)), 0.2);
      context.beginPath();
      context.ellipse(x, y, radius * stretch, radius, 0, 0, Math.PI * 2);
      context.fill();
    });
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

function createMarkerTexture(THREE: typeof Three) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(size / 2, size / 2, size * 0.46, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#d4af37";
    context.beginPath();
    context.arc(size / 2, size / 2, size * 0.3, 0, Math.PI * 2);
    context.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
