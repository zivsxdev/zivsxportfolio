"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>();
  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.14;
      ring.current.y += (pos.current.y - ring.current.y) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest("[data-cursor-label]") as HTMLElement | null;
      if (labelEl) {
        const text = labelEl.getAttribute("data-cursor-label") || "";
        setLabel(text);
        ringRef.current?.classList.add("has-label");
        ringRef.current?.classList.remove("hovered");
        dotRef.current?.classList.add("hidden-dot");
        return;
      }

      const interactive = target.closest("a, button, [data-cursor]");
      if (interactive) {
        setLabel("");
        ringRef.current?.classList.add("hovered");
        ringRef.current?.classList.remove("has-label");
        dotRef.current?.classList.remove("hidden-dot");
      } else {
        setLabel("");
        ringRef.current?.classList.remove("hovered", "has-label");
        dotRef.current?.classList.remove("hidden-dot");
      }
    };

    const onLeaveDoc = () => {
      pos.current = { x: -100, y: -100 };
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeaveDoc);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeaveDoc);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring">
        <span className="cursor-label">{label}</span>
      </div>
    </>
  );
}
