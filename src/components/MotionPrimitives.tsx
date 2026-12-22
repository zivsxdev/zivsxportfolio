"use client";

import { useRef, useEffect, useState, ReactNode, CSSProperties } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useVelocity,
  useTransform,
  useAnimationFrame,
  useInView,
} from "framer-motion";

export const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const DRAMATIC_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Razor-thin spring-smoothed scroll progress bar pinned to top of viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2.5px",
        backgroundColor: "var(--ink)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 1000,
        pointerEvents: "none",
      }}
    />
  );
}

/**
 * Floating mobile + desktop editorial Scroll HUD pill.
 * Displays live scroll percentage, circular progress ring, and active section label.
 */
export function ScrollHUD() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const [percent, setPercent] = useState(0);
  const [section, setSection] = useState("TOP");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsub = smoothProgress.on("change", (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      setPercent(Math.round(clamped * 100));
      setVisible(clamped > 0.015);

      if (clamped < 0.12) setSection("HERO");
      else if (clamped < 0.34) setSection("ABOUT");
      else if (clamped < 0.58) setSection("WORK");
      else if (clamped < 0.70) setSection("GITHUB");
      else if (clamped < 0.82) setSection("REVIEWS");
      else if (clamped < 0.92) setSection("FAQ");
      else setSection("CONTACT");
    });
    return () => unsub();
  }, [smoothProgress]);

  const circumference = 2 * Math.PI * 8;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  const scrollToTop = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const lenis = (window as any).__lenis;
    if (lenis && typeof lenis.scrollTo === "function") {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll progress indicator — tap to return to top"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={
        visible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 24, scale: 0.9 }
      }
      whileTap={{ scale: 0.93 }}
      transition={{ duration: 0.45, ease: EXPO_EASE }}
      style={{
        position: "fixed",
        right: "clamp(0.85rem, 3vw, 1.75rem)",
        bottom: "clamp(0.9rem, 3vw, 1.75rem)",
        zIndex: 450,
        display: "flex",
        alignItems: "center",
        gap: "0.55rem",
        padding: "0.45rem 0.8rem 0.45rem 0.55rem",
        background: "rgba(13, 13, 13, 0.9)",
        color: "var(--paper)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(240, 237, 232, 0.16)",
        borderRadius: "999px",
        cursor: "pointer",
        pointerEvents: visible ? "auto" : "none",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.18)",
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          stroke="rgba(240,237,232,0.2)"
          strokeWidth="1.6"
        />
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          stroke="#f0ede8"
          strokeWidth="1.6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <span
        style={{
          fontSize: "0.56rem",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          opacity: 0.72,
          minWidth: "46px",
          textAlign: "left",
        }}
      >
        {section}
      </span>
      <span
        style={{
          fontSize: "0.58rem",
          fontWeight: 800,
          letterSpacing: "0.08em",
          fontVariantNumeric: "tabular-nums",
          opacity: 0.95,
        }}
      >
        {String(percent).padStart(2, "0")}%
      </span>
    </motion.button>
  );
}

/**
 * Editorial masked line reveal: text rises cleanly out of an overflow-hidden mask.
 */
