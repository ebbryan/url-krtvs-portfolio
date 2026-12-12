import type { Reel } from "./data";
import type { VideoSource } from "./data";

/** Guesses the platform from a pasted link. */
export function detectSource(url: string): VideoSource | null {
  if (/drive\.google\.com/.test(url)) return "drive";
  if (/youtu\.?be/.test(url)) return "youtube";
  if (/vimeo\.com/.test(url)) return "vimeo";
  if (/instagram\.com/.test(url)) return "instagram";
  if (/tiktok\.com/.test(url)) return "tiktok";
  return null;
}

/** Turns a normal share link into an embeddable player URL. */
export function embedUrl(source: VideoSource, url: string): string | null {
  const m = (re: RegExp) => url.match(re)?.[1];
  switch (source) {
    case "drive": {
      const id = driveId(url);
      return id ? `https://drive.google.com/file/d/${id}/preview` : null;
    }
    case "youtube": {
      const id = m(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
      return id
        ? `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`
        : null;
    }
    case "vimeo": {
      const id = m(/vimeo\.com\/(?:video\/)?(\d+)/);
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
    }
    case "instagram": {
      const code = m(/instagram\.com\/(?:reel|p|tv)\/([\w-]+)/);
      return code ? `https://www.instagram.com/reel/${code}/embed` : null;
    }
    case "tiktok": {
      const id = m(/video\/(\d+)/);
      return id ? `https://www.tiktok.com/embed/v2/${id}` : null;
    }
    default:
      return null;
  }
}

/** Pulls the file ID out of a Google Drive share link. */
export function driveId(url: string): string | null {
  return (
    url.match(/\/d\/([\w-]{20,})/)?.[1] ??
    url.match(/[?&]id=([\w-]{20,})/)?.[1] ??
    null
  );
}

/** Image URL for a Drive file (works for images and as a video thumbnail). File must be shared "Anyone with the link". */
export function driveImage(url: string, width = 1000): string | null {
  const id = driveId(url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w${width}` : null;
}

/** Turns any Drive link into the more reliable lh3 image URL; other URLs pass through. */
export function imageSrc(url?: string, width = 1000): string | undefined {
  if (!url) return undefined;
  const id = /drive\.google\.com/.test(url) ? driveId(url) : null;
  return id ? `https://lh3.googleusercontent.com/d/${id}=w${width}` : url;
}

/** Uses the saved format; otherwise guesses from the link (YouTube watch links and Vimeo are landscape). */
export function isLandscape(r: Reel): boolean {
  if (r.orientation) return r.orientation === "landscape";
  if (r.source === "youtube") return !/\/shorts\//.test(r.url ?? "");
  if (r.source === "vimeo") return true;
  return false;
}
