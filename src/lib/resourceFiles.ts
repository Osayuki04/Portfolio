// Server-only: uses the file system. Import it from server components only.
import fs from "node:fs";
import path from "node:path";
import type { Resource } from "@/lib/resources";

/**
 * True once the guide's PDF has been dropped into public/guides/.
 * Checked on the server at build time, so a newly added PDF goes live on the
 * next build / deploy.
 */
export function isResourceAvailable(r: Resource): boolean {
  try {
    return fs.statSync(path.join(process.cwd(), "public", "guides", r.file)).isFile();
  } catch {
    return false;
  }
}

/** File size in a readable form, e.g. "2.4 MB", or null if not there yet. */
export function resourceSize(r: Resource): string | null {
  try {
    const bytes = fs.statSync(path.join(process.cwd(), "public", "guides", r.file)).size;
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return null;
  }
}

/** True if the optional cover image exists in public/guides/. */
export function hasCoverImage(r: Resource): boolean {
  if (!r.coverImage) return false;
  try {
    return fs.statSync(path.join(process.cwd(), "public", "guides", r.coverImage)).isFile();
  } catch {
    return false;
  }
}
