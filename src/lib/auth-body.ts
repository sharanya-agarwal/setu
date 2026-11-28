/**
 * Read a JSON request body with a hard size cap.
 *
 * `await req.json()` buffers whatever the client sends. On a one-file database a
 * 200 MB "progress save" would be read into memory and then written to disk on every
 * save after it. This stops reading at the cap and answers 413 instead.
 */

export class BodyTooLarge extends Error {
  constructor(public readonly limit: number) {
    super(`Request body larger than ${limit} bytes`);
  }
}

/** Default cap for ordinary JSON requests (forms, small actions). */
export const SMALL_BODY = 64 * 1024;

/**
 * Parse the body as JSON, refusing anything over `maxBytes`. Returns null for an
 * empty or malformed body (the routes already treat null as "bad request"), and
 * throws BodyTooLarge past the cap.
 */
export async function readJsonLimited(req: Request, maxBytes: number = SMALL_BODY): Promise<unknown> {
  const declared = Number(req.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) throw new BodyTooLarge(maxBytes);
  if (!req.body) return null;
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel().catch(() => undefined);
      throw new BodyTooLarge(maxBytes);
    }
    chunks.push(value);
  }
  if (size === 0) return null;
  const buf = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  try {
    return JSON.parse(new TextDecoder().decode(buf));
  } catch {
    return null;
  }
}

/**
 * Read a raw (binary) request body with a hard size cap, for uploads that are not
 * JSON (a few seconds of speech). Returns null for an empty body and throws
 * BodyTooLarge past the cap, without buffering the rest.
 */
export async function readBytesLimited(req: Request, maxBytes: number): Promise<Uint8Array | null> {
  const declared = Number(req.headers.get("content-length") ?? "");
  if (Number.isFinite(declared) && declared > maxBytes) throw new BodyTooLarge(maxBytes);
  if (!req.body) return null;
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel().catch(() => undefined);
      throw new BodyTooLarge(maxBytes);
    }
    chunks.push(value);
  }
  if (size === 0) return null;
  const buf = new Uint8Array(size);
  let off = 0;
  for (const c of chunks) {
    buf.set(c, off);
    off += c.byteLength;
  }
  return buf;
}

/** The JSON answer for an over-size body. */
export function tooLargeBody(): Response {
  return Response.json({ error: "That request is too large." }, { status: 413 });
}

/**
 * The drop-in replacement for `await req.json().catch(() => null)`: the same null for
 * a missing or malformed body, and also null (so the route answers "bad request")
 * for a body over the cap, instead of buffering it.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- same type as req.json()
export async function readJsonOrNull(req: Request, maxBytes: number = SMALL_BODY): Promise<any> {
  try {
    return await readJsonLimited(req, maxBytes);
  } catch {
    return null;
  }
}
