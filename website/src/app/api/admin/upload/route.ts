import { NextRequest, NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { EXTENSION_BY_TYPE, UPLOADS_DIR } from "@/lib/uploads";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: "Only JPEG, PNG, WEBP, or GIF images are allowed" }, { status: 400 });
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json({ error: "Image must be smaller than 5MB" }, { status: 400 });
  }

  const extension = EXTENSION_BY_TYPE[file.type];
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${extension}`;
  const destination = path.join(/* turbopackIgnore: true */ UPLOADS_DIR, filename);

  const buffer = Buffer.from(await file.arrayBuffer());
  await mkdir(UPLOADS_DIR, { recursive: true });
  await writeFile(destination, buffer);

  return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
}
