import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { BlobPreconditionFailedError, del, get, put } from "@vercel/blob";

/**
 * Where posts and photos are kept: the private Vercel Blob store connected to this project.
 * Set BLOG_LOCAL_DIR to a folder name to try the blog on your own computer without it.
 */
const localDir = process.env.BLOG_LOCAL_DIR;

export const storageReady = () =>
  Boolean(localDir || process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

const localPath = (name: string) => path.join(/* turbopackIgnore: true */ process.cwd(), localDir!, name);

// A compressed download marks its version tag as weak (W/"..."), which a save would not accept.
const strongTag = (etag?: string) => etag?.replace(/^W\//, "");

export async function readFileBytes(name: string): Promise<{ bytes: Buffer; etag?: string } | null> {
  if (localDir) {
    try {
      return { bytes: await readFile(localPath(name)) };
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
      throw e;
    }
  }
  // useCache: false always gives the newest version, so an edit shows at once.
  const file = await get(name, { access: "private", useCache: false });
  if (!file?.stream) return null;
  return { bytes: Buffer.from(await new Response(file.stream).arrayBuffer()), etag: strongTag(file.blob.etag) };
}

export async function saveFile(name: string, body: string | Buffer, contentType: string, etag?: string) {
  if (localDir) {
    await mkdir(path.dirname(localPath(name)), { recursive: true });
    await writeFile(localPath(name), body);
    return;
  }
  await put(name, body, {
    access: "private",
    contentType,
    allowOverwrite: true,
    ...(etag ? { ifMatch: etag } : {}),
  });
}

export async function deleteFile(name: string) {
  if (localDir) await rm(localPath(name), { force: true });
  else await del(name);
}

export const changedMeanwhile = (e: unknown) => e instanceof BlobPreconditionFailedError;
