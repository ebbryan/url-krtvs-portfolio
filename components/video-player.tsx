"use client";
import type { Reel } from "@/lib/data";
import { embedUrl, isLandscape } from "@/lib/video";

/** Fills whatever frame it's placed in. Uploaded files crop to fill when vertical and fit when landscape. */
export function VideoPlayer({ reel }: { reel: Reel }) {
  if (!reel.url || !reel.source) return null;
  const cls = "size-full rounded-[inherit] bg-black";
  if (reel.source === "upload") {
    return (
      <video
        key={reel.url}
        src={reel.url}
        poster={reel.thumbUrl}
        className={`${cls} ${isLandscape(reel) ? "object-contain" : "object-cover"}`}
        controls
        autoPlay
        playsInline
      />
    );
  }
  const src = embedUrl(reel.source, reel.url);
  if (!src)
    return (
      <p className="p-6 text-sm text-white">
        This link can’t be embedded. Check the URL in the admin page.
      </p>
    );
  return (
    <iframe
      key={src}
      src={src}
      title={reel.title}
      loading="lazy"
      className={cls}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen
    />
  );
}
