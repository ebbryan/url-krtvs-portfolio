import type { CaseStudy } from "@/lib/data";
import { Reveal } from "./reveal";

export function FeaturedWork({ items }: { items: CaseStudy[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
      {items.map((f, i) => (
        <Reveal key={f.id ?? f.title} delay={i * 80} data-cursor="view"
          className="group overflow-hidden rounded-[18px] border bg-card transition-[transform,border-color] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-accent">
          <div className="overflow-hidden">
            <div className="aspect-[16/10] transition-transform duration-800 ease-out-soft group-hover:scale-105"
              style={{ background: f.thumbUrl ? `center / cover no-repeat url("${f.thumbUrl}")` : `linear-gradient(140deg, ${f.color}, #111)` }} />
          </div>
          <div className="p-[18px]">
            <h3 className="font-semibold">{f.title}</h3>
            <small className="text-muted-foreground">{f.meta}</small>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {f.tags.map((t) => (
                <span key={t} className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
