"use client";

import { useEffect } from "react";
import { animate } from "framer-motion/dom/mini";

function revealSections(signal: AbortSignal) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const animation = animate(
        target,
        {
          opacity: [0.45, 1],
          transform: ["translateY(18px)", "translateY(0px)"],
        },
        { duration: 0.5, ease: [0.2, 0.75, 0.25, 1] },
      );
      signal.addEventListener("abort", () => animation.complete(), {
        once: true,
      });
    }
  });
  document
    .querySelectorAll("[data-reveal]")
    .forEach((item) => observer.observe(item));
  signal.addEventListener("abort", () => observer.disconnect(), { once: true });
}

async function enablePointerEffects(signal: AbortSignal) {
  const { gsap } = await import("gsap");
  if (signal.aborted) return;
  // Delegate to include projects that mount after filtering.
  document.addEventListener(
    "pointerover",
    (event) => {
      if (!(event.target instanceof Element)) return;
      const node = event.target.closest<HTMLElement>(".button, .project-card");
      if (
        !node ||
        (event.relatedTarget instanceof Node &&
          node.contains(event.relatedTarget))
      )
        return;
      const preview = node.querySelector<HTMLElement>(".preview");
      const el = preview ?? node;
      const options = { duration: 0.36, ease: "power3.out" };
      const x = gsap.quickTo(el, preview ? "rotationY" : "x", options);
      const y = gsap.quickTo(el, preview ? "rotationX" : "y", options);
      const move = (e: PointerEvent) => {
        const bounds = node.getBoundingClientRect();
        x(
          (e.clientX - bounds.left - bounds.width / 2) *
            (preview ? 8 / bounds.width : 0.08),
        );
        y(
          (e.clientY - bounds.top - bounds.height / 2) *
            (preview ? -7 / bounds.height : 0.14),
        );
      };
      const leave = () => {
        if (signal.aborted) {
          gsap.killTweensOf(el);
          gsap.set(el, { clearProps: "transform" });
        } else {
          x(0);
          y(0);
        }
        node.removeEventListener("pointermove", move);
        signal.removeEventListener("abort", leave);
      };
      node.addEventListener("pointermove", move, { signal });
      node.addEventListener("pointerleave", leave, { once: true, signal });
      signal.addEventListener("abort", leave, { once: true });
    },
    { signal },
  );
}

export function Interactions() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = matchMedia("(pointer: fine)");
    let controller: AbortController | undefined;
    function sync() {
      controller?.abort();
      if (!motion.matches) return;
      controller = new AbortController();
      const { signal } = controller;
      revealSections(signal);
      if (!pointer.matches) return;
      window.addEventListener(
        "pointermove",
        () => {
          // Keep native links usable even if this optional chunk fails to load.
          enablePointerEffects(signal).catch(() => {});
        },
        { once: true, signal },
      );
    }
    sync();
    motion.addEventListener("change", sync);
    pointer.addEventListener("change", sync);
    return () => {
      controller?.abort();
      motion.removeEventListener("change", sync);
      pointer.removeEventListener("change", sync);
    };
  }, []);
  return null;
}
