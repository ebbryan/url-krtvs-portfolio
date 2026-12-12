"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import Image from "next/image";

/** Big extra-wide name with a black-and-white portrait card. */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const nameLines = ["Earl", "Bryan", "Bura\u2011ay"];
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section
      id="about"
      ref={ref}
      className={cn(
        "grid items-center gap-10 border-t py-[90px] md:grid-cols-[1fr_auto]",
        visible && "loaded",
      )}
    >
      <div>
        <h2
          aria-label="Earl Bura-ay"
          className="font-display font-black uppercase leading-[.88] tracking-[-.02em] [font-stretch:125%]
             text-[clamp(40px,7vw,104px)]"
        >
          {nameLines.map((line, i) => (
            <span
              key={line}
              className="hero-line whitespace-nowrap"
              aria-hidden
            >
              <span style={{ transitionDelay: `${i * 120}ms` }}>{line}</span>
            </span>
          ))}
        </h2>
        <Reveal
          as="p"
          className="mt-7 max-w-[420px] text-[17px] text-muted-foreground"
        >
          UGC, reels and AI video editor based in the Philippines, working with
          brands and local businesses worldwide.
        </Reveal>
      </div>
      <Reveal
        className="grid aspect-[4/5] w-full max-w-[340px] place-items-center overflow-hidden rounded-[18px] border text-[13px] text-white grayscale transition-[filter,transform] duration-600 ease-out-soft hover:-rotate-2 hover:scale-[1.02] hover:grayscale-0 md:w-[clamp(200px,22vw,320px)]"
        style={{ background: "linear-gradient(160deg,#d9d9d9,#555)" }}
      >
        {/* Replace with: <Image src="/me.jpg" alt="Your Name" fill className="object-cover" /> */}
        <Image
          src="/profile-picture.jpg"
          alt="Earl Bryan Bura-ay"
          fill
          className="object-cover"
        />
      </Reveal>
    </section>
  );
}