export function RevealLine({
  children,
  delay = 0,
  duration = 0.9,
  trigger = true,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  trigger?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={className}
      style={{
        display: "block",
        overflow: "hidden",
        paddingBottom: "0.06em",
        marginBottom: "-0.06em",
        ...style,
      }}
    >
      <motion.span
        style={{ display: "block", willChange: "transform, opacity" }}
        initial={{ y: "108%", opacity: 0.001 }}
        animate={trigger ? { y: "0%", opacity: 1 } : { y: "108%", opacity: 0.001 }}
        transition={{ duration, delay, ease: EXPO_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * 3D per-character kinetic split text reveal.
 * Each letter flips and rises out of its mask with exponential stagger.
 */
export function SplitTextReveal({
  text,
  trigger = true,
  delay = 0,
  stagger = 0.032,
  duration = 0.85,
  style,
}: {
  text: string;
  trigger?: boolean;
  delay?: number;
  stagger?: number;
  duration?: number;
  style?: CSSProperties;
}) {
  const chars = Array.from(text);
  return (
    <span
      aria-label={text}
      style={{
        display: "inline-flex",
        overflow: "hidden",
        perspective: "600px",
        paddingBottom: "0.08em",
        marginBottom: "-0.08em",
        ...style,
      }}
    >
      {chars.map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            transformOrigin: "bottom center",
            willChange: "transform, opacity",
            whiteSpace: char === " " ? "pre" : undefined,
          }}
          initial={{ y: "115%", rotateX: -75, opacity: 0 }}
          animate={
            trigger
              ? { y: "0%", rotateX: 0, opacity: 1 }
              : { y: "115%", rotateX: -75, opacity: 0 }
          }
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: EXPO_EASE,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Scroll-driven 3D perspective card.
 * Tilts, scales, and rises organically in 3D space as it scrolls through the viewport.
 * Engineered specifically to feel vivid and physical on mobile touch scrolling.
 */
export function ScrollPerspectiveCard({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 28, mass: 0.35 });
  const rotateX = useTransform(smooth, [0, 0.45, 0.55, 1], [11, 0, 0, -7]);
  const scale = useTransform(smooth, [0, 0.42, 0.65, 1], [0.94, 1, 1, 0.97]);
  const y = useTransform(smooth, [0, 0.45, 1], [28, 0, -14]);
  const opacity = useTransform(smooth, [0, 0.22, 0.85, 1], [0.45, 1, 1, 0.72]);

  return (
    <div style={{ perspective: "1100px" }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX,
          scale,
          y,
          opacity,
          transformStyle: "preserve-3d",
          willChange: "transform, opacity",
          ...style,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Liquid velocity skew wrapper: subtly bends content on fast flick-scrolls (mobile & desktop)
 * and springs smoothly back to zero when scrolling stops.
 */
export function VelocitySkew({
  children,
  maxSkew = 2.2,
  style,
  className,
}: {
  children: ReactNode;
  maxSkew?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 220,
    damping: 32,
    mass: 0.4,
  });
  const skewY = useTransform(smoothVelocity, [-2400, 2400], [-maxSkew, maxSkew]);

  return (
    <motion.div
      className={className}
      style={{
        skewY,
        transformOrigin: "center center",
        willChange: "transform",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-velocity & direction-reactive infinite kinetic typography ticker.
 * Swiping up or down on mobile visibly accelerates and reverses the marquee in real time.
 */
export function KineticMarquee({
  items,
  baseSpeed = 35,
  reverse = false,
  fontSize = "clamp(1.25rem, 5vw, 2.75rem)",
  opacity = 0.14,
  outlined = false,
}: {
  items: string[];
  baseSpeed?: number;
  reverse?: boolean;
  fontSize?: string;
  opacity?: number;
  outlined?: boolean;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4.5], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-8, 8]);
  const directionFactor = useRef<number>(reverse ? -1 : 1);

  useAnimationFrame((_, delta) => {
    const vel = velocityFactor.get();
    if (vel < -0.15) directionFactor.current = reverse ? 1 : -1;
    else if (vel > 0.15) directionFactor.current = reverse ? -1 : 1;

    let moveBy = directionFactor.current * (baseSpeed / 1000) * delta;
    moveBy += directionFactor.current * Math.abs(vel) * (delta / 1000) * 18;

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      style={{
        overflow: "hidden",
        width: "100%",
        userSelect: "none",
        pointerEvents: "none",
      }}
    >
      <motion.div
        style={{
          display: "inline-flex",
          whiteSpace: "nowrap",
          x,
          skewX,
          willChange: "transform",
        }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            style={{
              fontSize,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginRight: "clamp(1.25rem, 3vw, 2.5rem)",
              opacity,
              color: outlined ? "transparent" : "var(--ink)",
              WebkitTextStroke: outlined ? "1px var(--ink)" : undefined,
              lineHeight: 1.05,
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Self-drawing horizontal hairline divider triggered on scroll into view.
 */
export function ScrollRule({
  delay = 0,
  opacity = 0.14,
  style,
}: {
  delay?: number;
  opacity?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-6%" });

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
      transition={{ duration: 0.95, delay, ease: EXPO_EASE }}
      style={{
        height: "1px",
        width: "100%",
        backgroundColor: `rgba(13,13,13,${opacity})`,
        transformOrigin: "left center",
        ...style,
      }}
    />
  );
}

/**
 * Spring-physics magnetic wrapper for buttons, CTAs, and interactive links.
 */
export function Magnetic({
  children,
  strength = 0.28,
  style,
  className,
}: {
  children: ReactNode;
  strength?: number;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        display: "inline-block",
        x: springX,
        y: springY,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-scrubbed word-by-word ink reveal (Apple / Studio Freight style).
 * As you scroll through the paragraph, each word smoothly illuminates from 14% to 100% opacity.
 */
function ScrubWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 0.92]);
  const y = useTransform(progress, range, [4, 0]);
  return (
    <motion.span
      style={{
        display: "inline-block",
        marginRight: "0.3em",
        opacity,
        y,
        willChange: "opacity, transform",
      }}
    >
      {word}
    </motion.span>
  );
}

export function ScrubbedText({
  text,
  style,
  className,
}: {
  text: string;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.92", "end 0.55"],
  });

  const words = text.split(" ");
  return (
    <p ref={ref} className={className} style={{ ...style }}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1 / words.length + 0.08);
        return (
          <ScrubWord
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
}

/**
 * Giant scroll-driven horizontal parallax watermark band behind sections.
 */
export function ScrollGhostTitle({
  text,
  direction = 1,
  opacity = 0.04,
}: {
  text: string;
  direction?: 1 | -1;
  opacity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const x = useTransform(
    smooth,
    [0, 1],
    direction === 1 ? ["-12%", "12%"] : ["12%", "-12%"]
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        overflow: "hidden",
        width: "100%",
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <motion.div
        style={{
          x,
          fontSize: "clamp(4rem, 16vw, 13rem)",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          lineHeight: 0.85,
          whiteSpace: "nowrap",
          opacity,
          willChange: "transform",
          textTransform: "uppercase",
        }}
      >
        {text}
      </motion.div>
    </div>
  );
}
