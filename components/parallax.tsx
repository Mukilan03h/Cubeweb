"use client";

import { useEffect, useRef } from "react";

/**
 * Moves its children vertically as the page scrolls.
 * speed > 0 drifts slower than the page (sits "behind"), speed < 0 drifts faster (sits "in front").
 * Measures the parent box, not itself, so the transform never feeds back into the measurement.
 * Does nothing for visitors who prefer reduced motion.
 */
export default function Parallax({
  speed = 0.15,
  className = "",
  children,
  ...rest
}: {
  speed?: number;
  className?: string;
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = parent.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const offset = r.top + r.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(offset * speed).toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`} {...rest}>
      {children}
    </div>
  );
}
