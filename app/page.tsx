import { getCaseStudies, getReels } from "@/lib/content";
import { Background } from "@/components/background";
import { Cursor } from "@/components/cursor";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { FeaturedWork } from "@/components/featured-work";
import { Reels } from "@/components/reels";
import { ClientMarquee } from "@/components/client-marquee";
import { Process } from "@/components/process";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { About } from "@/components/about";
import { ScrollIndicator } from "@/components/scroll-indicator";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components

// Re-fetch work from Firestore at most once a minute.
export const revalidate = 60;

export default async function Home() {
  const [reels, caseStudies] = await Promise.all([
    getReels(),
    getCaseStudies(),
  ]);
  return (
    <>
      <Background />
      <Cursor />
      <ScrollIndicator />
      <Nav />
      <main>
        <div className="mx-auto max-w-[1080px] px-6">
          <Hero />
          <section id="work" className="border-t py-[90px]">
            <Reveal
              as="p"
              className="text-[13px] font-semibold uppercase tracking-[.1em] text-accent"
            >
              Selected work
            </Reveal>
            <Reveal
              as="h2"
              className="mb-8 mt-2 text-[clamp(30px,5vw,48px)] font-bold tracking-[-.03em]"
            >
              What I’ve shipped.
            </Reveal>
            <FeaturedWork items={caseStudies} />
            <Reels items={reels} />
          </section>
          <About />
        </div>
        {/* <ClientMarquee /> */}
        <div className="mx-auto max-w-[1080px] px-6">
          <Process />
          <Faq />
          <Contact />
          <Reveal className="pb-5 pt-20 text-[clamp(48px,11vw,140px)] font-extrabold leading-[.9] tracking-[-.05em]">
            Make it
            <br />
            watchable.
          </Reveal>
          <Footer />
        </div>
      </main>
    </>
  );
}
