"use client";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
} from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { categories, type Reel } from "@/lib/data";
import { VideoPlayer } from "./video-player";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { imageSrc } from "@/lib/video";

const gradient = (c: string) => `linear-gradient(160deg, ${c}, #111)`;
const thumb = (r: Reel) =>
  r.thumbUrl
    ? `center / cover no-repeat url("${r.thumbUrl}")`
    : gradient(r.color);

export function Reels({ items }: { items: Reel[] }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const list = useMemo(
    () => items.filter((r) => filter === "All" || r.category === filter),
    [filter, items],
  );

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "ArrowLeft") show(idx - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, idx, show]);

  const current: Reel | undefined = list[idx];
  const btn =
    "absolute grid size-12 place-items-center rounded-full bg-white/12 text-white transition hover:scale-110 hover:bg-accent";

  return (
    <>
      <div className="mb-5 mt-10 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cn(
              "rounded-full border px-4 py-2 transition-colors",
              c === filter
                ? "bg-primary text-primary-foreground"
                : "hover:bg-border",
            )}
          >
            {c}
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
        className={cn(
          "fixed inset-0 z-[55] grid place-items-center bg-black/70 backdrop-blur-[14px] transition-opacity duration-400",
          open ? "modal-open opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <button
          aria-label="Close"
          onClick={() => setOpen(false)}
          className={cn(
            btn,
            "right-5 top-[calc(20px+env(safe-area-inset-top))]",
          )}
        >
          <X className="size-5" />
        </button>
        <button
          aria-label="Previous"
          onClick={() => show(idx - 1)}
          className={cn(btn, "left-3")}
        >
          <ArrowLeft className="size-5" />
        </button>
        <div
          className="player grid aspect-[9/16] w-[min(360px,72vw)] place-items-center rounded-[20px] text-center text-white shadow-[0_30px_80px_rgba(0,0,0,.5)]"
          style={
            {
              background: current ? gradient(current.color) : undefined,
              "--x": `${origin.x}px`,
              "--y": `${origin.y}px`,
            } as CSSProperties
          }
        >
          {open && current?.url ? (
            <VideoPlayer reel={current} />
          ) : (
            <div>
              <span className="rounded-full bg-white/18 px-2.5 py-0.5 text-[11px]">
                {current?.category}
              </span>
              <h3 className="mb-1 mt-2.5 text-[22px] font-semibold">
                {current?.title}
              </h3>
              <small>Your video plays here</small>
            </div>
          )}
        </div>
        <button
          aria-label="Next"
          onClick={() => show(idx + 1)}
          className={cn(btn, "right-3")}
        >
          <ArrowRight className="size-5" />
        </button>
        <span className="absolute bottom-[calc(24px+env(safe-area-inset-bottom))] text-[13px] text-white/70">
          {idx + 1} / {list.length}
        </span>
      </div>
    </>
  );
}
