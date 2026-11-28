/**
 * Outbound email — optional.
 *
 * Setu has never had an email provider, so anything that needs to reach a user off
 * the platform has been sent by hand. This wraps that gap rather than pretending it
 * doesn't exist: if RESEND_API_KEY is set, mail goes out; if not, `sendMail` reports
 * that it couldn't send and the caller falls back to something a human can do.
 *
 * Set RESEND_API_KEY (resend.com, free tier) and MAIL_FROM to switch it on.
 */

export function mailConfigured(): boolean {
  return !!process.env.RESEND_API_KEY;
}

export interface MailResult {
  sent: boolean;
  /** Why it didn't send, for logs — never shown to the person requesting. */
  reason?: string;
}

export async function sendMail(to: string, subject: string, text: string): Promise<MailResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false, reason: "no RESEND_API_KEY configured" };

  const from = process.env.MAIL_FROM || "Setu <onboarding@resend.dev>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({ from, to, subject, text }),
    });
    if (!res.ok) {
      const body = await res.text();
      return { sent: false, reason: `resend ${res.status}: ${body.slice(0, 200)}` };
    }
    return { sent: true };
  } catch (e) {
    return { sent: false, reason: e instanceof Error ? e.message : "unknown error" };
  }
}
