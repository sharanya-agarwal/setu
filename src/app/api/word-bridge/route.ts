import { NextResponse } from "next/server";
import { newId, readDb, userFromRequest, withDbLock, writeDb, type Db, type DbUser } from "@/lib/db";
import { readJsonOrNull } from "@/lib/auth-body";
import { aiConfigured } from "@/lib/ai";
import { classesFor, draftWithAI, findLessonById, hiLessonFor, vocabSources } from "@/lib/word-bridge-server";
import { FIELD_LIMITS, clean, cleanForms, toStudentCard, type WordCard } from "@/lib/word-bridge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

function pickClass(db: Db, me: DbUser, classId: string | null) {
  const { classes, canEdit } = classesFor(db, me);
  const k = classId ? classes.find((c) => c.id === classId) : classes[0];
  return { k, classes, canEdit };
}

function teacherView(db: Db, classId: string, lessonId: string) {
  const cards = (db.wordCards ?? [])
    .filter((c) => c.classId === classId && c.lessonId === lessonId)
    .sort((a, b) => a.termIndex - b.termIndex);
  const flags = (db.translationFlags ?? []).filter((f) => f.classId === classId && f.lessonId === lessonId && !f.resolvedAt);
  return { cards, flags };
}

/**
 * GET ?lesson=<id>[&class=<id>]
 *  - teacher: every card for the class and lesson (drafts too), the lesson's word
 *    list, and open translation flags.
 *  - student / parent: approved cards only, stripped of review details.
 */
export async function GET(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const url = new URL(req.url);
  const lessonId = url.searchParams.get("lesson") ?? "";
  const found = findLessonById(lessonId);
  if (!found) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });

  const db = await readDb();
  const { k, classes, canEdit } = pickClass(db, me, url.searchParams.get("class"));

  if (!canEdit) {
    const ids = new Set(classes.map((c) => c.id));
    const cards = (db.wordCards ?? [])
      .filter((c) => ids.has(c.classId) && c.lessonId === lessonId && c.status === "approved")
      .sort((a, b) => a.termIndex - b.termIndex)
      .map(toStudentCard);
    return NextResponse.json({ cards }, { headers: NO_STORE });
  }

  const hi = await hiLessonFor(found.subjectId, lessonId);
  const base = {
    lesson: {
      id: lessonId,
      subjectId: found.subjectId,
      title: found.lesson.title,
      titleHi: hi?.title ?? null,
      hasHindi: !!hi,
      sections: found.lesson.sections.map((s, i) => ({ title: s.title, titleHi: hi?.sections?.[i]?.title ?? null })),
    },
    vocab: vocabSources(found.lesson, hi),
    classes: classes.map((c) => ({ id: c.id, name: c.name, demo: !!c.demo })),
  };
  if (!k) return NextResponse.json({ ...base, classId: null, homeLanguage: "", aiReady: aiConfigured(), cards: [], flags: [] }, { headers: NO_STORE });
  return NextResponse.json(
    { ...base, classId: k.id, homeLanguage: k.homeLanguage ?? "", aiReady: aiConfigured(), ...teacherView(db, k.id, lessonId) },
    { headers: NO_STORE },
  );
}

/**
 * POST { lesson, class?, redo? } (teacher): make draft cards for the lesson's words.
 * Words that already have a card are left alone, unless `redo` is set, which re-drafts
 * cards that are still unchecked drafts the teacher has not touched, and rejected ones.
 * Approved cards are never overwritten. Nothing is ever approved here.
 */
