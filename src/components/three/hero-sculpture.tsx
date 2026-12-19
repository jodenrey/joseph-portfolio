"use client";

import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import styles from "./hero-sculpture.module.css";

const Scene = lazy(() => import("./hero-scene"));

class SceneBoundary extends Component<{
  children: ReactNode;
  onError: () => void;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroSculpture() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = host.current;
    const device = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    if (
      !element ||
      device.connection?.saveData ||
      (device.deviceMemory ?? 8) < 4 ||
      (navigator.hardwareConcurrency || 8) < 4
    )
      return;

    const media = matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let inView = false;
    let loaded = false;
    const sync = () => {
      const active = inView && !document.hidden;
      setVisible(active);
      if (!media.matches) {
        setEnabled(false);
        setReady(false);
        loaded = false;
      } else if (active && !loaded) {
        loaded = true;
        const test = document.createElement("canvas").getContext("webgl2");
        if (!test) return;
        test.getExtension("WEBGL_lose_context")?.loseContext();
        setEnabled(true);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(element);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div
      className={styles.artwork}
      ref={host}
      data-ready={ready}
      data-paused={!ready || !visible || paused}
    >
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.stars} aria-hidden="true" />
      <div className={styles.shadow} aria-hidden="true" />
      <Image
        src="/images/stack.webp"
        className={styles.poster}
        alt=""
        fill
        sizes="(max-width: 520px) 100vw, (max-width: 800px) 530px, (max-width: 1500px) 53vw, 778px"
        loading="eager"
        fetchPriority="high"
      />
      {enabled && (
        <div className={styles.canvasHost} aria-hidden="true">
          <SceneBoundary onError={() => setReady(false)}>
            <Suspense fallback={null}>
              <Scene playing={visible && !paused} onReady={setReady} />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      {ready && (
        <button
          type="button"
          className={styles.motionButton}
          onClick={() => setPaused((value) => !value)}
          aria-label={
            paused ? "Play sculpture animation" : "Pause sculpture animation"
          }
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      )}
    </div>
  );
}
