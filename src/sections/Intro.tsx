"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform, useSpring } from "framer-motion";
import Image from "next/image";
import {
  ScrollRule,
  KineticMarquee,
  VelocitySkew,
  ScrubbedText,
  ScrollGhostTitle,
  EXPO_EASE,
} from "@/components/MotionPrimitives";

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <ScrollRule opacity={0.14} style={{ marginBottom: "0.7rem" }} />
      <p className="label-sm" style={{ opacity: 0.38, marginBottom: "0.85rem" }}>
        {label}
      </p>
      {children}
    </div>
  );
}

export default function Intro() {
  const ref = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  const { scrollYProgress: photoProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const smoothPhoto = useSpring(photoProgress, { stiffness: 140, damping: 26 });
  const photoY = useTransform(smoothPhoto, [0, 1], ["-9%", "9%"]);
  const photoScale = useTransform(smoothPhoto, [0, 0.5, 1], [1.16, 1.03, 1.1]);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 32 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
    transition: { duration: 0.85, delay, ease: EXPO_EASE },
  });

  return (
    <>
      {/* Kinetic scroll-velocity & direction-reactive typography band */}
      <div
        style={{
          borderTop: "1px solid rgba(13,13,13,0.1)",
          borderBottom: "1px solid rgba(13,13,13,0.1)",
          padding: "clamp(0.85rem, 2.5vw, 1.4rem) 0",
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          overflow: "hidden",
        }}
      >
        <KineticMarquee
          items={["SAP ABAP", "·", "S/4HANA", "·", "CDS VIEWS", "·", "RAP", "·", "ODATA", "·", "IDOC", "·"]}
          baseSpeed={22}
          fontSize="clamp(1.25rem, 5.5vw, 2.6rem)"
          opacity={0.14}
        />
        <KineticMarquee
          items={["MODULE POOL", "·", "SMARTFORMS", "·", "SAP HANA", "·", "NEXT.JS", "·", "TYPESCRIPT", "·", "REACT", "·"]}
          baseSpeed={18}
          reverse
          outlined
          fontSize="clamp(1.1rem, 4.5vw, 2.2rem)"
          opacity={0.22}
        />
      </div>

      <section id="about" ref={ref} style={{
        padding: "clamp(3rem, 8vw, 6rem) var(--pad) clamp(4rem, 10vw, 8rem)",
        maxWidth: "1400px", margin: "0 auto", position: "relative", overflow: "hidden",
      }}>
      <div style={{ position: "absolute", top: "clamp(1rem, 4vw, 2.5rem)", left: 0, right: 0, zIndex: 0 }}>
        <ScrollGhostTitle text="TAUKIL AHMED · SAP ABAP" direction={1} opacity={0.035} />
      </div>
      <motion.p className="label-sm" {...fade(0)}
        style={{ opacity: 0.38, marginBottom: "clamp(2rem, 6vw, 4rem)", position: "relative", zIndex: 1 }}>
        — ABOUT
      </motion.p>

      <VelocitySkew maxSkew={1.6}>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem" }}
        className="md:!grid-cols-3 md:!gap-16"
      >
        {/* Col 1: Photo + contact */}
        <motion.div {...fade(0.05)}>
          <motion.div
            ref={photoRef}
            className="img-zoom"
            initial={{ clipPath: "inset(14% 0% 0% 0%)", opacity: 0 }}
            animate={
              inView
                ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                : { clipPath: "inset(14% 0% 0% 0%)", opacity: 0 }
            }
            transition={{ duration: 1.05, ease: EXPO_EASE }}
            style={{
              width: "100%", maxWidth: "320px",
              aspectRatio: "3/4", overflow: "hidden",
              marginBottom: "1.5rem", background: "#d5d2cd",
              position: "relative",
            }}
          >
            <motion.div
              style={{
                position: "absolute",
                inset: "-10% 0",
                y: photoY,
                scale: photoScale,
                willChange: "transform",
              }}
            >
              <Image src="/hero-img4.jpg" alt="Taukil Ahmed" fill
                style={{ objectFit: "cover", filter: "grayscale(20%)" }} />
            </motion.div>
          </motion.div>

          <p style={{ fontSize: "1.3rem", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.2rem" }}>
            Taukil Ahmed
          </p>
          <p className="label-sm" style={{ opacity: 0.45, marginBottom: "1.25rem" }}>
            SAP ABAP Developer | S/4HANA | CDS, RAP, OData &amp; IDoc
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              { label: "Email", val: "zivsxdev@gmail.com", href: "mailto:zivsxdev@gmail.com" },
              { label: "Phone", val: "+91 9407921078" },
              { label: "GitHub", val: "github.com/zivsxdev", href: "https://github.com/zivsxdev" },
              { label: "Location", val: "Korea, Chhattisgarh, India" },
            ].map(({ label, val, href }) => (
              <div key={label} style={{ display: "flex", gap: "1rem", alignItems: "baseline", flexWrap: "wrap" }}>
                <span className="label-sm" style={{ opacity: 0.38, minWidth: "65px" }}>{label}</span>
                {href
                  ? <a href={href} target="_blank" rel="noopener noreferrer"
                      style={{ fontSize: "0.75rem", color: "var(--ink)", textDecoration: "underline", textUnderlineOffset: "3px" }}>{val}</a>
                  : <span style={{ fontSize: "0.75rem", opacity: 0.7 }}>{val}</span>}
              </div>
            ))}
            
          </div>
        </motion.div>

        {/* Col 2: Scrubbed Bio + experience + education */}
        <motion.div {...fade(0.1)}>
          <ScrubbedText
            text="Entry-level SAP ABAP Developer with hands-on training in Classical, Interactive and ALV reports, Module Pool (Dynpro) programming, SmartForms, Data Dictionary (DDIC) and RFC-enabled function modules, using Open SQL on SAP HANA with SAP MM and SD data (Purchase Orders, Sales Orders, financial documents). Familiar with S/4HANA development concepts: CDS Views, RAP, OData services and IDoc integration. Built AutoServe, an end-to-end Module Pool application, and a SmartForms Purchase Order print automation. Self-taught full-stack developer (React, Next.js, Node.js, TypeScript, Python). TCS iON NQT (IT) score: 1955.84 / 3000."
            style={{ fontSize: "clamp(0.84rem, 2.1vw, 0.96rem)", lineHeight: 1.75, marginBottom: "2.5rem", fontWeight: 500 }}
          />

          <Section label="EXPERIENCE">
            {[
              {
                role: "SAP ABAP Developer Trainee",
                co: "SAP ABAP Development Training (Remote, Noida)",
                period: "May 2026 — Present",
                points: [
                  "Developed Classical, Interactive and ALV reports using ABAP and DDIC objects, with Open SQL queries on SAP HANA for SAP MM Purchase Order data.",
                  "Automated Purchase Order printouts by building SmartForms with custom print (driver) programs and TOP includes, removing manual formatting steps.",
                  "Created RFC-enabled function modules and function groups for Sales Order (VBAK/VBAP) and financial document (BKPF) data, enabling remote system-to-system data exchange.",
                ]
              },
              {
                role: "Operations Executive",
                co: "Khush Automobiles (family-owned dealership)",
                period: "2022 — 2025",
                points: [
                  "Handled day-to-day dealership operations including sales, inventory management, client relationships and team coordination over three years.",
                  "Gained direct exposure to order-to-delivery and stock processes, the business context behind SAP SD and MM, while completing a Full Stack Development certification alongside work.",
                ]
              },
            ].map(({ role, co, period, points }) => (
              <div key={role} style={{ marginBottom: "1.5rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.83rem" }}>{role}</p>
                <p style={{ fontSize: "0.73rem", opacity: 0.52 }}>{co}</p>
                <p className="label-sm" style={{ opacity: 0.3, marginTop: "0.1rem", marginBottom: points.length ? "0.5rem" : 0 }}>{period}</p>
                {points.map((pt) => (
                  <p key={pt} style={{ fontSize: "0.7rem", opacity: 0.55, lineHeight: 1.6, paddingLeft: "0.75rem", borderLeft: "1px solid rgba(13,13,13,0.15)", marginBottom: "0.25rem" }}>
                    {pt}
                  </p>
                ))}
              </div>
            ))}
          </Section>

          <Section label="EDUCATION & CERTIFICATIONS">
            {[
              { degree: "B.Tech, Mechanical Engineering", inst: "Vishwavidyalaya Engineering College (VEC), Ambikapur, CG" },
              { degree: "SAP ABAP Development Training", inst: "Reports, Module Pool, SmartForms, RFC/BAPI, HANA", year: "2026 — Ongoing" },
              { degree: "TCS iON National Qualifier Test (NQT) — IT", inst: "Score: 1955.84 / 3000 (65%)", year: "2026" },
              { degree: "Full Stack Development Certification", inst: "AlmaBetter", year: "2025" },
            ].map(({ degree, inst, year }) => (
              <div key={degree} style={{ marginBottom: "1rem" }}>
                <p style={{ fontWeight: 700, fontSize: "0.83rem" }}>{degree}</p>
                <p style={{ fontSize: "0.73rem", opacity: 0.52 }}>{inst}</p>
                {year && <p className="label-sm" style={{ opacity: 0.3, marginTop: "0.1rem" }}>{year}</p>}
              </div>
            ))}
          </Section>

          <Section label="LANGUAGES">
            <div style={{ display: "flex", gap: "1.5rem" }}>
              {["English (Professional)", "Hindi (Native)"].map((l) => (
                <p key={l} style={{ fontSize: "0.78rem", opacity: 0.68 }}>{l}</p>
              ))}
            </div>
          </Section>
        </motion.div>

        {/* Col 3: Skills + tools */}
        <motion.div {...fade(0.15)}>
          <Section label="SAP ABAP & S/4HANA SKILLS">
            {[
              {
                cat: "SAP ABAP Core",
                items: "ABAP Programming, ABAP Workbench (Object Navigator), Internal Tables, Work Areas, Open SQL, Modularization (FORM Routines, Function Modules, Include Programs), Selection Screens, ABAP Debugger, Custom Z-Development",
              },
              {
                cat: "S/4HANA & Modern ABAP",
                items: "Core Data Services (CDS Views, Annotations, Associations), RAP, OData Services (SEGW / Gateway), ABAP Development Tools (Eclipse), ABAP on HANA, Code Pushdown",
              },
              {
                cat: "IDoc & Integration",
                items: "IDoc (Inbound / Outbound, Basic Types, Message Types, Partner Profiles, WE02, WE19, WE20, BD87), RFC, BAPI, RFC-enabled Function Modules, Function Groups",
              },
              {
                cat: "Reports",
                items: "Classical Reports, Interactive Reports (Drill-down), ALV Reports, Event Handling, PF-STATUS / GUI Status",
              },
              {
                cat: "Data Dictionary (DDIC)",
                items: "Tables, Structures, Data Elements, Domains, Views, Search Helps, Lock Objects, Custom Z-Tables",
              },
              {
                cat: "Module Pool Programming",
                items: "Dynpro Screens, Screen Painter, PBO/PAI, Table Control, Screen Validation, Transaction Codes",
              },
              {
                cat: "Forms",
                items: "SmartForms, Print (Driver) Programs, TOP Includes",
              },
              {
                cat: "SAP Modules & Concepts",
                items: "SAP MM (Purchasing), SAP SD (Sales & Distribution), RICEF Objects (Reports, Interfaces, Conversions, Enhancements, Forms)",
              },
            ].map(({ cat, items }) => (
              <div key={cat} style={{
                borderBottom: "1px solid rgba(13,13,13,0.09)", padding: "0.55rem 0",
              }}>
                <p style={{ fontSize: "0.76rem", fontWeight: 700, marginBottom: "0.2rem" }}>{cat}</p>
                <p style={{ fontSize: "0.7rem", opacity: 0.62, lineHeight: 1.55 }}>{items}</p>
              </div>
            ))}
          </Section>

          <Section label="SAP HANA & TOOLS">
            {[
              "SAP HANA (SQL, ABAP on HANA)",
              "SAP GUI — SE11, SE37, SE38, SE51, SE80, SE93, SMARTFORMS",
              "ABAP Development Tools (Eclipse)",
              "Git / GitHub · Postman · VS Code",
            ].map((t) => (
              <p key={t} style={{ fontSize: "0.73rem", opacity: 0.62, marginBottom: "0.3rem", lineHeight: 1.5 }}>{t}</p>
            ))}
          </Section>

          <Section label="OTHER TECHNOLOGIES">
            {[
              "Python · SQL",
              "JavaScript · TypeScript",
              "React · Next.js · Node.js",
              "REST APIs · JWT",
            ].map((skill) => (
              <div key={skill} style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                borderBottom: "1px solid rgba(13,13,13,0.09)", padding: "0.45rem 0",
              }}>
                <span style={{ fontSize: "0.76rem" }}>{skill}</span>
              </div>
            ))}
          </Section>

          <Section label="PERSONAL">
            {[
              "Self-directed fast learner",
              "3 yrs operations leadership",
              "Detail-obsessed builder",
              "AI-assisted development",
              "Fast iteration mindset",
            ].map((t) => (
              <p key={t} style={{ fontSize: "0.73rem", opacity: 0.58, marginBottom: "0.28rem" }}>{t}</p>
            ))}
          </Section>
        </motion.div>
      </div>
      </VelocitySkew>
    </section>
    </>
  );
}