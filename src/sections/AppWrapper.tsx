"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import AmbientField from "@/components/AmbientField";
import TouchRipple from "@/components/TouchRipple";
import { ScrollProgressBar, ScrollHUD } from "@/components/MotionPrimitives";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const [loaderDone, setLoaderDone] = useState(false);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    const initLenis = async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const mod = await import("lenis" as any);
        const LenisClass = mod.default ?? mod.Lenis ?? mod;
        if (typeof LenisClass !== "function") return;

        // Tuned for ultra-fluid mobile touch inertia + buttery desktop wheel glide
        const lenis = new LenisClass({
          lerp: 0.085,
          duration: 1.3,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          syncTouch: true,
          syncTouchLerp: 0.075,
          touchInertiaMultiplier: 28,
          wheelMultiplier: 0.95,
          touchMultiplier: 1.55,
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).__lenis = lenis;

        let rafId: number;
        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        // Intercept in-page hash links for butter-smooth Lenis scrolling
        const onAnchorClick = (e: MouseEvent) => {
          const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
          if (!anchor) return;
          const href = anchor.getAttribute("href");
          if (!href || href === "#") return;
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -40, duration: 1.4 });
          }
        };

        document.addEventListener("click", onAnchorClick);

        cleanup = () => {
          document.removeEventListener("click", onAnchorClick);
          cancelAnimationFrame(rafId);
          lenis.destroy();
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          delete (window as any).__lenis;
        };
      } catch {
        // Fallback to native scroll
      }
    };

    initLenis();
    return () => cleanup?.();
  }, []);

  return (
    <>
      <AmbientField />
      <TouchRipple />
      <ScrollProgressBar />
      <ScrollHUD />
      <CustomCursor />
      {!loaderDone && <Loader onComplete={() => setLoaderDone(true)} />}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </>
  );
}
