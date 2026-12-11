import { steps } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export function Process() {
  return (
    <section id="process" className="border-t py-[90px]">
      <SectionHeading eyebrow="How I work" title="From raw to ready." />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-6">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className="border-t-2 border-foreground pt-3.5">
            <b className="text-accent">0{i + 1}</b>
            <h3 className="font-semibold">{s.title}</h3>
            <p className="text-muted-foreground">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
