"use client";
import type { Reel } from "@/lib/data";
import { embedUrl } from "@/lib/video";

/** Plays an uploaded file natively, or embeds YouTube / Vimeo / Instagram / TikTok. */
export function VideoPlayer({ reel }: { reel: Reel }) {
  if (!reel.url || !reel.source) return null;
  const cls = "size-full rounded-[20px] bg-black";
  if (reel.source === "upload") {
    return <video key={reel.url} src={reel.url} poster={reel.thumbUrl} className={`${cls} object-cover`} controls autoPlay playsInline />;
  }
  const src = embedUrl(reel.source, reel.url);
  if (!src) return <p className="p-6 text-sm">This link can’t be embedded. Check the URL in the admin page.</p>;
  return <iframe key={src} src={src} title={reel.title} className={cls} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
}
