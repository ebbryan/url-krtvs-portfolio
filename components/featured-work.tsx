import type { CaseStudy } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import Image from "next/image";
import { imageSrc } from "@/lib/video";

// Only real web links are clickable. This blocks "javascript:" style links.
const safeLink = (l?: string) => (l && /^https?:\/\//i.test(l) ? l : undefined);

export function FeaturedWork({ items }: { items: CaseStudy[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
      {items.map((f, i) => {
        const href = safeLink(f.link);
        return (
          <Reveal
            key={f.id ?? f.title}
            as={href ? "a" : "div"}
            href={href}
            target={href ? "_blank" : undefined}
            rel={href ? "noopener noreferrer" : undefined}
            aria-label={href ? `Open case study: ${f.title}` : undefined}
            delay={i * 80}
            data-cursor={href ? "view" : undefined}
            className={cn(
              "group block overflow-hidden rounded-[18px] border bg-card transition-[transform,border-color] duration-500 ease-out-soft",
              href &&
                "hover:-translate-y-1.5 hover:border-accent focus-visible:-translate-y-1.5 focus-visible:border-accent focus-visible:outline-none",
            )}
          >
            <div className="overflow-hidden">
              <div
                className="relative aspect-[16/10] transition-transform duration-800 ease-out-soft group-hover:scale-105"
                style={{
                  background: `linear-gradient(140deg, ${f.color}, #111)`,
                }}
              >
                {f.thumbUrl && (
                  <Image
                    src={imageSrc(f.thumbUrl)!}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, 360px"
                    className="object-cover"
                    priority={i === 0}
                  />
                )}
              </div>
            </div>
            <div className="p-[18px]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold">{f.title}</h3>
                {href && (
                  <span
                    aria-hidden
                    className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  >
                    ↗
                  </span>
                )}
              </div>
              <small className="text-muted-foreground">{f.meta}</small>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {f.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
