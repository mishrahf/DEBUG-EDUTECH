import path from "path";

// Production points this at the persistent disk. Files added to public/ after
// the build are not served by Next.js, so /uploads/[filename] reads from here.
export const UPLOADS_DIR =
  process.env.UPLOADS_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "public", "uploads");

export const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const TYPE_BY_EXTENSION: Record<string, string> = Object.fromEntries(
  Object.entries(EXTENSION_BY_TYPE).map(([type, extension]) => [extension, type]),
);
