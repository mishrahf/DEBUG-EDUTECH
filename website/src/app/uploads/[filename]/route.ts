import { readFile } from "fs/promises";
import path from "path";
import { TYPE_BY_EXTENSION, UPLOADS_DIR } from "@/lib/uploads";

export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;

  // Only names the upload route generates; this also rules out path traversal.
  const match = /^[a-z0-9-]+\.(jpg|png|webp|gif)$/.exec(filename);
  if (!match) return new Response("Not found", { status: 404 });

  try {
    const file = await readFile(path.join(/* turbopackIgnore: true */ UPLOADS_DIR, filename));
    return new Response(new Uint8Array(file), {
      headers: {
        "Content-Type": TYPE_BY_EXTENSION[match[1]],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return new Response("Not found", { status: 404 });
    }
    throw error;
  }
}
