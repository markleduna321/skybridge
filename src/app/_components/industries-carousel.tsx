"use client";

import { ArrowUpRight, Briefcase, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { industries } from "@/features/site-content/industries";
import { industryIcons } from "./industry-icons";

const COUNT = industries.length;
// Desktop rings repeat the industries so the wide ring stays densely packed.
const DESKTOP_LOOPS = 2;
const AUTO_SPEED = 7; // degrees per second
const HOVER_SPEED = AUTO_SPEED * 0.2;
const RESUME_DELAY = 3500;
const CARD_GAP = 36;
const PERSPECTIVE = 2000;

const wrap = (value: number, size = COUNT) => ((value % size) + size) % size;
const shortest = (delta: number) => ((((delta + 180) % 360) + 360) % 360) - 180;

type CardOffset = { x: number; y: number; vx: number; vy: number };
type CardDrag = {
  pointerId: number;
  slot: number;
  x: number;
  y: number;
  startX: number;
  startY: number;
  moved: boolean;
};

export function IndustriesCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const radius = useRef(330);
  const resumeAt = useRef(0);
  const reduced = useRef(false);
  const hovering = useRef(false);
  const drag = useRef<CardDrag | null>(null);
  const offsets = useRef(new Map<number, CardOffset>());
  const suppressClick = useRef(false);
  const [slots, setSlots] = useState(COUNT);
  const slotsRef = useRef(COUNT);
  const [active, setActive] = useState(0);

  const render = useCallback(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const step = 360 / slotsRef.current;
    cardRefs.current.length = slotsRef.current;
    ring.style.transform = `translateZ(${-radius.current}px) rotateY(${angle.current}deg)`;
    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const facing = Math.cos(((angle.current + index * step) * Math.PI) / 180);
      // Rear card boxes must not intercept interactions with visible front faces.
      card.style.pointerEvents = facing > 0 ? "auto" : "none";
      const offset = offsets.current.get(index);
      const rotation = (angle.current * Math.PI) / 180;
      // Counter the ring rotation so dragging follows the pointer's screen axes.
      const translation = offset
        ? `translate3d(${offset.x * Math.cos(rotation)}px,${offset.y}px,${offset.x * Math.sin(rotation)}px) `
        : "";
      card.style.transform = `${translation}rotateY(${index * step}deg) translateZ(${radius.current}px)`;
      // Opacity/filter on the preserve-3d parent would flatten it, so fade the faces.
      const opacity = String(0.45 + 0.55 * Math.max(0, facing));
      const filter = facing < 0.5 ? `saturate(${0.6 + facing * 0.8})` : "";
      for (const face of Array.from(card.children) as HTMLElement[]) {
        face.style.opacity = opacity;
        face.style.filter = filter;
      }
    });
    const front = wrap(wrap(Math.round(-angle.current / step), slotsRef.current));
    setActive((current) => (current === front ? current : front));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const step = 360 / slotsRef.current;
      let best = Infinity;
      for (let slot = index; slot < slotsRef.current; slot += COUNT) {
        const delta = shortest(-slot * step - angle.current);
        if (Math.abs(delta) < Math.abs(best)) best = delta;
      }
      target.current = angle.current + best;
      resumeAt.current = performance.now() + RESUME_DELAY;
      if (reduced.current) {
        angle.current = target.current;
        target.current = null;
        render();
      }
    },
    [render],
  );

  useLayoutEffect(render, [render, slots]);

  useEffect(() => {
    const stage = stageRef.current;
    const firstCard = cardRefs.current[0];
    if (!stage || !firstCard) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = media.matches;
    const onMedia = () => {
      reduced.current = media.matches;
    };
    media.addEventListener("change", onMedia);

    // Widest projected card edge for a ring of radius r (camera at PERSPECTIVE).
    const projectedHalfWidth = (r: number, w: number) => {
      let max = 0;
      for (let deg = 0; deg <= 180; deg += 3) {
        const t = (deg * Math.PI) / 180;
        const x = r * Math.sin(t) + (w / 2) * Math.cos(t);
        const z = r * Math.cos(t) - r - (w / 2) * Math.sin(t);
        max = Math.max(max, (x * PERSPECTIVE) / (PERSPECTIVE - z));
      }
      return max;
    };

    const measure = () => {
      const width = firstCard.offsetWidth;
      const count = stage.offsetWidth >= 1024 ? COUNT * DESKTOP_LOOPS : COUNT;
      if (count !== slotsRef.current) {
        const front = wrap(Math.round((-angle.current * slotsRef.current) / 360));
        slotsRef.current = count;
        angle.current = (-front * 360) / count;
        setSlots(count);
      }
      const minRadius = (width + CARD_GAP) / 2 / Math.tan(Math.PI / count);
      // Grow the ring until its silhouette spans the content column.
      const half = stage.offsetWidth / 2;
      let lo = minRadius;
      let hi = 4000;
      if (projectedHalfWidth(lo, width) < half) {
        for (let i = 0; i < 24; i++) {
          const mid = (lo + hi) / 2;
          if (projectedHalfWidth(mid, width) < half) lo = mid;
          else hi = mid;
        }
      }
      radius.current = Math.round(lo);
      render();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    measure();

    let visible = false;
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(stage);

    let frame = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible) {
        let changed = false;
        offsets.current.forEach((offset, slot) => {
          if (drag.current?.slot === slot) return;
          if (reduced.current) {
            offsets.current.delete(slot);
          } else {
            // Substeps keep the damped spring stable across slower frames.
            const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
            const step = dt / steps;
            for (let i = 0; i < steps; i++) {
              offset.vx += (-180 * offset.x - 24 * offset.vx) * step;
              offset.vy += (-180 * offset.y - 24 * offset.vy) * step;
              offset.x += offset.vx * step;
              offset.y += offset.vy * step;
            }
            if (
              Math.hypot(offset.x, offset.y) < 0.1 &&
              Math.hypot(offset.vx, offset.vy) < 0.1
            ) {
              offsets.current.delete(slot);
            }
          }
          changed = true;
        });
        if (target.current !== null) {
          const delta = target.current - angle.current;
          angle.current += delta * Math.min(1, dt * 7);
          if (Math.abs(delta) < 0.05) {
            angle.current = target.current;
            target.current = null;
          }
          changed = true;
        } else if (
          !reduced.current &&
          !stage.querySelector(":focus-visible") &&
          now > resumeAt.current
        ) {
          angle.current -=
            (hovering.current || drag.current ? HOVER_SPEED : AUTO_SPEED) * dt;
          changed = true;
        }
        if (changed) render();
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      media.removeEventListener("change", onMedia);
    };
  }, [render]);

  const onPointerDown = (
    event: React.PointerEvent<HTMLLIElement>,
    slot: number,
  ) => {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    const offset = offsets.current.get(slot);
    drag.current = {
      pointerId: event.pointerId,
      slot,
      x: event.clientX,
      y: event.clientY,
      startX: offset?.x ?? 0,
      startY: offset?.y ?? 0,
      moved: false,
    };
    suppressClick.current = false;
    target.current = null;
    // Native focus scrolling can shift a transformed card between down and click.
    event.preventDefault();
    const link = event.currentTarget.querySelector("a");
    link?.focus({ preventScroll: true });
    link?.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLLIElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
    }
    if (state.moved) {
      offsets.current.set(state.slot, {
        x: state.startX + dx,
        y: state.startY + dy,
        vx: 0,
        vy: 0,
      });
      render();
    }
  };

  const endDrag = (event: React.PointerEvent<HTMLLIElement>) => {
    const state = drag.current;
    if (!state || state.pointerId !== event.pointerId) return;
    suppressClick.current = state.moved && event.type === "pointerup";
    drag.current = null;
    const link = event.currentTarget.querySelector("a");
    if (link?.hasPointerCapture(event.pointerId)) {
      link.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="mt-6">
      <div
        ref={stageRef}
        className="relative mx-auto h-[34rem] touch-pan-y select-none overflow-hidden [perspective:2000px] lg:h-[32rem]"
        onPointerEnter={() => {
          hovering.current = true;
        }}
        onPointerLeave={() => {
          hovering.current = false;
        }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[15%] bottom-10 h-20 rounded-[50%] bg-gradient-to-r from-blue-100 via-blue-200/70 to-amber-100 opacity-60 blur-2xl"
        />
        <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(-8deg)]">
          <ul
            ref={ringRef}
            aria-label="Industries"
            className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
            style={{ transform: `translateZ(-330px) rotateY(0deg)` }}
          >
            {Array.from({ length: slots }, (_, slot) => {
              const index = slot % COUNT;
              const industry = industries[index];
              const Icon = industryIcons[industry.id] ?? Briefcase;
              const isActive = index === active;
              const isCopy = slot >= COUNT;
              return (
                <li
                  key={slot}
                  onPointerDown={(event) => onPointerDown(event, slot)}
                  onPointerMove={onPointerMove}
                  onPointerUp={endDrag}
                  onPointerCancel={endDrag}
                  onLostPointerCapture={endDrag}
                  ref={(node) => {
                    cardRefs.current[slot] = node;
                  }}
                  className="absolute -ml-[8.5rem] -mt-60 h-[30rem] w-68 cursor-grab [transform-style:preserve-3d] active:cursor-grabbing sm:-ml-[9rem] sm:w-72 lg:-ml-48 lg:-mt-36 lg:h-96 lg:w-96"
                  style={{
                    transform: `rotateY(${(slot * 360) / slots}deg) translateZ(330px)`,
                  }}
                >
                  <Link
                    href={`/industries#${industry.id}`}
                    draggable={false}
                    tabIndex={isCopy ? -1 : undefined}
                    onFocus={(event) => {
                      if (
                        !drag.current &&
                        event.currentTarget.matches(":focus-visible")
                      ) {
                        goTo(index);
                      }
                    }}
                    className={`group absolute inset-0 flex flex-col rounded-3xl border bg-white p-6 [backface-visibility:hidden] transition-[border-color,box-shadow] duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--marketing-brand-royal) ${
                      isActive
                        ? "border-blue-200 shadow-[0_30px_60px_-30px_rgba(29,78,216,0.55)]"
                        : "border-(--marketing-border) shadow-[0_20px_40px_-30px_rgba(15,41,92,0.35)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-(--marketing-brand-gold) to-transparent transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="flex items-center justify-between">
                      <span
                        className={`grid size-12 place-items-center rounded-2xl transition-colors duration-500 ${
                          isActive
                            ? "bg-(--marketing-brand-royal) text-white"
                            : "bg-blue-50 text-(--marketing-brand-royal)"
                        }`}
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="text-xs font-semibold tabular-nums text-slate-500">
                        {String(index + 1).padStart(2, "0")} / {String(COUNT).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-(--marketing-brand-navy)">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6">{industry.support}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-(--marketing-brand-royal)">
                      Explore
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      />
                    </span>
                  </Link>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 grid place-items-center rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white [backface-visibility:hidden] [transform:rotateY(180deg)]"
                  >
                    <Icon className="size-10 text-blue-200" />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => goTo(wrap(active - 1))}
          aria-label="Previous industry"
          className="grid size-10 place-items-center rounded-full border border-(--marketing-border) bg-white text-(--marketing-brand-navy) transition-colors hover:border-blue-200 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex items-center gap-1">
          {industries.map((industry, index) => (
            <button
              key={industry.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${industry.name}`}
              aria-current={index === active ? "true" : undefined}
              className="group grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-(--marketing-brand-royal)"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  index === active
                    ? "w-5 bg-(--marketing-brand-royal)"
                    : "w-1.5 bg-slate-300 group-hover:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(wrap(active + 1))}
          aria-label="Next industry"
          className="grid size-10 place-items-center rounded-full border border-(--marketing-border) bg-white text-(--marketing-brand-navy) transition-colors hover:border-blue-200 hover:text-(--marketing-brand-royal) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--marketing-brand-royal)"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