export async function POST(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can draft word cards." }, { status: 403 });
  const body = await readJsonOrNull(req);
  const lessonId = String(body?.lesson ?? "");
  const found = findLessonById(lessonId);
  if (!found) return NextResponse.json({ error: "Lesson not found." }, { status: 404 });
  const redo = body?.redo === true;

  // Decide which words need a draft from a snapshot, ask the AI outside the lock (it
  // can take several seconds), then merge under the lock against fresh data.
  const snap = await readDb();
  const { k } = pickClass(snap, me, body?.class ? String(body.class) : null);
  if (!k) return NextResponse.json({ error: "You don't have a class yet." }, { status: 400 });
  const hi = await hiLessonFor(found.subjectId, lessonId);
  const vocab = vocabSources(found.lesson, hi);
  if (vocab.length === 0) return NextResponse.json({ error: "This lesson has no word list to draft from." }, { status: 400 });

  const replaceable = (c: WordCard | undefined) =>
    !c || (redo && ((c.status === "draft" && !c.editedByTeacher) || c.status === "rejected"));
  const existing = (snap.wordCards ?? []).filter((c) => c.classId === k.id && c.lessonId === lessonId);
  const wanted = vocab.filter((v) => replaceable(existing.find((c) => c.termIndex === v.index)));

  const homeLanguage = k.homeLanguage ?? "";
  const ai = await draftWithAI(found.lesson, hi, wanted, homeLanguage);
  if (ai.status !== "ok") console.warn(`[word-bridge] AI draft ${ai.status}: ${ai.reason}`);

  return withDbLock(async () => {
    const db = await readDb();
    db.wordCards ??= [];
    const now = Date.now();
    let drafted = 0;
    for (const v of wanted) {
      const current = db.wordCards.find((c) => c.classId === k.id && c.lessonId === lessonId && c.termIndex === v.index);
      if (!replaceable(current)) continue; // changed by the teacher while the AI was working
      const d = ai.status === "ok" ? ai.drafts.get(v.index) : undefined;
      // Without an AI draft, start from the lesson's own Hindi glossary line for the teacher to simplify.
      const fields = d ?? { hiTerm: v.hiTerm, enTerm: v.enTerm, simpleHi: v.hiDefinition.slice(0, 280), exampleHi: "", forms: [], homeTerm: "" };
      if (current && !d && current.status !== "rejected" && current.simpleHi) continue; // keep the old draft rather than blank it
      if (d) drafted++;
      const card: WordCard = {
        id: current?.id ?? newId(),
        classId: k.id,
        subjectId: found.subjectId,
        lessonId,
        termIndex: v.index,
        ...fields,
        homeTerm: fields.homeTerm || current?.homeTerm || undefined,
        homeLanguage: homeLanguage || current?.homeLanguage || undefined,
        status: "draft",
        origin: d ? "ai" : "lesson",
        editedByTeacher: false,
        audio: current?.audio,
        createdAt: current?.createdAt ?? now,
        updatedAt: now,
      };
      if (current) db.wordCards[db.wordCards.indexOf(current)] = card;
      else db.wordCards.push(card);
    }
    await writeDb(db);
    return NextResponse.json(
      {
        ai: ai.status,
        drafted,
        asked: wanted.length,
        classId: k.id,
        ...teacherView(db, k.id, lessonId),
      },
      { headers: NO_STORE },
    );
  });
}

/**
 * PATCH { id, action, hiTerm?, enTerm?, simpleHi?, exampleHi?, forms? } (teacher).
 * action: "save" (keep status), "approve" (save, then approve), "reject", "reopen".
 */
export async function PATCH(req: Request) {
  const me = await userFromRequest(req);
  if (!me) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (me.role !== "educator") return NextResponse.json({ error: "Only a teacher can change word cards." }, { status: 403 });
  const body = await readJsonOrNull(req);
  const id = String(body?.id ?? "");
  const action = String(body?.action ?? "");
  if (!["save", "approve", "reject", "reopen"].includes(action))
    return NextResponse.json({ error: "Unknown action." }, { status: 400 });

  return withDbLock(async () => {
    const db = await readDb();
    const mine = new Set(classesFor(db, me).classes.map((c) => c.id));
    const card = (db.wordCards ?? []).find((c) => c.id === id && mine.has(c.classId));
    if (!card) return NextResponse.json({ error: "Card not found." }, { status: 404 });

    if (action === "save" || action === "approve") {
      const next = {
        hiTerm: body?.hiTerm !== undefined ? clean(body.hiTerm, FIELD_LIMITS.hiTerm) : card.hiTerm,
        enTerm: body?.enTerm !== undefined ? clean(body.enTerm, FIELD_LIMITS.enTerm) : card.enTerm,
        simpleHi: body?.simpleHi !== undefined ? clean(body.simpleHi, FIELD_LIMITS.simpleHi) : card.simpleHi,
        exampleHi: body?.exampleHi !== undefined ? clean(body.exampleHi, FIELD_LIMITS.exampleHi) : card.exampleHi,
        forms: body?.forms !== undefined ? cleanForms(body.forms) : card.forms ?? [],
        homeTerm: body?.homeTerm !== undefined ? clean(body.homeTerm, FIELD_LIMITS.homeTerm) : card.homeTerm ?? "",
      };
      const changed =
        next.hiTerm !== card.hiTerm ||
        next.enTerm !== card.enTerm ||
        next.simpleHi !== card.simpleHi ||
        next.exampleHi !== card.exampleHi ||
        next.forms.join("|") !== (card.forms ?? []).join("|") ||
        next.homeTerm !== (card.homeTerm ?? "");
      if (action === "approve" && (!next.hiTerm || !next.simpleHi))
        return NextResponse.json({ error: "A card needs the Hindi word and a plain-Hindi explanation before it can be approved." }, { status: 400 });
      Object.assign(card, next);
      if (!card.homeTerm) delete card.homeTerm;
      if (body?.homeLanguage !== undefined) card.homeLanguage = clean(body.homeLanguage, FIELD_LIMITS.language) || undefined;
      else if (card.homeTerm && !card.homeLanguage) card.homeLanguage = db.schoolClasses?.find((c) => c.id === card.classId)?.homeLanguage;
      if (changed) card.editedByTeacher = true;
      if (action === "approve") card.status = "approved";
    } else if (action === "reject") {
      card.status = "rejected";
    } else {
      card.status = "draft";
    }
    card.updatedAt = Date.now();
    if (action !== "save") {
      card.reviewedAt = card.updatedAt;
      card.reviewedBy = me.id;
    }
    await writeDb(db);
    return NextResponse.json({ card }, { headers: NO_STORE });
  });
}
