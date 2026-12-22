"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import { ScrollRule, ScrollPerspectiveCard, EXPO_EASE } from "@/components/MotionPrimitives";

const projects = [
  {
    number: "01",
    title: "project\none",
    subtitle: "AutoServe — Vehicle Service Management System",
    tags: ["SAP ABAP", "Dynpro", "ALV", "DDIC", "Open SQL", "Lock Objects"],
    description: "End-to-end Module Pool application covering vehicle registration, service job cards, and billing, backed by custom DDIC tables (ZSVC_*) and transaction code ZSVC. Designed Dynpro screens 0100–0400 with PBO/PAI logic, input validation, Create/Change/Display modes, Table Control for service items, ALV Job List with double-click navigation, Lock Object EZSVC_JOB to prevent concurrent edits, and invoice output with subtotal, GST, and total.",
    href: "https://github.com/zivsxdev",
    year: "2026",
    category: "SAP ABAP",
  },
  {
    number: "02",
    title: "project\ntwo",
    subtitle: "PO Print Automation (SAP SmartForms)",
    tags: ["SAP ABAP", "SmartForms", "SAP MM", "Print Program", "TOP Include"],
    description: "Implemented a SmartForm with a custom print (driver) program and TOP include to produce Purchase Order printouts from SAP MM data, removing manual formatting steps.",
    href: "https://github.com/zivsxdev",
    year: "2026",
    category: "SAP ABAP",
  },
  {
    number: "03",
    title: "project\nthree",
    subtitle: "AI Resume Analyzer (Full-Stack)",
    tags: ["Next.js", "React", "TypeScript", "Puter.js AI", "PDF Parsing"],
    description: "Built a web app that parses PDF resumes and returns ATS scores and keyword-gap suggestions using AI-based evaluation.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "Full-Stack / AI",
  },
  {
    number: "04",
    title: "project\nfour",
    subtitle: "ZIVSXSEO — Smart SEO Intelligence Suite",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Gemini AI", "JWT"],
    description: "Comprehensive SEO monitoring platform featuring AI-driven website analysis, keyword tracking, ranking history, and automated optimization recommendations.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "Full-Stack / AI",
  },
  {
    number: "05",
    title: "project\nfive",
    subtitle: "Social Media Automation Platform",
    tags: ["React", "Node.js", "Express", "MongoDB", "OAuth2", "AI APIs"],
    description: "AI-powered social media automation platform with AI-generated content creation, automated post scheduling, and multi-account management via secure OAuth2 authentication across third-party APIs.",
    href: "https://github.com/zivsxdev",
    year: "2025",
    category: "AI / Full-Stack",
  },
];

function ProjectRow({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 150, damping: 26 });
  const numY = useTransform(smooth, [0, 1], [32, -32]);
  const numX = useTransform(smooth, [0, 1], [12, -12]);

  return (
    <ScrollPerspectiveCard>
      <motion.a
        ref={ref}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor-label="VIEW"
        whileHover="hover"
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.3, ease: EXPO_EASE }}
        style={{
          display: "block",
          position: "relative",
          padding: "clamp(2rem, 5vw, 4rem) clamp(0rem, 1.5vw, 1rem)",
          textDecoration: "none", color: "var(--ink)",
          overflow: "hidden",
        }}
      >
      <ScrollRule delay={index * 0.04} opacity={0.14} style={{ position: "absolute", top: 0, left: 0, right: 0 }} />

      {/* Subtle hover background wash */}
      <motion.div
        aria-hidden="true"
        variants={{ hover: { opacity: 1, scaleY: 1 } }}
        initial={{ opacity: 0, scaleY: 0.96 }}
        transition={{ duration: 0.4, ease: EXPO_EASE }}
        style={{
          position: "absolute",
          inset: "1px 0 0 0",
          background: "rgba(13,13,13,0.03)",
          transformOrigin: "center",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Mobile layout: stacked. MD+: 3-col grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", position: "relative", zIndex: 1 }}
        className="md:!grid md:!grid-cols-[60px_1fr_180px] md:!gap-12 md:!items-start">

        {/* Vertical category label — hidden on mobile */}
        <div className="hidden md:block" style={{ paddingTop: "0.25rem" }}>
          <span className="vertical-text label-sm" style={{ opacity: 0.28, fontSize: "0.52rem" }}>
            {project.category}
          </span>
        </div>

        {/* Center */}
        <div>
          {/* Mobile: show category inline */}
          <p className="label-sm md:hidden" style={{ opacity: 0.38, marginBottom: "0.6rem" }}>
            {project.category}
          </p>

          <motion.h2
            className="display-lg project-title-hover"
            variants={{ hover: { x: 8 } }}
            transition={{ duration: 0.4 }}
            style={{ whiteSpace: "pre-line", marginBottom: "1.25rem" }}
          >
            {project.title}
          </motion.h2>

          <p style={{
            fontSize: "clamp(0.75rem, 2vw, 0.82rem)",
            opacity: 0.58, maxWidth: "480px", lineHeight: 1.65,
            marginBottom: "1.25rem",
          }}>
            {project.description}
          </p>

          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {project.tags.map((tag) => (
              <span key={tag} style={{
                fontSize: "0.58rem", fontWeight: 600,
                letterSpacing: "0.13em", textTransform: "uppercase",
                border: "1px solid rgba(13,13,13,0.22)",
                padding: "0.28rem 0.6rem", opacity: 0.65,
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right meta */}
        <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
          className="md:!flex-col md:!items-end md:!justify-between">
          <motion.span
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4.5rem)", fontWeight: 900,
              opacity: 0.08, lineHeight: 1, letterSpacing: "-0.04em",
              y: numY,
              x: numX,
              display: "inline-block",
              willChange: "transform",
            }}
          >
            {project.number}
          </motion.span>
          <div style={{ textAlign: "right" }}>
            <p className="label-sm" style={{ opacity: 0.32 }}>{project.year}</p>
            <p style={{ fontSize: "0.72rem", opacity: 0.48, marginTop: "0.2rem" }}>{project.subtitle}</p>
            <motion.span
              variants={{ hover: { opacity: 1, x: 0 } }}
              initial={{ opacity: 0, x: -6 }}
              style={{
                display: "inline-block",
                fontSize: "0.62rem", fontWeight: 600,
                letterSpacing: "0.14em", textTransform: "uppercase",
                marginTop: "0.6rem",
                borderBottom: "1px solid var(--ink)", paddingBottom: "2px",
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
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  return (
    <section id="projects" ref={ref} style={{
      padding: "0 var(--pad) clamp(4rem, 10vw, 8rem)",
      maxWidth: "1400px", margin: "0 auto",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "0.5rem" }}>
        <motion.p className="label-sm"
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 0.38, y: 0 } : {}}
          transition={{ duration: 0.7 }}>
          — SELECTED WORK
        </motion.p>
        <motion.p className="label-sm"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 0.28, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}>
          {projects.length} PROJECTS
        </motion.p>
      </div>
      <div>
        {projects.map((p, i) => <ProjectRow key={p.number} project={p} index={i} />)}
        <ScrollRule opacity={0.13} />
      </div>
    </section>
  );
}
