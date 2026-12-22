"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  ScrollPerspectiveCard,
  ScrollGhostTitle,
  SplitTextReveal,
  EXPO_EASE,
} from "@/components/MotionPrimitives";

const projects = [
  {
    number: "01",
    title: "project\none",
    subtitle: "AutoServe — Vehicle Service Management System",
    tags: ["SAP ABAP", "Dynpro", "ALV", "DDIC", "Open SQL", "Lock Objects"],
    description:
      "End-to-end Module Pool application covering vehicle registration, service job cards, and billing, backed by custom DDIC tables (ZSVC_*) and transaction code ZSVC. Designed Dynpro screens 0100–0400 with PBO/PAI logic, input validation, Create/Change/Display modes, Table Control for service items, ALV Job List with double-click navigation, Lock Object EZSVC_JOB to prevent concurrent edits, and invoice output with subtotal, GST, and total.",
    href: "https://github.com/zivsxdev",
    year: "2026",
    category: "SAP ABAP",
  },
  {
    number: "02",
    title: "project\ntwo",
    subtitle: "PO Print Automation (SAP SmartForms)",
    tags: ["SAP ABAP", "SmartForms", "SAP MM", "Print Program", "TOP Include"],
    description:
      "Implemented a SmartForm with a custom print (driver) program and TOP include to produce Purchase Order printouts from SAP MM data, removing manual formatting steps.",
    href: "https://github.com/zivsxdev",
    year: "2026",
    category: "SAP ABAP",
  },
  {
    number: "03",
    title: "project\nthree",
    subtitle: "AI Resume Analyzer (Full-Stack)",
    tags: ["Next.js", "React", "TypeScript", "Puter.js AI", "PDF Parsing"],
    description:
      "Built a web app that parses PDF resumes and returns ATS scores and keyword-gap suggestions using AI-based evaluation.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "Full-Stack / AI",
  },
  {
    number: "04",
    title: "project\nfour",
    subtitle: "ZIVSXSEO — Smart SEO Intelligence Suite",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Gemini AI", "JWT"],
    description:
      "Comprehensive SEO monitoring platform featuring AI-driven website analysis, keyword tracking, ranking history, and automated optimization recommendations.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "Full-Stack / AI",
  },
  {
    number: "05",
    title: "project\nfive",
    subtitle: "Social Media Automation Platform",
    tags: ["React", "Node.js", "Express", "MongoDB", "OAuth2", "AI APIs"],
    description:
      "AI-powered social media automation platform with AI-generated content creation, automated post scheduling, and multi-account management via secure OAuth2 authentication across third-party APIs.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "AI / Full-Stack",
  },
];

