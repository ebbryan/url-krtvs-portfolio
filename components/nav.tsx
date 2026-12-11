"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About", optional: true },
  { href: "#process", label: "Process", optional: true },
  { href: "#faq", label: "FAQ", optional: true },
];

/** Floating nav: glass when scrolled, hides on scroll down, shows on scroll up. */
export function Nav() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");
  const lastY = useRef(0);
  const lockUntil = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = scrollY;
      setSolid(y > 20);
      if (Date.now() > lockUntil.current)
        setHidden(y > lastY.current && y > 300);
      lastY.current = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["work", "about", "process", "faq", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const onNav = () => {
    lockUntil.current = Date.now() + 1200;
    setHidden(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-transform duration-500 ease-out-soft",
        hidden && "-translate-y-[120%]",
      )}
    >
      <nav
        className={cn(
          "mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[1080px] items-center justify-between rounded-full border border-transparent py-2 pl-5 pr-2 transition-all duration-400",
          solid &&
            "border-border bg-background/70 shadow-[0_8px_30px_rgba(0,0,0,.08)] backdrop-blur-xl",
        )}
      >
        <a href="#" onClick={onNav} className="text-lg font-extrabold">
          Url.Krtvs
        </a>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={onNav}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-border hover:text-foreground",
                active === l.href && "bg-border text-foreground",
                l.optional && "max-sm:hidden",
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={onNav}
            className="rounded-full bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Let’s talk
          </a>
        </div>
      </nav>
    </header>
  );
}
