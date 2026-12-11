"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Fades and slides children in when they scroll into view. */
export function Reveal({ as: Tag = "div", className, delay = 0, children, ...rest }:
  { as?: ElementType; className?: string; delay?: number; children: ReactNode; [key: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={cn("reveal", visible && "is-visible", className)} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <Reveal as="p" className="text-[13px] font-semibold uppercase tracking-[.1em] text-accent">{eyebrow}</Reveal>
      <Reveal as="h2" className="mb-8 mt-2 text-[clamp(30px,5vw,48px)] font-bold tracking-[-.03em]">{title}</Reveal>
    </>
  );
}