function ProjectRow({ project }: { project: (typeof projects)[0] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });
  const numY = useTransform(smooth, [0, 1], [36, -36]);
  const numX = useTransform(smooth, [0, 1], [16, -16]);

  return (
    <ScrollPerspectiveCard>
      <motion.a
        ref={ref}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label="VIEW"
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: EXPO_EASE }}
        style={{
          display: "block",
          position: "relative",
          padding: "clamp(2rem, 5vw, 4rem) clamp(0.25rem, 2vw, 1.25rem)",
          textDecoration: "none",
          color: "var(--paper)",
          borderTop: "1px solid rgba(240,237,232,0.14)",
          overflow: "hidden",
        }}
      >
        {/* Subtle luminous hover wash on dark surface */}
        <motion.div
          aria-hidden="true"
          variants={{ hover: { opacity: 1, scaleY: 1 } }}
          initial={{ opacity: 0, scaleY: 0.95 }}
          transition={{ duration: 0.4, ease: EXPO_EASE }}
          style={{
            position: "absolute",
            inset: "1px 0 0 0",
            background: "rgba(240,237,232,0.045)",
            transformOrigin: "center",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Mobile layout: stacked. MD+: 3-col grid */}
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.25rem", position: "relative", zIndex: 1 }}
          className="md:!grid md:!grid-cols-[60px_1fr_200px] md:!gap-12 md:!items-start"
        >
          {/* Vertical category label — hidden on mobile */}
          <div className="hidden md:block" style={{ paddingTop: "0.25rem" }}>
            <span className="vertical-text label-sm" style={{ opacity: 0.35, fontSize: "0.52rem" }}>
              {project.category}
            </span>
          </div>

          {/* Center */}
          <div>
            {/* Mobile: show category inline */}
            <p className="label-sm md:hidden" style={{ opacity: 0.45, marginBottom: "0.6rem" }}>
              {project.category}
            </p>

            <motion.h2
              className="display-lg"
              variants={{ hover: { x: 10 } }}
              transition={{ duration: 0.4, ease: EXPO_EASE }}
              style={{ whiteSpace: "pre-line", marginBottom: "1.25rem", color: "var(--paper)" }}
            >
              {project.title}
            </motion.h2>

            <p
              style={{
                fontSize: "clamp(0.76rem, 2vw, 0.84rem)",
                opacity: 0.65,
                maxWidth: "500px",
                lineHeight: 1.7,
                marginBottom: "1.35rem",
              }}
            >
              {project.description}
            </p>

            <div style={{ display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.58rem",
                    fontWeight: 600,
                    letterSpacing: "0.13em",
                    textTransform: "uppercase",
                    border: "1px solid rgba(240,237,232,0.24)",
                    padding: "0.3rem 0.65rem",
                    opacity: 0.78,
                    color: "var(--paper)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right meta */}
          <div
            style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
            className="md:!flex-col md:!items-end md:!justify-between"
          >
            <motion.span
              style={{
                fontSize: "clamp(2.4rem, 6vw, 4.75rem)",
                fontWeight: 900,
                opacity: 0.14,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                y: numY,
                x: numX,
                display: "inline-block",
                willChange: "transform",
              }}
            >
              {project.number}
            </motion.span>
            <div style={{ textAlign: "right" }}>
              <p className="label-sm" style={{ opacity: 0.42 }}>
                {project.year}
              </p>
              <p style={{ fontSize: "0.74rem", opacity: 0.68, marginTop: "0.2rem" }}>
                {project.subtitle}
              </p>
              <motion.span
                variants={{ hover: { opacity: 1, x: 0 } }}
                initial={{ opacity: 0.55, x: -4 }}
                style={{
                  display: "inline-block",
                  fontSize: "0.62rem",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginTop: "0.65rem",
                  borderBottom: "1px solid var(--paper)",
                  paddingBottom: "2px",
                }}
              >
                View →
              </motion.span>
            </div>
          </div>
        </div>
      </motion.a>
    </ScrollPerspectiveCard>
  );
}

export default function Projects() {
  const wrapperRef = useRef<HTMLElement>(null);
  const inView = useInView(wrapperRef, { once: true, margin: "-6%" });

  // Scroll-driven Dark-Mode Takeover morph (rounded card -> full-bleed dark -> rounded exit)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "start 0.2", "end 0.85", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const borderRadius = useTransform(smooth, [0, 0.25, 0.82, 1], [36, 0, 0, 36]);
  const scale = useTransform(smooth, [0, 0.22, 0.85, 1], [0.94, 1, 1, 0.96]);

  // Interactive pointer/touch radial spotlight inside dark chamber
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 26 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 26 });
  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(240,237,232,0.085), transparent 65%)`;

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      id="projects"
      ref={wrapperRef}
      style={{
        padding: "clamp(1rem, 3vw, 2rem) 0 clamp(3rem, 8vw, 5rem)",
        position: "relative",
      }}
    >
      <motion.div
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        style={{
          backgroundColor: "#0d0d0d",
          color: "var(--paper)",
          borderRadius,
          scale,
          position: "relative",
          overflow: "hidden",
          padding: "clamp(3.5rem, 9vw, 7rem) var(--pad) clamp(4rem, 10vw, 7.5rem)",
          willChange: "transform, border-radius",
        }}
      >
        {/* Dynamic touch/cursor spotlight */}
        <motion.div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: spotlightBg,
            pointerEvents: "none",
            zIndex: 0,
          }}
        />

        {/* Giant parallax ghost typography */}
        <div
          style={{
            position: "absolute",
            top: "clamp(1.5rem, 4vw, 3rem)",
            left: 0,
            right: 0,
            color: "var(--paper)",
            zIndex: 0,
          }}
        >
          <ScrollGhostTitle text="SELECTED WORKS · SAP ABAP · FULL-STACK" direction={-1} opacity={0.05} />
        </div>

        <div style={{ maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "clamp(2rem, 5vw, 3.5rem)",
            }}
          >
            <div>
              <motion.p
                className="label-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 0.45, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EXPO_EASE }}
                style={{ marginBottom: "0.75rem" }}
              >
                — SELECTED WORK
              </motion.p>
              <h2 className="display-md" style={{ color: "var(--paper)" }}>
                <SplitTextReveal text="Featured" trigger={inView} delay={0.04} stagger={0.035} />{" "}
                <SplitTextReveal text="Projects" trigger={inView} delay={0.18} stagger={0.035} />
              </h2>
            </div>
            <motion.p
              className="label-sm"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 0.4, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.12 }}
            >
              0{projects.length} CASE STUDIES
            </motion.p>
          </div>

          <div>
            {projects.map((p) => (
              <ProjectRow key={p.number} project={p} />
            ))}
            <div style={{ borderTop: "1px solid rgba(240,237,232,0.14)" }} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
