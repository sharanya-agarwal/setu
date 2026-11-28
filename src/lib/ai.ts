import Anthropic from "@anthropic-ai/sdk";

/**
 * Shared server-side LLM call. Uses the same server key that powers the tutor
 * (Groq / Gemini / Anthropic / OpenAI, auto-detected by prefix). Returns plain text.
 * Throws on misconfiguration or provider error so callers can surface a message.
 */

type ChatMsg = { role: "user" | "assistant"; content: string };

/**
 * Hosted models can be withdrawn by the provider, so the model is an ordered list
 * rather than one string: a model that answers "model_not_found" falls through to
 * the next one.
 *
 * Set GROQ_MODEL to force a specific model; it's tried first, then these.
 * openai/gpt-oss-20b comes last: with a small token budget it can return an empty reply.
 */
// gpt-oss models reason before answering: they are called with reasoning_effort "low"
// and extra room (see isReasoningModel) so the answer itself is not cut short.
export const GROQ_FALLBACK_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

export function isReasoningModel(model: string): boolean {
  return /gpt-oss/i.test(model);
}

/**
 * Reasoning models sometimes emit their scratchpad. A student must never see it, so
 * it's stripped centrally rather than trusting every model to behave.
 */
export function stripReasoning(text: string): string {
  return text
    .replace(/<think>[\s\S]*?<\/think>/gi, "")
    .replace(/<think>[\s\S]*$/i, "")
    .trim();
}

export function groqModelChain(): string[] {
  const preferred = process.env.GROQ_MODEL?.trim();
  return preferred
    ? [preferred, ...GROQ_FALLBACK_MODELS.filter((m) => m !== preferred)]
    : [...GROQ_FALLBACK_MODELS];
}

/**
 * Turn a provider error into something a student should be allowed to read.
 *
 * Raw provider messages carry internal organisation ids, service-tier names and
 * billing links. None of that is a child's business, and a billing upsell for
 * somebody else's account is worse than useless to them.
 */
export function friendlyAIError(message: string): string {
  if (isRateLimited(0, message)) {
    const wait = /try again in ([\d.]+)s/i.exec(message);
    const secs = wait ? Math.ceil(Number(wait[1])) : null;
    return secs
      ? `Setu is busy right now — try again in about ${secs} seconds.`
      : "Setu is busy right now — try again in a moment.";
  }
  if (/quota|insufficient|billing|credit/i.test(message))
    return "Setu has run out of AI capacity for now. Your teacher or parent can top it up.";
  if (/timeout|ETIMEDOUT|ECONNRESET|fetch failed/i.test(message))
    return "That took too long to come back. Try again.";
  return "Something went wrong on our side. Try again in a moment.";
}

/** True when the provider is telling us the model itself is gone, not that we sent junk. */
export function isModelGone(status: number, message: string): boolean {
  return status === 404 || /model_not_found|decommission|does not exist|not supported/i.test(message);
}

/**
 * Rate limits are per-model on Groq, so a 429 on one model is worth retrying on the
 * next rather than failing the request. Groq's free tier is 8k tokens/minute, which
 * two students using AI in the same minute will exceed.
 */
export function isRateLimited(status: number, message: string): boolean {
  return status === 429 || /rate limit|too many requests|TPM|RPM/i.test(message);
}

/** Worth trying the next model in the chain rather than giving up. */
function shouldFallThrough(status: number, message: string): boolean {
  return isModelGone(status, message) || isRateLimited(status, message);
}

function serverKey(): string | null {
  return (
    process.env.GROQ_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.ANTHROPIC_API_KEY ||
    process.env.OPENAI_API_KEY ||
    null
  );
}

export function aiConfigured(): boolean {
  return !!serverKey();
}

/** Split a data URL ("data:image/png;base64,AAAA") into its media type + base64 payload. */
function parseDataUrl(dataUrl: string): { mediaType: string; base64: string } | null {
  const m = /^data:([^;]+);base64,([\s\S]+)$/.exec(dataUrl);
  if (!m) return null;
  return { mediaType: m[1], base64: m[2] };
}

