"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SHUTTER_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export default function Loader({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [split, setSplit] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1050;
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setSplit(true), 100);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 900);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        pointerEvents: split ? "none" : "auto",
        overflow: "hidden",
      }}
    >
      {/* Top Shutter */}
      <motion.div
        initial={{ y: "0%" }}
        animate={split ? { y: "-100%" } : { y: "0%" }}
        transition={{ duration: 0.8, ease: SHUTTER_EASE }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "50.5%",
          backgroundColor: "#0d0d0d",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <motion.span
          className="loader-text"
          initial={{ y: "60%", opacity: 0, letterSpacing: "0.35em" }}
          animate={
            split
              ? { y: "-40%", opacity: 0, letterSpacing: "0.06em" }
              : { y: "50%", opacity: 1, letterSpacing: "0.1em" }
          }
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ lineHeight: 1, userSelect: "none" }}
        >
          ZIVSXDEV
        </motion.span>
      </motion.div>

      {/* Bottom Shutter */}
      <motion.div
        initial={{ y: "0%" }}
        animate={split ? { y: "100%" } : { y: "0%" }}
        transition={{ duration: 0.8, ease: SHUTTER_EASE }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50.5%",
          backgroundColor: "#0d0d0d",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          overflow: "hidden",
        }}
      >
        <motion.span
          className="loader-text"
          initial={{ y: "-60%", opacity: 0, letterSpacing: "0.35em" }}
          animate={
            split
              ? { y: "40%", opacity: 0, letterSpacing: "0.06em" }
              : { y: "-50%", opacity: 1, letterSpacing: "0.1em" }
          }
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ lineHeight: 1, userSelect: "none" }}
        >
          ZIVSXDEV
        </motion.span>

        {/* Kinetic counter + hairline */}
        <motion.div
          animate={{ opacity: split ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          style={{
            position: "absolute",
            bottom: "clamp(1.75rem, 5vw, 3rem)",
            left: "var(--pad)",
            right: "var(--pad)",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              color: "#f0ede8",
            }}
          >
            <span
              style={{
                fontSize: "0.6rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                opacity: 0.5,
              }}
            >
              TAUKIL AHMED · SAP ABAP &amp; FULL-STACK
            </span>
            <span
              style={{
                fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                fontVariantNumeric: "tabular-nums",
                lineHeight: 1,
                opacity: 0.9,
              }}
            >
              {String(progress).padStart(3, "0")}
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: "1.5px",
              backgroundColor: "rgba(240,237,232,0.16)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                backgroundColor: "#f0ede8",
                transition: "width 0.06s linear",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
