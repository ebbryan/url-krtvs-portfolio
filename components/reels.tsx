"use client";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, X } from "lucide-react";
import { categories, type Reel } from "@/lib/data";
import { imageSrc, isLandscape } from "@/lib/video";
import { cn } from "@/lib/utils";
import { VideoPlayer } from "./video-player";

const gradient = (c: string) => `linear-gradient(160deg, ${c}, #111)`;

export function Reels({ items }: { items: Reel[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const touch = useRef({ x: 0, y: 0 });
  const list = useMemo(
    () => items.filter((r) => filter === "All" || r.category === filter),
    [filter, items],
  );

  const counts = useMemo(() => {
    const m: Record<string, number> = { All: items.length };
    for (const r of items) m[r.category] = (m[r.category] ?? 0) + 1;
    return m;
  }, [items]);

  const show = useCallback(
    (i: number) => setIdx((i + list.length) % list.length),
    [list.length],
  );

  const openAt = (i: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setOrigin({
      x: r.left + r.width / 2 - innerWidth / 2,
      y: r.top + r.height / 2 - innerHeight / 2,
    });
    setIdx(i);
    requestAnimationFrame(() => setOpen(true));
  };

  // Keyboard controls, and no page scrolling behind the player.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight" || e.key === "ArrowDown") show(idx + 1);
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") show(idx - 1);
    };
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, idx, show]);

  const current: Reel | undefined = list[idx];
  const landscape = current ? isLandscape(current) : false;
  const btn =
    "absolute z-10 grid size-12 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:scale-110 hover:bg-accent";

  return (
    <>
      <div className="mb-5 mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 leading-none transition-colors",
              c === filter
                ? "bg-primary text-primary-foreground"
                : "hover:bg-border",
            )}
          >
            <span>{c}</span>
            <span
              className={cn(
                "text-xs tabular-nums",
                c === filter ? "opacity-70" : "text-muted-foreground",
              )}
            >
              {counts[c] ?? 0}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
        {list.map((r, i) => (
          <button
            key={`${filter}-${r.id ?? r.title}`}
            data-cursor="play"
            onClick={(e) => openAt(i, e.currentTarget)}
            className="reel group text-left transition-transform duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div
              className="shine relative aspect-[9/16] overflow-hidden rounded-[14px]"
              style={{ background: gradient(r.color) }}
            >
              {r.thumbUrl && (
                <Image
                  src={imageSrc(r.thumbUrl, 600)!}
                  alt=""
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              )}
              <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/18 px-2.5 py-0.5 text-[11px] text-white backdrop-blur">
                {r.category}
              </span>
            </div>
            <h3 className="mt-2.5 text-[15px] font-semibold">{r.title}</h3>
            <small className="text-muted-foreground">{r.category}</small>
          </button>
        ))}
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label={current?.title}
        onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current.x,
            dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx))
            show(dy < 0 ? idx + 1 : idx - 1); // swipe up = next
        }}
        className={cn(
          "fixed inset-0 z-[55] grid place-items-center bg-black/80 backdrop-blur-[14px] transition-opacity duration-400 max-sm:bg-black",
          open ? "modal-open opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <button
          aria-label="Close"
          onClick={() => setOpen(false)}
          className={cn(
            btn,
            "right-4 top-[calc(16px+env(safe-area-inset-top))]",
          )}
        >
          <X className="size-5" />
        </button>
        {/* Desktop arrows */}
        <button
          aria-label="Previous"
          onClick={() => show(idx - 1)}
          className={cn(btn, "left-3 max-sm:hidden")}
        >
          <ArrowLeft className="size-5" />
        </button>
        <button
          aria-label="Next"
          onClick={() => show(idx + 1)}
          className={cn(btn, "right-3 max-sm:hidden")}
        >
          <ArrowRight className="size-5" />
        </button>
        {/* Mobile up/down, like TikTok */}
        <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-3 max-sm:flex">
          <button
            aria-label="Previous video"
            onClick={() => show(idx - 1)}
            className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur"
          >
            <ChevronUp className="size-5" />
          </button>
          <button
            aria-label="Next video"
            onClick={() => show(idx + 1)}
            className="grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur"
          >
            <ChevronDown className="size-5" />
          </button>
        </div>

        <div
          className={cn(
            "player grid place-items-center overflow-hidden text-center text-white shadow-[0_30px_80px_rgba(0,0,0,.5)]",
            landscape
              ? "aspect-video w-[min(960px,92vw)] rounded-[16px] max-sm:w-full max-sm:rounded-none"
              : "aspect-[9/16] w-[min(360px,72vw)] rounded-[20px] max-sm:fixed max-sm:inset-0 max-sm:aspect-auto max-sm:h-dvh max-sm:w-full max-sm:rounded-none",
          )}
          style={
            {
              background: current ? gradient(current.color) : undefined,
              "--x": `${origin.x}px`,
              "--y": `${origin.y}px`,
            } as CSSProperties
          }
        >
          <div
            key={current?.id ?? idx}
            className="reel-in size-full rounded-[inherit]"
          >
            {open && current?.url ? (
              <VideoPlayer reel={current} />
            ) : (
              <div className="grid size-full place-items-center">
                <div>
                  <span className="rounded-full bg-white/18 px-2.5 py-0.5 text-[11px]">
                    {current?.category}
                  </span>
                  <h3 className="mb-1 mt-2.5 text-[22px] font-semibold">
                    {current?.title}
                  </h3>
                  <small>Your video plays here</small>
                </div>
              </div>
            )}
          </div>
        </div>

        <span className="absolute bottom-[calc(24px+env(safe-area-inset-bottom))] z-10 text-[13px] text-white/70 max-sm:bottom-auto max-sm:left-4 max-sm:top-[calc(28px+env(safe-area-inset-top))]">
          {idx + 1} / {list.length}
        </span>
      </div>
    </>
  );
}