/**
 * Vision call: send one image plus a prompt, get plain-text feedback. Groq's default
 * text model can't see images, so it (and any missing key) throws — callers fall back
 * to non-AI guidance.
 */
/**
 * Groq's vision-capable models, in order. Most models Groq serves are text-only and
 * reject an image part outright ("messages[0].content must be a string"), so this is
 * not interchangeable with the text chain. It is a list for the same reason the text
 * models are: a withdrawn model falls through to the next instead of taking the
 * feature down.
 *
 * Set GROQ_VISION_MODEL to force a specific model; it is tried first, then these.
 */
export const GROQ_VISION_FALLBACK_MODELS = ["qwen/qwen3.8-27b"];

export function groqVisionChain(): string[] {
  const preferred = process.env.GROQ_VISION_MODEL?.trim();
  return preferred
    ? [preferred, ...GROQ_VISION_FALLBACK_MODELS.filter((m) => m !== preferred)]
    : [...GROQ_VISION_FALLBACK_MODELS];
}

/**
 * A key belonging to a provider that can actually SEE images.
 *
 * Not serverKey(): that returns the Groq key first. The dedicated vision providers
 * come first here because they read handwriting more accurately; Groq is the last
 * resort, so a Groq-only setup can still read a photo.
 */
export function visionKey(): string | null {
  return (
    process.env.ANTHROPIC_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.GROQ_API_KEY ||
    null
  );
}

/** True when Setu can read a photo. Callers must offer a typed fallback when false. */
export function visionConfigured(): boolean {
  return !!visionKey();
}

/**
 * `opts.groqOnly` keeps the picture on Groq even when other providers' keys are set.
 */
export async function askAIVision(system: string, prompt: string, imageDataUrl: string, maxTokens = 500, opts: { groqOnly?: boolean } = {}): Promise<string> {
  const key = opts.groqOnly ? process.env.GROQ_API_KEY || null : visionKey();
  if (!key) throw new Error("No vision-capable AI key configured.");
  const img = parseDataUrl(imageDataUrl);
  if (!img) throw new Error("Bad image data.");

  if (key.startsWith("sk-ant-")) {
    const client = new Anthropic({ apiKey: key });
    const resp = await client.messages.create({
      model: process.env.SETU_VISION_MODEL || process.env.SETU_MODEL || "claude-sonnet-5",
      max_tokens: maxTokens,
      system,
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: img.mediaType as "image/png", data: img.base64 } },
            { type: "text", text: prompt },
          ],
        },
      ],
    });
    return resp.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
  }

  const isGroq = key.startsWith("gsk_");
  const { baseUrl, models } = key.startsWith("AIza")
    ? { baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai", models: [process.env.GEMINI_VISION_MODEL || "gemini-2.0-flash"] }
    : isGroq
      ? { baseUrl: "https://api.groq.com/openai/v1", models: groqVisionChain() }
      : { baseUrl: "https://api.openai.com/v1", models: [process.env.OPENAI_VISION_MODEL || "gpt-4o-mini"] };

  // Groq's vision models may think out loud before answering, and any scratchpad is
  // charged against the same budget as the reply, so they get headroom — but the
  // free tier's whole per-minute allowance is 8,000 tokens SHARED with the image
  // and the prompt. The original x3+700 asked for 5,200 output on a 1,500-token
  // call, which alone could exceed the minute. x2+400 leaves room for the photo.
  const budget = isGroq ? maxTokens * 2 + 400 : maxTokens;

  let lastError = "";
  for (const model of models) {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        max_tokens: budget,
        messages: [
          { role: "system", content: system },
          {
            role: "user",
            content: [
              { type: "text", text: prompt },
              { type: "image_url", image_url: { url: imageDataUrl } },
            ],
          },
        ],
      }),
    });
    const data = await res.json();
    if (res.ok) {
      const text = stripReasoning(String(data?.choices?.[0]?.message?.content ?? ""));
      if (text) return text;
      lastError = "The model returned an empty reply.";
      console.warn(`[ai] vision model "${model}" returned nothing, falling back.`);
      continue;
    }
    lastError = data?.error?.message || `AI service error (${res.status}).`;
    if (!shouldFallThrough(res.status, lastError)) break;
    console.warn(`[ai] vision model "${model}" unavailable, falling back. (${lastError})`);
  }
  throw new Error(lastError || "AI service error.");
}

