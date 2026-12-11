import Image from "next/image";
import type { Resource } from "@/lib/resources";

/**
 * A guide's cover. Uses the real cover image when one exists in
 * public/guides/; otherwise draws the guide's cover: a dark tablet with a
 * light spine carrying the vertical title and date, the big green number,
 * the caption, the numbered list and the author. An optional round badge shows
 * the page count, like the guide's own promo page.
 *
 * Every size is in container units (cqw), so the cover looks identical at any
 * width it is placed at.
 */
export function GuideCover({
  resource,
  coverImage,
  showPages = false,
  className = "",
}: {
  resource: Resource;
  /** Pass true only when the cover image file actually exists. */
  coverImage?: boolean;
  /** Show the round page-count badge (needs `pages` on the resource). */
  showPages?: boolean;
  className?: string;
}) {
  const { cover } = resource;
  // Long lists use tighter rows so every entry still fits: 11-15 entries are
  // dense, 16+ (e.g. 20) are compact and also shrink the big number.
  const compact = cover.items.length > 15;
  const dense = !compact && cover.items.length > 10;

  return (
    <div className={`relative [container-type:inline-size] ${className}`}>
      <div className="relative aspect-[8/11] overflow-hidden rounded-[7cqw] bg-[#0b0d0c] p-[3.2cqw] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
        {coverImage && resource.coverImage ? (
          <div className="relative h-full w-full overflow-hidden rounded-[4.5cqw]">
            <Image
              src={`/guides/${resource.coverImage}`}
              alt={`${resource.title} ${resource.titleEmphasis ?? ""} cover`}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div aria-hidden className="flex h-full overflow-hidden rounded-[4.5cqw]">
            {/* Light spine: vertical title, date at the foot. */}
            <div className="flex w-[30%] shrink-0 flex-col items-start justify-end bg-[#eceee8] px-[3.5cqw] pb-[5cqw] text-[#0b0d0c]">
              {cover.spine && (
                <p
                  className="font-display font-black uppercase leading-[0.82] tracking-[-0.01em] font-condensed whitespace-pre-line [writing-mode:vertical-rl] rotate-180 text-[11cqw]"
                >
                  {cover.spine}
                </p>
              )}
              {cover.date && (
                <p className="mt-[4cqw] font-mono uppercase tracking-[0.18em] text-[2.1cqw]">
                  {cover.date}
                </p>
              )}
            </div>

            {/* Cover page */}
            <div className={`flex min-w-0 flex-1 flex-col bg-[#0b0d0c] px-[6.5cqw] ${compact ? "pt-[6cqw]" : "pt-[8cqw]"} pb-[5cqw] text-[#edf2ee]`}>
              <p className={`font-display font-black leading-[0.8] tracking-[-0.04em] text-[#3ccb7f] font-condensed ${compact ? "text-[18cqw]" : "text-[24cqw]"}`}>
                {cover.number}
              </p>
              <p className="mt-[3.5cqw] font-mono uppercase tracking-[0.2em] text-[#edf2ee]/85 text-[2.2cqw]">
                {cover.caption}
              </p>

              <ol className={`border-t border-white/15 ${compact ? "mt-[2.5cqw]" : dense ? "mt-[3.5cqw]" : "mt-[5cqw]"}`}>
                {cover.items.map((item, i) => (
                  <li
                    key={item}
                    className={`flex items-baseline gap-[2.5cqw] border-b border-white/15 ${
                      compact
                        ? "py-[0.4cqw] text-[2.05cqw] leading-[1.25]"
                        : dense
                          ? "py-[0.75cqw] text-[2.4cqw]"
                          : "py-[1.35cqw] text-[2.9cqw]"
                    }`}
                  >
                    <span className="font-mono text-[#3ccb7f] tabular">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{item}</span>
                  </li>
                ))}
              </ol>

              {cover.author && (
                <p className="mt-auto font-mono uppercase tracking-[0.2em] text-[#edf2ee]/75 text-[2.1cqw]">
                  {cover.author}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Round page-count badge, overlapping the bottom-right corner. */}
      {showPages && resource.pages && (
        <div className="absolute -right-[7cqw] bottom-[3cqw] flex aspect-square w-[30cqw] flex-col items-center justify-center rounded-full border border-[#03140b] bg-[#3ccb7f] text-[#03140b] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
          <span className="font-display font-bold leading-none tracking-[-0.03em] text-[10cqw]">
            {resource.pages}
          </span>
          <span className="mt-[1.5cqw] font-mono uppercase tracking-[0.18em] text-[2.4cqw]">
            Pages
          </span>
        </div>
      )}
    </div>
  );
}
