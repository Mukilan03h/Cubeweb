"use client";

import { useEffect, useRef, useState } from "react";
import type { RobotHandle, RobotId } from "./robot/engine";

/**
 * A real-time 3D robot rendered with three.js.
 * Loads when it comes near the viewport (or at once with `eager`), pauses while
 * off-screen, and keeps the optional poster when WebGL is unavailable.
 */
export default function Robot3D({
  robot,
  className = "",
  eager = false,
  poster,
  onLoad,
}: {
  robot: RobotId;
  className?: string;
  eager?: boolean;
  poster?: React.ReactNode;
  onLoad?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const onLoadRef = useRef(onLoad);
  onLoadRef.current = onLoad;
  const [near, setNear] = useState(eager);
  const [loaded, setLoaded] = useState(false);

  // Start loading when close to the viewport.
  useEffect(() => {
    if (near || !box.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    if (!near || !stage.current) return;
    let handle: RobotHandle | null = null;
    let cancelled = false;
    let io: IntersectionObserver | null = null;

    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    if (!webgl) {
      onLoadRef.current?.();
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("./robot/engine")
      .then(({ mountRobot }) =>
        mountRobot(stage.current!, robot, {
          reducedMotion,
          onReady: () => {
            if (cancelled) return;
            setLoaded(true);
            onLoadRef.current?.();
          },
        }),
      )
      .then((h) => {
        if (cancelled) {
          h.dispose();
          return;
        }
        handle = h;
        io = new IntersectionObserver(([e]) => h.setActive(e.isIntersecting), { rootMargin: "100px" });
        io.observe(box.current!);
      })
      .catch(() => {
        // Keep the poster; let callers (the splash) carry on.
        if (!cancelled) onLoadRef.current?.();
      });

    return () => {
      cancelled = true;
      io?.disconnect();
      handle?.dispose();
    };
  }, [near, robot]);

  return (
    <div ref={box} className={/\b(absolute|fixed)\b/.test(className) ? className : `relative ${className}`}>
      {poster && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${loaded ? "opacity-0" : "opacity-100"}`}>
          {poster}
        </div>
      )}
      <div
        ref={stage}
        className={`absolute inset-0 transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
