import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/lib/data";
import { Reveal, SectionHeading } from "./reveal";

export function Faq() {
  return (
    <section id="faq" className="border-t py-[90px]">
      <SectionHeading eyebrow="FAQ" title="Questions, answered." />
      <Reveal>
        <Accordion type="single" collapsible>
          {faqs.map((f) => (
            <AccordionItem key={f.q} value={f.q}>
              <AccordionTrigger className="py-5 text-lg font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
