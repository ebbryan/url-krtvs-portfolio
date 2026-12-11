"use client";
import { useEffect, useRef } from "react";

/** Thin progress line on the right edge, replacing the native scrollbar. */
export function ScrollIndicator() {
  const thumb = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      if (thumb.current) thumb.current.style.transform = `translateY(${(p * 100 * 0.7) / 0.3}%)`;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  return (
    <div aria-hidden className="fixed right-1.5 top-1/2 z-40 -mt-[70px] h-[140px] w-0.5 rounded bg-border sm:right-3.5">
      <i ref={thumb} className="absolute left-0 top-0 h-[30%] w-full rounded bg-foreground transition-transform duration-150 ease-linear" />
    </div>
  );
}