/**
 * `opts.json` asks OpenAI-compatible providers for guaranteed-valid JSON. Without it,
 * Llama-class models happily emit raw newlines inside string literals, which JSON.parse
 * rejects — so any caller doing JSON.parse on the result should set it.
 */
export async function askAI(
  system: string,
  messages: ChatMsg[],
  maxTokens = 800,
  opts: { json?: boolean } = {}
): Promise<string> {
  const key = serverKey();
  if (!key) throw new Error("No server AI key configured.");

  // Anthropic uses its own SDK; everything else speaks the OpenAI chat format.
  if (key.startsWith("sk-ant-")) {
    const client = new Anthropic({ apiKey: key });
    const resp = await client.messages.create({
      model: process.env.SETU_MODEL || "claude-sonnet-5",
      max_tokens: maxTokens,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });
    return resp.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();
  }

  const { baseUrl, models } = key.startsWith("gsk_")
    ? { baseUrl: "https://api.groq.com/openai/v1", models: groqModelChain() }
    : key.startsWith("AIza")
      ? { baseUrl: "https://generativelanguage.googleapis.com/v1beta/openai", models: [process.env.GEMINI_MODEL || "gemini-2.0-flash"] }
      : { baseUrl: "https://api.openai.com/v1", models: [process.env.OPENAI_MODEL || "gpt-4o-mini"] };

  let lastError = "";
  for (const model of models) {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model,
        max_tokens: isReasoningModel(model) ? maxTokens + 800 : maxTokens,
        ...(isReasoningModel(model) ? { reasoning_effort: "low" } : {}),
        messages: [{ role: "system", content: system }, ...messages],
        ...(opts.json ? { response_format: { type: "json_object" } } : {}),
      }),
    });
    const data = await res.json();
    if (res.ok) {
      const text = stripReasoning(String(data?.choices?.[0]?.message?.content ?? ""));
      if (text) return text;
      // A 200 with no content — a reasoning model burned the whole token budget.
      // Useless to the caller, so treat it like a dead model and try the next one.
      lastError = "The model returned an empty reply.";
      console.warn(`[ai] model "${model}" returned nothing, falling back.`);
      continue;
    }

    lastError = data?.error?.message || `AI service error (${res.status}).`;
    // A missing model or a rate limit is worth retrying elsewhere; a bad key or a bad
    // request would fail identically on every model and just burn time.
    if (!shouldFallThrough(res.status, lastError)) break;
    console.warn(`[ai] model "${model}" unavailable, falling back. (${lastError})`);
  }
  throw new Error(lastError || "AI service error.");
}

/**
 * Pull complete objects out of a JSON array that was cut off mid-stream.
 *
 * A model that hits its token ceiling mid-array leaves valid objects followed by a
 * half-written one. Throwing the whole reply away loses work the student is waiting
 * on, so this walks the text tracking brace depth — ignoring braces inside strings —
 * and keeps every object that actually closed.
 *
 * `arrayKey` is the property whose array to salvage, e.g. "questions".
 */
export function salvageArray(text: string, arrayKey: string): unknown[] {
  const start = text.indexOf(`"${arrayKey}"`);
  if (start < 0) return [];
  const open = text.indexOf("[", start);
  if (open < 0) return [];

  const out: unknown[] = [];
  let depth = 0;
  let objStart = -1;
  let inString = false;
  let escaped = false;

  for (let i = open; i < text.length; i++) {
    const ch = text[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      escaped = true;
      continue;
    }
    if (ch === '"') inString = !inString;
    if (inString) continue;

    if (ch === "{") {
      if (depth === 0) objStart = i;
      depth++;
    } else if (ch === "}") {
      depth--;
      if (depth === 0 && objStart >= 0) {
        try {
          out.push(JSON.parse(text.slice(objStart, i + 1)));
        } catch {
          /* skip anything that still won't parse */
        }
        objStart = -1;
      }
    } else if (ch === "]" && depth === 0) {
      break;
    }
  }
  return out;
}
