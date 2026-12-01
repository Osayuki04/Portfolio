import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resources } from "@/lib/resources";
import { hasCoverImage, isResourceAvailable, resourceSize } from "@/lib/resourceFiles";
import { BigHeading } from "@/components/ui/BigHeading";
import { Reveal } from "@/components/motion/Reveal";
import { GuideCover } from "@/components/resources/GuideCover";
import { GuideActions } from "@/components/resources/GuideActions";
import { ResourcesHeader } from "@/components/resources/ResourcesHeader";
import { Footer } from "@/components/Footer";
import { profile } from "@/lib/data";

const description =
  "Free guides by Osayuki Obazee: practical PDFs on developer tools and building software. Preview them in your browser or download them.";

export const metadata: Metadata = {
  title: "Free Guides & Resources",
  description,
  alternates: { canonical: "/resources" },
  openGraph: {
    type: "website",
    url: "/resources",
    title: "Free Guides & Resources - Osayuki Obazee",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Guides & Resources - Osayuki Obazee",
    description,
  },
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHeader backHref="/#resources" backLabel="Back home" />

      <main className="tone-ink min-h-dvh pt-32 pb-40 sm:pt-40">
        <div className="container-px">
          <Reveal>
            <BigHeading as="h1" text="Free guides I made" lines={["Free guides", "I made"]} />
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mx-auto mt-10 max-w-2xl text-center text-lg leading-relaxed text-muted sm:mt-14">
              Practical guides from what I use and build every day. Preview any guide in your browser
              or download the PDF. All free.
            </p>
          </Reveal>

          <ul className="mt-16 flex flex-wrap justify-center gap-6 sm:mt-20">
            {resources.map((resource, i) => {
              const available = isResourceAvailable(resource);
              const size = resourceSize(resource);
              return (
                <Reveal
                  as="li"
                  key={resource.slug}
                  delay={0.06 + i * 0.05}
                  className="w-full md:w-[calc(50%-0.75rem)] xl:w-[calc(33.333%-1rem)] xl:max-w-[30rem]"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-card">
                    {/* Green stage with the cover */}
                    <Link
                      href={`/resources/${resource.slug}`}
                      className="group block bg-[#3ccb7f] px-10 pt-10"
                      aria-label={`Preview ${resource.title} ${resource.titleEmphasis ?? ""}`}
                    >
                      <div className="mx-auto max-w-[18rem] translate-y-6 transition-transform duration-500 ease-out group-hover:translate-y-3">
                        <GuideCover resource={resource} coverImage={hasCoverImage(resource)} />
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-7 sm:p-8">
                      <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent font-semiwide">
                        Free {resource.format}
                        {resource.pages ? ` · ${resource.pages} pages` : ""}
                        {size ? ` · ${size}` : ""}
                        {!available ? " · Coming soon" : ""}
                      </p>
                      <h2 className="mt-3 font-display text-2xl leading-[1.08] tracking-[-0.03em] sm:text-[1.75rem]">
                        <span className="font-medium">{resource.title}</span>{" "}
                        {resource.titleEmphasis && (
                          <span className="font-black">{resource.titleEmphasis}</span>
                        )}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{resource.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {resource.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-border-strong px-3 py-1 text-xs font-semibold text-content"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-8">
                        <GuideActions resource={resource} available={available} />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={0.1}>
            <p className="mt-16 text-center text-sm text-muted">
              More guides are on the way.{" "}
              <a
                href={profile.socials.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-content link-underline"
              >
                Follow along on X
                <ArrowUpRight className="size-3.5" />
              </a>
            </p>
          </Reveal>
        </div>
      </main>

      <Footer tone="deep" />
    </>
  );
}
