import { readFileBytes, storageReady } from "@/lib/blog/files";
import { photoFile } from "@/lib/blog/posts";

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const found = /^[0-9a-f-]{36}\.jpg$/.test(file) && storageReady() ? await readFileBytes(photoFile(file)) : null;
  if (!found) return new Response("Not found", { status: 404 });
  return new Response(new Uint8Array(found.bytes), {
    headers: {
      "Content-Type": "image/jpeg",
      "X-Content-Type-Options": "nosniff",
      // A new photo always gets a new name, so this one can be remembered for good.
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
