import Link from "next/link";
import { ArrowDownToLine, Eye } from "lucide-react";
import { resourceUrl, type Resource } from "@/lib/resources";

/**
 * Preview + download buttons for a guide. Until the PDF exists in
 * public/guides/, shows a disabled "PDF coming soon" state instead of
 * links that would 404.
 */
export function GuideActions({
  resource,
  available,
  showPreview = true,
  tone = "default",
}: {
  resource: Resource;
  available: boolean;
  /** Link to the guide's preview page (hide it on the preview page itself). */
  showPreview?: boolean;
  /** "onGreen" swaps to black buttons for use on a bright green panel. */
  tone?: "default" | "onGreen";
}) {
  const primary =
    tone === "onGreen"
      ? "bg-[#03140b] text-[#3ccb7f] hover:bg-[#0b2a1c]"
      : "bg-accent text-on-accent hover:bg-accent-strong";
  const secondary =
    tone === "onGreen"
      ? "border-[#03140b] text-[#03140b] hover:bg-[#03140b] hover:text-[#3ccb7f]"
      : "border-border-strong text-content hover:border-accent hover:bg-accent hover:text-on-accent";

  if (!available) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
        <span
          aria-disabled="true"
          className={`inline-flex cursor-not-allowed items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold opacity-70 ${
            tone === "onGreen" ? "border-[#03140b] text-[#03140b]" : "border-border-strong text-content"
          }`}
        >
          <ArrowDownToLine className="size-4" />
          PDF coming soon
        </span>
        {showPreview && (
          <Link
            href={`/resources/${resource.slug}`}
            className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors duration-200 ${secondary}`}
          >
            <Eye className="size-4" />
            See what&apos;s inside
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
      <a
        href={resourceUrl(resource)}
        download
        className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-200 ${primary}`}
      >
        <ArrowDownToLine className="size-4" />
        Download free {resource.format}
      </a>
      {showPreview && (
        <Link
          href={`/resources/${resource.slug}`}
          className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors duration-200 ${secondary}`}
        >
          <Eye className="size-4" />
          Preview
        </Link>
      )}
    </div>
  );
}
