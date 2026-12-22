"use client";

import { useEffect, useRef } from "react";

/**
 * Feather-light ambient kinetic dot-field canvas that subtly reacts to
 * scroll velocity and pointer/touch coordinates at 60fps.
 */
export default function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, active: false };
    let lastScrollY = window.scrollY;
    let scrollVel = 0;

    const spacing = width < 768 ? 44 : 58;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    let t = 0;
    const render = () => {
      t += 0.015;
      const currScroll = window.scrollY;
      const delta = currScroll - lastScrollY;
      lastScrollY = currScroll;
      scrollVel += (delta - scrollVel) * 0.12;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(13, 13, 13, 0.13)";

      const radius = width < 768 ? 110 : 150;
      const maxOffset = Math.max(-18, Math.min(18, scrollVel * 0.45));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing;
          const baseY = r * spacing;

          // Subtle wave + scroll inertia drift
          let x = baseX + Math.sin(t + r * 0.35) * 1.6;
          let y = baseY + Math.cos(t + c * 0.35) * 1.6 - maxOffset * ((r % 3) * 0.35 + 0.3);

          let size = 1.05;

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.001) {
              const force = (1 - dist / radius) * 14;
              x += (dx / dist) * force;
              y += (dy / dist) * force;
              size = 1.05 + (1 - dist / radius) * 1.4;
            }
          }

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.75,
      }}
    />
  );
}
