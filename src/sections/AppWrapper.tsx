"use client";

import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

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

        const lenis = new LenisClass({
          duration: 1.25,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.9,
          touchMultiplier: 1.5,
        });

        // Expose globally for smooth anchor & back-to-top navigation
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
            lenis.scrollTo(target, { offset: -40, duration: 1.35 });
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
      <ScrollProgressBar />
      <CustomCursor />
      {!loaderDone && <Loader onComplete={() => setLoaderDone(true)} />}
      <div>{children}</div>
    </>
  );
}
