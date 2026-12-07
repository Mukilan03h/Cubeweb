"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Mark from "@/public/brand/cube-mark.png";
import SplineScene from "./spline-scene";
import Genkub from "@/public/spline/genkub-poster.webp";

const KEY = "cubeai-splash-seen";
const MIN_MS = 2800; // let the robot finish a wave
const MAX_MS = 7000; // never hold visitors longer than this

/**
 * Opening screen: GENKUB waves hello, then the screen wipes upward to reveal the page.
 * Shown once per browser session; skipped for reduced motion (see the inline script in the layout).
 */
export default function Splash() {
  const [state, setState] = useState<"show" | "leaving" | "gone">("show");
  const ready = useRef(false);
  const started = useRef(0);

  const leave = useCallback(() => {
    setState((s) => (s === "show" ? "leaving" : s));
  }, []);

  useEffect(() => {
    if ((window as unknown as { __ui2NoSplash?: number }).__ui2NoSplash) {
      setState("gone");
      return;
    }
    started.current = performance.now();
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    document.documentElement.style.overflow = "hidden";
    // ?splash=hold keeps the screen open (for reviewing it).
    const hold = /[?&]splash=hold/.test(location.search);
    const max = hold ? undefined : setTimeout(leave, MAX_MS);
    const min = hold ? undefined : setTimeout(() => ready.current && leave(), MIN_MS);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && leave();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(max);
      clearTimeout(min);
      window.removeEventListener("keydown", onKey);
    };
  }, [leave]);

  useEffect(() => {
    if (state === "leaving") {
      document.documentElement.style.overflow = "";
      const t = setTimeout(() => setState("gone"), 1000);
      return () => clearTimeout(t);
    }
    if (state === "gone") document.documentElement.style.overflow = "";
  }, [state]);

  const onRobot = useCallback(() => {
    ready.current = true;
    if (/[?&]splash=hold/.test(location.search)) return;
    if (performance.now() - started.current >= MIN_MS) leave();
  }, [leave]);

  if (state === "gone") return null;

  return (
    <div
      className={`ui2-splash fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-100 ${state === "leaving" ? "is-leaving" : ""}`}
      role="dialog"
      aria-label="Welcome to CubeAI Solutions"
    >
      <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(60%_50%_at_50%_45%,#fff,transparent)]" aria-hidden="true" />
      <SplineScene
        scene="/spline/genkub.splinecode"
        eager
        onLoad={onRobot}
        className="h-[46vh] max-h-[440px] w-[min(92vw,560px)]"
        poster={<Image src={Genkub} alt="" fill priority sizes="560px" className="object-contain" />}
      />
      <div className="relative -mt-2 text-center">
        <p className="rise inline-flex items-center gap-2 text-sm text-gray-600" style={{ animationDelay: "200ms" }}>
          <Image src={Mark} alt="" width={18} height={18} />
          CubeAI Solutions
        </p>
        <p className="rise display mt-3 font-serif text-4xl text-gray-900 md:text-5xl" style={{ animationDelay: "350ms" }}>
          Hello, welcome.
        </p>
        <p className="rise display font-serif text-4xl text-gray-500 md:text-5xl" style={{ animationDelay: "500ms" }}>
          Let’s build what’s next.
        </p>
        <div className="mx-auto mt-8 h-px w-40 overflow-hidden bg-gray-300">
          <div className="bar h-full bg-gray-900" />
        </div>
      </div>
      <button
        type="button"
        onClick={leave}
        className="absolute bottom-6 right-6 rounded-full px-4 py-2 text-sm text-gray-600 ring-1 ring-gray-300 transition hover:bg-white hover:text-gray-900"
      >
        Skip intro
      </button>
    </div>
  );
}
