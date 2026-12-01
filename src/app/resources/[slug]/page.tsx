import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import { getResource, resourceUrl, resources } from "@/lib/resources";
import { hasCoverImage, isResourceAvailable, resourceSize } from "@/lib/resourceFiles";
import { Reveal } from "@/components/motion/Reveal";
import { GuideCover } from "@/components/resources/GuideCover";
import { GuideActions } from "@/components/resources/GuideActions";
import { ResourcesHeader } from "@/components/resources/ResourcesHeader";
import { Footer } from "@/components/Footer";

// Only the guides listed in src/lib/resources.ts have pages.
export const dynamicParams = false;

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  const title = `${resource.title} ${resource.titleEmphasis ?? ""}`.trim();
  return {
    title,
    description: resource.description,
    alternates: { canonical: `/resources/${resource.slug}` },
    openGraph: {
      type: "article",
      url: `/resources/${resource.slug}`,
      title: `${title} - Free ${resource.format} guide`,
      description: resource.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} - Free ${resource.format} guide`,
      description: resource.description,
    },
  };
}

export default async function ResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) notFound();

  const available = isResourceAvailable(resource);
  const size = resourceSize(resource);
  const url = resourceUrl(resource);

  return (
    <>
      <ResourcesHeader backHref="/resources" backLabel="All resources" />

      <main className="tone-ink min-h-dvh pt-[4.5rem]">
        {/* Hero: green panel with the title and the cover, after the guide's own landing page. */}
        <section className="overflow-x-clip bg-[#3ccb7f] text-[#03140b]">
          <div className="grid items-center gap-12 container-px pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-0">
            <Reveal className="lg:py-24">
              <p className="text-xs font-bold uppercase tracking-[0.1em] font-semiwide">
                {resource.edition ? `${resource.edition} · ` : ""}Free {resource.format} guide
                {resource.pages ? ` · ${resource.pages} pages` : ""}
                {size ? ` · ${size}` : ""}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.035em]">
                <span className="block font-medium">{resource.title}</span>
                {resource.titleEmphasis && (
                  <span className="block font-black">{resource.titleEmphasis}</span>
                )}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#03140b]/80 sm:text-xl">
                {resource.subtitle}
              </p>
              <div className="mt-9">
                <GuideActions resource={resource} available={available} showPreview={false} tone="onGreen" />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="mx-auto -mb-20 w-[min(100%,24rem)] lg:mb-0 lg:w-full lg:max-w-[28rem] lg:translate-y-16">
              <GuideCover resource={resource} coverImage={hasCoverImage(resource)} showPages />
            </Reveal>
          </div>
        </section>

        <div className="container-px pt-32 pb-40 sm:pt-36">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            {/* What's inside */}
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                What&apos;s inside
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{resource.description}</p>
              <ul className="mt-8 space-y-4">
                {resource.inside.map((point) => (
                  <li key={point} className="flex gap-3 text-base leading-relaxed text-content">
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-wrap gap-1.5">
                {resource.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border-strong px-3 py-1 text-xs font-semibold text-content"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Preview */}
            <Reveal delay={0.06}>
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  Preview
                </h2>
                {available && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent link-underline"
                  >
                    Open in a new tab
                    <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>

              {available ? (
                <div className="mt-6 overflow-hidden rounded-3xl border border-border bg-card">
                  <iframe
                    src={`${url}#view=FitH`}
                    title={`Preview of ${resource.title} ${resource.titleEmphasis ?? ""}`}
                    className="block h-[75dvh] min-h-[32rem] w-full"
                  />
                </div>
              ) : (
                <div className="mt-6 flex min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-dashed border-border-strong bg-card px-8 text-center">
                  <FileText className="size-10 text-accent" />
                  <p className="mt-5 font-display text-xl font-bold">The PDF is on its way.</p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
                    Once it&apos;s published you&apos;ll be able to read it right here, or download it
                    to keep.
                  </p>
                </div>
              )}

              {available && (
                <p className="mt-4 text-sm text-muted">
                  Preview not showing on your phone? Use{" "}
                  <a href={url} download className="font-semibold text-content link-underline">
                    Download
                  </a>{" "}
                  or open it in a new tab.
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </main>

      <Footer tone="deep" />
    </>
  );
}
