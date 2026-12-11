"use client";
import { useEffect, useRef } from "react";

/** Drifting color glows plus a light, cursor-aware particle field. */
export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const dp = window.devicePixelRatio || 1;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let pts: P[] = [], w = 0, h = 0, mx = -999, my = -999, raf = 0;
    const D = 130 * dp;

    const resize = () => {
      w = c.width = innerWidth * dp; h = c.height = innerHeight * dp;
      const n = Math.min(70, Math.round((innerWidth * innerHeight) / 18000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: (Math.random() * 1.6 + 0.6) * dp,
      }));
    };
    const move = (e: PointerEvent) => { mx = e.clientX * dp; my = e.clientY * dp; };

    const frame = () => {
      const col = getComputedStyle(document.body).color.match(/\d+/g)!.slice(0, 3).join(",");
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
        if (d < D && d > 0) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
        ctx.fillStyle = `rgba(${col},.35)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < D) {
            ctx.strokeStyle = `rgba(${col},${0.12 * (1 - d / D)})`;
            ctx.lineWidth = dp * 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      if (!still) raf = requestAnimationFrame(frame);
    };

    resize(); frame();
    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <span className="glow -left-[15vmax] -top-[20vmax] bg-accent" />
      <span className="glow -bottom-[25vmax] -right-[15vmax] bg-[#8a5cf6] [animation-delay:-6s] [animation-duration:28s]" />
      <span className="glow left-[40%] top-[30%] !h-[35vmax] !w-[35vmax] bg-[#00b3a4] !opacity-[.18] [animation-delay:-12s] [animation-duration:34s]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
