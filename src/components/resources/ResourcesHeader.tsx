import Link from "next/link";
import { ArrowDownToLine, ArrowLeft } from "lucide-react";
import { profile } from "@/lib/data";

/** Slim fixed header for the /resources pages: a back link and the resume. */
export function ResourcesHeader({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="flex h-[4.5rem] w-full items-center justify-between gap-6 container-px">
        <Link
          href={backHref}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-content"
        >
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
          {backLabel}
        </Link>
        <a
          href={profile.resumeUrl}
          download
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors duration-200 hover:bg-accent-strong"
        >
          <ArrowDownToLine className="size-4" />
          Resume
        </a>
      </div>
    </header>
  );
}
