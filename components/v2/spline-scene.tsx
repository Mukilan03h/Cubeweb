"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The Spline runtime is large, so it loads only in the browser and only when needed.
const Spline = dynamic(() => import("./spline-inner"), { ssr: false });

/**
 * A self-hosted Spline scene that fades in once loaded.
 * Loads when it comes near the viewport (or at once with `eager`), and is skipped
 * when WebGL is unavailable; the optional poster stays visible in that case.
 */
export default function SplineScene({
  scene,
  className = "",
  eager = false,
  poster,
  onLoad,
}: {
  scene: string;
  className?: string;
  eager?: boolean;
  poster?: React.ReactNode;
  onLoad?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);
  const [loaded, setLoaded] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) setWebgl(false);
    } catch {
      setWebgl(false);
    }
  }, []);

  useEffect(() => {
    if (visible || !box.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!webgl) onLoad?.();
  }, [webgl, onLoad]);

  return (
    <div ref={box} className={/\b(absolute|fixed)\b/.test(className) ? className : `relative ${className}`}>
      {poster && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${loaded ? "opacity-0" : "opacity-100"}`}>
          {poster}
        </div>
      )}
      {visible && webgl && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}>
          <Spline
            scene={scene}
            onLoad={() => {
              setLoaded(true);
              onLoad?.();
            }}
          />
        </div>
      )}
    </div>
  );
}
