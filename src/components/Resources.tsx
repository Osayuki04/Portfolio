import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { BigHeading } from "@/components/ui/BigHeading";
import { Reveal } from "@/components/motion/Reveal";
import { GuideCover } from "@/components/resources/GuideCover";
import { GuideActions } from "@/components/resources/GuideActions";
import { resources } from "@/lib/resources";
import { hasCoverImage, isResourceAvailable } from "@/lib/resourceFiles";

/*
  Homepage "Free guides I made": the newest guide as a bright green panel
  with its cover rising out of it (after the IDE guide's own landing page),
  plus a link to every guide at /resources.
*/
export function Resources() {
  const [featured, ...rest] = resources;
  if (!featured) return null;
  const available = isResourceAvailable(featured);

  return (
    <Section id="resources" tone="ink" ariaLabelledby="resources-title">
      <Reveal>
        <BigHeading id="resources-title" text="Free guides I made" lines={["Free guides", "I made"]} />
      </Reveal>

      <Reveal delay={0.05} className="mt-14 sm:mt-20">
        <article className="relative overflow-hidden rounded-[2rem] bg-[#3ccb7f] text-[#03140b] sm:rounded-[2.5rem]">
          <div className="grid items-center gap-12 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12 lg:px-16 lg:py-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] font-semiwide">
                {featured.edition ? `${featured.edition} · ` : ""}Free {featured.format} guide
              </p>
              <h3 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.02] tracking-[-0.035em]">
                <span className="block font-medium">{featured.title}</span>
                {featured.titleEmphasis && (
                  <span className="block font-black">{featured.titleEmphasis}</span>
                )}
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#03140b]/80">
                {featured.subtitle}
              </p>
              <div className="mt-8">
                <GuideActions resource={featured} available={available} tone="onGreen" />
              </div>
            </div>

            {/* The full cover, with its page-count badge. */}
            <Link
              href={`/resources/${featured.slug}`}
              aria-label={`Open the ${featured.title} ${featured.titleEmphasis ?? ""} guide`}
              className="group mx-auto w-[min(86%,22rem)] transition-transform duration-500 ease-out hover:-translate-y-2 lg:w-full lg:max-w-[22rem]"
            >
              <GuideCover resource={featured} coverImage={hasCoverImage(featured)} showPages />
            </Link>
          </div>
        </article>
      </Reveal>

      <Reveal delay={0.1} className="mt-24 flex flex-wrap items-center justify-between gap-4 sm:mt-28">
        <p className="max-w-xl text-base leading-relaxed text-muted">
          {rest.length > 0
            ? `${resources.length} free guides so far, with more on the way.`
            : "More guides are on the way. Each one is free to preview and download."}
        </p>
        <Link
          href="/resources"
          className="group inline-flex items-center gap-3 rounded-full bg-content px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-background transition-colors duration-200 hover:bg-accent hover:text-on-accent"
        >
          All resources
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </Section>
  );
}
