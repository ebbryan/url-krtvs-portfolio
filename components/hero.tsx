"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={cn("pb-[8vh] pt-[calc(12vh+70px)]", loaded && "loaded")}>
      <p className="text-sm text-muted-foreground">
        General Santos, Philippines · UTC+8 / Remote · Booking now
      </p>
      <h1 className="text-[clamp(44px,9vw,104px)] font-extrabold leading-[.95] tracking-[-.04em]">
        <span className="hero-line">
          <span>Edits that</span>
        </span>
        <span className="hero-line">
          <span>
            stop the <em className="not-italic text-accent">scroll.</em>
          </span>
        </span>
      </h1>
      <Reveal
        as="p"
        className="mt-5 max-w-[520px] text-lg text-muted-foreground"
      >
        UGC, reels and AI video editor helping brands sell products and local
        businesses get seen.
      </Reveal>
    </div>
  );
}
