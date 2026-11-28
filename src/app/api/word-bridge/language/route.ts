import { NextResponse } from "next/server";
import { readDb, userFromRequest, withDbLock, writeDb } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { DEFAULT_TEACHING_LANGUAGE, cleanLanguage } from "@/lib/class-language";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * A class's languages, set by its teacher.
 * GET -> { classes: [{ id, name, homeLanguage, teachingLanguage }] }
 * PUT { class?, homeLanguage, teachingLanguage? } -> the updated class.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "This is for teachers." }, { status: 403 });
  const db = await readDb();
  const classes = (db.schoolClasses ?? [])
    .filter((k) => k.teacherId === me.id)
    .map((k) => ({
      id: k.id,
      name: k.name,
      homeLanguage: k.homeLanguage ?? "",
      teachingLanguage: k.teachingLanguage || DEFAULT_TEACHING_LANGUAGE,
    }));
  return NextResponse.json({ classes }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "This is for teachers." }, { status: 403 });
  const body = await readJsonOrNull(req);
  const home = cleanLanguage(body?.homeLanguage);
  const teaching = body?.teachingLanguage !== undefined ? cleanLanguage(body.teachingLanguage) : undefined;
  return withDbLock(async () => {
    const db = await readDb();
    const mine = (db.schoolClasses ?? []).filter((k) => k.teacherId === me.id);
    const k = body?.class ? mine.find((c) => c.id === String(body.class)) : mine[0];
    if (!k) return NextResponse.json({ error: "You don't have a class yet." }, { status: 400 });
    k.homeLanguage = home || undefined;
    if (teaching !== undefined) k.teachingLanguage = teaching || undefined;
    await writeDb(db);
    return NextResponse.json({
      class: { id: k.id, name: k.name, homeLanguage: k.homeLanguage ?? "", teachingLanguage: k.teachingLanguage || DEFAULT_TEACHING_LANGUAGE },
    });
  });
}
