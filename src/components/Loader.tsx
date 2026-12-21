"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EXPO: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function Loader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth easeOutQuart progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 120);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 850);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (done) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={
          exiting
            ? { clipPath: "inset(0% 0% 100% 0%)" }
            : { clipPath: "inset(0% 0% 0% 0%)" }
        }
        transition={{ duration: 0.75, ease: EXPO }}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "#0d0d0d",
          zIndex: 9998,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "var(--pad)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <motion.h1
            className="loader-text"
            initial={{ y: "105%", opacity: 0 }}
            animate={
              exiting
                ? { y: "-105%", opacity: 0 }
                : { y: "0%", opacity: 1 }
            }
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ margin: 0, lineHeight: 1 }}
          >
            ZIVSXDEV
          </motion.h1>
        </div>

        {/* Hairline progress track + counter */}
        <motion.div
          animate={{ opacity: exiting ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          style={{
            position: "absolute",
            bottom: "clamp(2rem, 5vw, 3.5rem)",
            left: "var(--pad)",
            right: "var(--pad)",
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "#f0ede8",
              opacity: 0.55,
              fontSize: "0.62rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            <span>TAUKIL AHMED — PORTFOLIO</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>
              {String(progress).padStart(3, "0")}%
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: "1px",
              backgroundColor: "rgba(240,237,232,0.16)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: "#f0ede8",
                transition: "width 0.08s linear",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
