"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { SplitTextReveal, ScrollRule, EXPO_EASE } from "@/components/MotionPrimitives";

const faqs = [
  {
    q: "What are you currently focused on?",
    a: "I'm currently in hands-on SAP ABAP Development Training — building Classical, Interactive, and ALV reports, Module Pool (Dynpro) applications, SmartForms, Data Dictionary (DDIC) objects, and RFC-enabled function modules using Open SQL on SAP HANA, alongside S/4HANA concepts like CDS Views, RAP, OData services, and IDoc integration.",
  },
  {
    q: "What is your SAP ABAP experience?",
    a: "I built AutoServe, an end-to-end Module Pool application (custom ZSVC_* DDIC tables, Dynpro screens 0100–0400, Table Control, ALV Job List with double-click navigation, Lock Object EZSVC_JOB, T-code ZSVC, and GST invoice output), automated SAP MM Purchase Order printouts with SmartForms and custom driver programs, and created RFC-enabled function modules for Sales Order (VBAK/VBAP) and financial document (BKPF) data.",
  },
  {
    q: "What is your full-stack development background?",
    a: "I hold an AlmaBetter Full Stack Development certification (2025) and am a self-taught full-stack developer working with React, Next.js, Node.js, TypeScript, JavaScript, Python, SQL, REST APIs, and JWT — including projects like AI Resume Analyzer, ZIVSXSEO, and a Social Media Automation Platform.",
  },
  {
    q: "How did you transition from Automotive to Tech?",
    a: "While working as an Operations Executive at Khush Automobiles (family-owned dealership) from 2022 to 2025 — managing sales, inventory, client relationships, and team coordination — I gained direct exposure to order-to-delivery and stock processes (the business context behind SAP SD and MM) while completing my Full Stack Development certification alongside work.",
  },
  {
    q: "What AI tools and APIs have you worked with?",
    a: "I have integrated Puter.js AI, Gemini AI, and modern AI APIs into full-stack web applications — including an AI Resume Analyzer that parses PDF resumes and returns ATS scores and keyword-gap suggestions.",
  },
  {
    q: "What does your TCS NQT score reflect?",
    a: "I scored 1955.84 out of 3000 (65%) on the TCS iON National Qualifier Test (NQT) — IT in 2026, reflecting a solid foundation in problem solving, programming, and analytical reasoning.",
  },
  {
    q: "Are you open to opportunities?",
    a: "Yes — I am actively targeting entry-level SAP ABAP Developer roles where I can apply my ABAP, S/4HANA, and HANA skills alongside my full-stack and business operations background. You can reach me at zivsxdev@gmail.com or +91 9407921078.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-4%" });

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
      style={{ borderTop: "1px solid rgba(13,13,13,0.12)" }}>
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ x: 6 }}
        whileTap={{ scale: 0.99 }}
        transition={{ duration: 0.28, ease: EXPO_EASE }}
        style={{
          width: "100%", display: "flex",
          justifyContent: "space-between", alignItems: "center",
          padding: "1.35rem 0",
          background: "none", border: "none", cursor: "pointer",
          textAlign: "left", gap: "1.5rem",
        }}
      >
        <span style={{ fontSize: "clamp(0.82rem, 2vw, 0.92rem)", fontWeight: 600, lineHeight: 1.45, textAlign: "left" }}>{q}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.3, ease: EXPO_EASE }}
          style={{ fontSize: "1.1rem", opacity: 0.45, flexShrink: 0 }}>+</motion.span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0, filter: "blur(6px)" }}
            animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
            exit={{ height: 0, opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: EXPO_EASE }}
            style={{ overflow: "hidden" }}>
            <p style={{
              fontSize: "clamp(0.78rem, 2vw, 0.82rem)",
              lineHeight: 1.75, opacity: 0.62,
              paddingBottom: "1.5rem", maxWidth: "640px",
            }}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} style={{
      padding: "clamp(3rem, 8vw, 4rem) var(--pad) clamp(4rem, 10vw, 8rem)",
      maxWidth: "1400px", margin: "0 auto",
    }}>
      <ScrollRule opacity={0.12} style={{ marginBottom: "clamp(2.5rem, 6vw, 4rem)" }} />
      {/* Stack on mobile, 2-col md+ */}
      <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}
        className="md:!grid md:!grid-cols-[1fr_2fr] md:!gap-24 md:!items-start">
        <div>
          <motion.p className="label-sm"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 0.38, y: 0 } : {}}
            transition={{ duration: 0.7, ease: EXPO_EASE }}
            style={{ marginBottom: "1.5rem" }}>
            — FAQ
          </motion.p>
          <h2 className="display-md">
            <SplitTextReveal text="Common" trigger={inView} delay={0.05} stagger={0.04} />
            <br />
            <SplitTextReveal text="Questions" trigger={inView} delay={0.18} stagger={0.035} />
          </h2>
        </div>
        <div>
          {faqs.map((f, i) => <FAQItem key={i} q={f.q} a={f.a} index={i} />)}
          <div style={{ borderTop: "1px solid rgba(13,13,13,0.12)" }} />
        </div>
      </div>
    </section>
  );
}
