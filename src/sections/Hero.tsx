"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import DecryptedText from "@/components/DecryptedText";
import { SplitTextReveal, Magnetic, EXPO_EASE } from "@/components/MotionPrimitives";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });
  const scrollOpacity = useTransform(smoothScroll, [0, 0.72], [1, 0]);
  const yTitle = useTransform(smoothScroll, [0, 1], [0, -140]);
  const scaleTitle = useTransform(smoothScroll, [0, 1], [1, 0.86]);
  const rotateXTitle = useTransform(smoothScroll, [0, 1], [0, 14]);
  const xPort = useTransform(smoothScroll, [0, 1], ["0%", "-18%"]);
  const xFolio = useTransform(smoothScroll, [0, 1], ["0%", "18%"]);
  const yPhoto = useTransform(smoothScroll, [0, 1], [0, -85]);
  const scalePhoto = useTransform(smoothScroll, [0, 1], [1, 1.16]);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const linkStyle: React.CSSProperties = {
    fontSize: "0.65rem",
    fontWeight: 600,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "var(--ink)",
    textDecoration: "none",
    borderBottom: "1px solid var(--ink)",
    paddingBottom: "2px",
    whiteSpace: "nowrap",
    display: "inline-block",
  };

  return (
    <section
      ref={containerRef}
      style={{
        height: "100svh",
        position: "relative",
        overflow: "hidden",
        display: "grid",
        gridTemplateRows: "1fr auto auto",
        paddingLeft: "var(--pad)",
        paddingRight: "var(--pad)",
        paddingBottom: "clamp(5rem, 12vw, 7rem)",
        paddingTop: "60px",
      }}
    >
      {/* PHOTO — full on desktop, subtle parallax watermark on mobile */}
      <motion.div
        className="opacity-25 md:opacity-100"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "min(78vw, 680px)",
          y: yPhoto,
          scale: scalePhoto,
          opacity: scrollOpacity,
          pointerEvents: "none",
          zIndex: 0,
        }}
        initial={{ opacity: 0, x: 40, scale: 1.08, filter: "blur(14px)" }}
        animate={
          loaded
            ? { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, x: 40, scale: 1.08, filter: "blur(14px)" }
        }
        transition={{ duration: 1.25, delay: 0.15, ease: EXPO_EASE }}
      >
        <Image
          src="/hero3.jpg"
          alt="zivsxdev"
          fill
          priority
          style={{
            objectFit: "contain",
            objectPosition: "right bottom",
            mixBlendMode: "multiply",
            filter: "grayscale(100%) contrast(1.05)",
          }}
        />
      </motion.div>

      {/* ROW 1 — empty spacer */}
      <div />

      {/* ROW 2 — title with 3D zoom-through + horizontal split scroll exit */}
      <div style={{ perspective: "1000px", position: "relative", zIndex: 2 }}>
      <motion.div
        style={{
          y: yTitle,
          scale: scaleTitle,
          rotateX: rotateXTitle,
          opacity: scrollOpacity,
          transformOrigin: "left center",
          willChange: "transform, opacity",
        }}
      >
        <motion.p
          className="label-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={loaded ? { opacity: 0.45, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 0.25, duration: 0.9, ease: EXPO_EASE }}
          style={{ marginBottom: "clamp(0.75rem, 2vw, 1.5rem)" }}
        >
          <DecryptedText
            text="ZIVSXDEV — 2026"
            animateOn="view"
            sequential
            speed={38}
          />
        </motion.p>

        {/* 
          Mobile: full width, very large
          Desktop: maxWidth 58vw to leave room for photo
        */}
        <h1
          style={{
            color: "var(--ink)",
            lineHeight: 0.88,
            fontWeight: 900,
            letterSpacing: "-0.04em",
            fontSize: "clamp(5.5rem, 22vw, 16rem)",
            maxWidth: "min(58vw, 9999px)",
          }}
          className="md:max-w-[58vw] max-w-full"
        >
          <motion.span style={{ display: "block", x: xPort, willChange: "transform" }}>
            <SplitTextReveal text="port" trigger={loaded} delay={0.04} stagger={0.055} duration={0.95} />
          </motion.span>
          <motion.span style={{ display: "block", x: xFolio, willChange: "transform" }}>
            <SplitTextReveal text="folio" trigger={loaded} delay={0.22} stagger={0.05} duration={0.95} />
          </motion.span>
        </h1>

        {/* Desktop subtitle */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={loaded ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          style={{ display: "none" }}
          className="md:!flex"
        >
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              flexWrap: "wrap",
              marginTop: "2rem",
              gap: "2rem",
              alignItems: "flex-end",
              maxWidth: "55%",
            }}
          >
            <p
              style={{
                fontSize: "0.78rem",
                maxWidth: "260px",
                lineHeight: 1.6,
                opacity: 0.55,
                textAlign: "right",
              }}
            >
              SAP ABAP Developer (S/4HANA, CDS, RAP, OData &amp; IDoc) &amp;
              Full-Stack Developer from Chhattisgarh, India.
            </p>
            <Magnetic strength={0.3}>
              <motion.a
                href="#projects"
                style={linkStyle}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.25, ease: EXPO_EASE }}
              >
                View Work →
              </motion.a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Mobile: description + CTA below title */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ delay: 1, duration: 0.8 }}
          style={{
            marginTop: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
          className="md:!hidden"
        >
          <p
            style={{
              fontSize: "0.75rem",
              lineHeight: 1.65,
              opacity: 0.55,
              maxWidth: "280px",
            }}
          >
            SAP ABAP Developer (S/4HANA, CDS, RAP, OData &amp; IDoc) &amp;
            Full-Stack Developer from Chhattisgarh, India.
          </p>
          <motion.a href="#projects" style={linkStyle}>
            View Work
          </motion.a>
        </motion.div>
      </motion.div>
      </div>

      {/* ROW 3 — category labels */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={loaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.5rem",
          zIndex: 10,
          position: "relative",
          paddingTop: "1rem",
        }}
      >
        {["SAP ABAP", "S/4HANA · RAP", "Full-Stack Dev", "Creative Tech"].map(
          (label) => (
            <span key={label} className="label-sm" style={{ opacity: 0.45 }}>
              {label}
            </span>
          )
        )}
      </motion.div>

      {/* Scroll indicator desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.4, duration: 1 }}
        style={{
          position: "absolute",
          right: "var(--pad)",
          top: "50%",
          transform: "translateY(-50%)",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          display: "none",
          zIndex: 10,
        }}
        className="md:!flex"
      >
        <span className="vertical-text label-sm" style={{ opacity: 0.3 }}>
          SCROLL
        </span>
        <div
          style={{
            width: "1px",
            height: "64px",
            background: "rgba(13,13,13,0.12)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            className="animate-scroll-line"
            style={{
              width: "100%",
              height: "100%",
              background: "var(--ink)",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}