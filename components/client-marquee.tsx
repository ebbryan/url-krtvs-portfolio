import { clients } from "@/lib/data";
import { Reveal } from "./reveal";

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={reverse ? "marquee reverse" : "marquee"}>
      <div className="marquee-track text-[22px] font-extrabold text-muted-foreground">
        {[...items, ...items].map((c, i) => <span key={i}>{c}</span>)}
      </div>
    </div>
  );
}

export function ClientMarquee() {
  return (
    <section className="border-t py-[90px]">
      <div className="mx-auto max-w-[1080px] px-6">
        <Reveal as="p" className="text-[13px] font-semibold uppercase tracking-[.1em] text-accent">Trusted by</Reveal>
      </div>
      <Row items={clients} />
      <Row items={[...clients].reverse()} reverse />
    </section>
  );
}
