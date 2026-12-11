"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Small accent dot that becomes a ▶ / ↗ ring over work items. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"none" | "play" | "view">("none");
  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (ref.current) ref.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const t = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      setMode((t?.dataset.cursor as "play" | "view") ?? "none");
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} aria-hidden className={cn("cursor-root pointer-events-none fixed left-0 top-0 z-[60]", mode !== "none" && "cursor-big")}>
      <i className="cursor-dot not-italic">{mode === "play" ? "▶" : mode === "view" ? "↗" : ""}</i>
    </div>
  );
}
