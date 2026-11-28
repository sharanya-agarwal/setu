/**
 * Lightweight email sanity-checking used at signup. This is NOT full verification
 * (that needs an emailed OTP/confirmation link — a separate feature), but it rejects
 * malformed addresses, single-label domains, obvious placeholders, and the common
 * throwaway/temporary-mail providers so fake accounts are harder to create.
 */

// A sample of widely-used disposable / temporary mail domains.
const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "10minutemail.com", "guerrillamail.com", "guerrillamail.info",
  "tempmail.com", "temp-mail.org", "throwawaymail.com", "yopmail.com", "getnada.com",
  "trashmail.com", "sharklasers.com", "maildrop.cc", "dispostable.com", "fakeinbox.com",
  "mailnesia.com", "mohmal.com", "spam4.me", "tempr.email", "moakt.com", "emailondeck.com",
]);

// Obvious placeholder domains people type when faking an address.
const PLACEHOLDER_DOMAINS = new Set([
  "example.com", "example.org", "test.com", "test.test", "fake.com", "fake.fake",
  "email.com", "domain.com", "abc.com", "asdf.com", "aaa.com", "xyz.com", "none.com",
]);

/**
 * Returns a human-readable problem string if the email should be rejected, or null
 * if it looks acceptable. Callers should lowercase/trim first (this also does so).
 */
export function emailProblem(raw: string): string | null {
  const email = String(raw ?? "").trim().toLowerCase();
  if (!email) return "Please enter your email address.";
  // Structure: something @ something . tld(2+ letters). No spaces, single @.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "That doesn't look like a valid email address.";
  const [local, domain] = email.split("@");
  if (local.length < 1 || local.startsWith(".") || local.endsWith(".") || local.includes("..")) {
    return "That doesn't look like a valid email address.";
  }
  const labels = domain.split(".");
  const tld = labels[labels.length - 1];
  // Domain must have at least one dot and an alphabetic TLD of 2+ chars.
  if (labels.length < 2 || !/^[a-z]{2,}$/.test(tld)) return "Please use a real email address.";
  if (PLACEHOLDER_DOMAINS.has(domain) || /^(test|fake|invalid|localhost|example)$/.test(labels[0])) {
    return "Please use your real email address so you don't lose access to your account.";
  }
  if (DISPOSABLE_DOMAINS.has(domain)) {
    return "Please use a permanent email address — temporary inboxes aren't allowed.";
  }
  return null;
}
