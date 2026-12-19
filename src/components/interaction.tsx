"use client";

import { useEffect } from "react";
import { animate } from "framer-motion/dom/mini";

function revealContent(signal: AbortSignal, revealed: WeakSet<Element>) {
  const selector = "[data-reveal]";
  const running = new Set<ReturnType<typeof animate>>();
  const observer = new IntersectionObserver(
    (entries) => {
      let delay = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !target.isConnected || revealed.has(target))
          continue;
        observer.unobserve(target);
        revealed.add(target);
        if (target.contains(document.activeElement)) continue;

        const animation = animate(
          target,
          {
            opacity: [0.4, 1],
            translate: ["0 26px", "none"],
          },
          { duration: 0.55, delay, ease: [0.22, 0.75, 0.23, 1] },
        );
        running.add(animation);
        void animation.then(() => running.delete(animation));
        delay = Math.min(delay + 0.065, 0.13);
      }
    },
    { rootMargin: "0px 0px -6% 0px" },
  );

  const observe = (element: Element) => {
    if (!revealed.has(element)) observer.observe(element);
  };
  document.querySelectorAll(selector).forEach(observe);

  // Changing the project filter replaces the cards.
  const projects = document.getElementById("projects");
  const mutations = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (!(node instanceof Element) || node.isConnected) continue;
        if (node.matches(selector)) observer.unobserve(node);
        node.querySelectorAll(selector).forEach((item) => {
          observer.unobserve(item);
        });
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof Element) || !node.isConnected) continue;
        if (node.matches(selector)) observe(node);
        node.querySelectorAll(selector).forEach(observe);
      }
    }
  });
  if (projects) mutations.observe(projects, { childList: true, subtree: true });

  signal.addEventListener(
    "abort",
    () => {
      observer.disconnect();
      mutations.disconnect();
      running.forEach((animation) => animation.cancel());
      running.clear();
    },
    { once: true },
  );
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
    const revealed = new WeakSet<Element>();
    let controller: AbortController | undefined;
    function sync() {
      controller?.abort();
      if (!motion.matches) return;
      controller = new AbortController();
      const { signal } = controller;
      revealContent(signal, revealed);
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
