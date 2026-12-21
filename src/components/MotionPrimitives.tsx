"use client";

import { useRef, ReactNode, CSSProperties } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
  useInView,
} from "framer-motion";

export const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Razor-thin spring-smoothed scroll progress indicator pinned to top of viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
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
        height: "2px",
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
