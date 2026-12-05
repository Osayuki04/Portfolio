import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { BigHeading } from "@/components/ui/BigHeading";
import { Reveal } from "@/components/motion/Reveal";
import { GuideCover } from "@/components/resources/GuideCover";
import { resources } from "@/lib/resources";
import { hasCoverImage } from "@/lib/resourceFiles";

// Where each cover sits in the fanned stack: back left, back middle, front right.
const FAN = [
  "left-0 top-[16%] z-0 -rotate-[13deg]",
  "left-[21%] top-0 z-10 -rotate-[5deg]",
  "left-[42%] top-[13%] z-20 rotate-[4deg]",
] as const;

/*
  Homepage "Free guides I made": one green panel about the guides as a whole
  (the copy stays the same as guides are added), with the three newest covers
  fanned out like a stack of books, linking to /resources.
*/
export function Resources() {
  if (resources.length === 0) return null;
  // Oldest of the three at the back, newest in front.
  const stack = resources.slice(0, 3).reverse();

  return (
    <Section id="resources" tone="ink" ariaLabelledby="resources-title">
      <Reveal>
        <BigHeading id="resources-title" text="Free guides I made" lines={["Free guides", "I made"]} />
      </Reveal>

      <Reveal delay={0.05} className="mt-14 sm:mt-20">
        <article className="relative overflow-hidden rounded-[2rem] bg-[#3ccb7f] text-[#03140b] sm:rounded-[2.5rem]">
          <div className="grid items-center gap-12 px-5 py-12 min-[400px]:px-6 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:px-16 lg:py-16">
            <div className="min-w-0">
              <h3 className="font-display text-[clamp(1.85rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.035em]">
                <span className="block font-medium">Guides for</span>
                <span className="block font-black">students who build.</span>
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#03140b]/80">
                Practical guides on coding, tools and careers. Read any of them in your browser,
                then download the PDF for free.
              </p>
              <div className="mt-8 flex justify-center sm:block">
                <Link
                  href="/resources"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#03140b] px-6 py-3.5 text-sm font-semibold text-[#3ccb7f] transition-colors duration-200 hover:bg-[#0b2a1c]"
                >
                  Browse all guides
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* The newest covers, fanned out like a stack of books. */}
            <Link
              href="/resources"
              aria-label="See all free guides"
              className="group relative mx-auto aspect-[1/1] w-[min(100%,30rem)] lg:w-full"
            >
              {stack.map((resource, i) => (
                <div
                  key={resource.slug}
                  className={`absolute w-[56%] transition-transform duration-500 ease-out group-hover:-translate-y-2 ${
                    FAN[i + (3 - stack.length)]
                  }`}
                >
                  <GuideCover resource={resource} coverImage={hasCoverImage(resource)} />
                </div>
              ))}
            </Link>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
