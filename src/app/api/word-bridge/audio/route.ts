import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { BodyTooLarge, readBytesLimited } from "@/lib/auth-body";
import { classesFor } from "@/lib/word-bridge-server";
import { FIELD_LIMITS, MAX_CLIP_BYTES, MAX_CLIP_SECONDS, clean } from "@/lib/word-bridge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Home-language clips for word cards: a teacher (an adult) records a few seconds of
 * a word in the children's home language. Clips live under data/word-audio/, which
 * is git-ignored, one folder per class. Children can play a clip only once the card
 * is approved.
 */
const AUDIO_DIR = path.join(process.cwd(), "data", "word-audio");

const TYPES: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
};

const SAFE_ID = /^[a-z0-9-]{3,64}$/i;

function fileFor(classId: string, file: string) {
  if (!SAFE_ID.test(classId)) throw new Error("bad class id");
  if (!/^[a-z0-9]+\.(webm|ogg|m4a|mp3|wav)$/i.test(file)) throw new Error("bad file name");
  return path.join(AUDIO_DIR, classId, file);
}

/** GET ?id=<card>: the clip, for the card's teacher, or its class once approved. */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const db = await readDb();
  const { classes, canEdit } = classesFor(db, me);
  const ids = new Set(classes.map((c) => c.id));
  const card = (db.wordCards ?? []).find((c) => c.id === id && ids.has(c.classId));
  if (!card?.audio || (!canEdit && card.status !== "approved"))
    return NextResponse.json({ error: "No clip." }, { status: 404 });
  try {
    const bytes = await fs.readFile(fileFor(card.classId, card.audio.file));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": card.audio.mime,
        // Private (a signed-in class's clip), cacheable so it plays again offline.
        "Cache-Control": "private, max-age=604800",
        "Content-Length": String(bytes.length),
      },
    });
  } catch {
    return NextResponse.json({ error: "Clip file is missing." }, { status: 404 });
  }
}

/**
 * POST ?id=<card>&seconds=<n>&language=<name>&adult=1, body = the raw audio (teacher).
 * `adult=1` records the teacher's confirmation that this is an adult's own voice.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can add a clip." }, { status: 403 });
  const url = new URL(req.url);
  if (url.searchParams.get("adult") !== "1")
    return NextResponse.json({ error: "Please confirm the clip is an adult's own voice." }, { status: 400 });
  const id = url.searchParams.get("id") ?? "";
  const mime = (req.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  const ext = TYPES[mime];
  if (!ext) return NextResponse.json({ error: "That audio format is not supported." }, { status: 415 });
  const seconds = Math.min(MAX_CLIP_SECONDS, Math.max(0, Number(url.searchParams.get("seconds")) || 0));
  const language = clean(url.searchParams.get("language"), FIELD_LIMITS.language);
  if (!language) return NextResponse.json({ error: "Say which language the clip is in." }, { status: 400 });

  let bytes: Uint8Array | null;
  try {
    bytes = await readBytesLimited(req, MAX_CLIP_BYTES);
  } catch (err) {
    if (err instanceof BodyTooLarge)
      return NextResponse.json({ error: "The clip is too long. Keep it under 10 seconds." }, { status: 413 });
    throw err;
  }
  if (!bytes || bytes.length < 200) return NextResponse.json({ error: "The clip is empty." }, { status: 400 });

  return withDbLock(async () => {
    const db = await readDb();
    const mine = new Set(classesFor(db, me).classes.map((c) => c.id));
    const card = (db.wordCards ?? []).find((c) => c.id === id && mine.has(c.classId));
    if (!card) return NextResponse.json({ error: "Card not found." }, { status: 404 });
    const file = `${card.id}.${ext}`;
    const target = fileFor(card.classId, file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    if (card.audio && card.audio.file !== file) await fs.rm(fileFor(card.classId, card.audio.file), { force: true });
    await fs.writeFile(target, bytes);
    card.audio = { file, mime, seconds, language, at: Date.now() };
    card.updatedAt = card.audio.at;
    await writeDb(db);
    return NextResponse.json({ card });
  });
}

/** DELETE ?id=<card> (teacher): remove the clip file and the reference to it. */
export async function DELETE(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can remove a clip." }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  return withDbLock(async () => {
    const db = await readDb();
    const mine = new Set(classesFor(db, me).classes.map((c) => c.id));
    const card = (db.wordCards ?? []).find((c) => c.id === id && mine.has(c.classId));
    if (!card) return NextResponse.json({ error: "Card not found." }, { status: 404 });
    if (card.audio) await fs.rm(fileFor(card.classId, card.audio.file), { force: true });
    card.audio = undefined;
    card.updatedAt = Date.now();
    await writeDb(db);
    return NextResponse.json({ card });
  });
}
