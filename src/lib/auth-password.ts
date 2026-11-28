/**
 * Password rules for new passwords (sign-up, change, reset). Existing passwords
 * that predate a rule keep working; the rule applies the next time one is set.
 *
 * - at least 8 characters, at most 256 (long passphrases are welcome);
 * - not one of the passwords that top every leaked-password list;
 * - not the account's own email or name.
 */

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 256;

/**
 * The most common passwords from public breach corpora (lower-cased), plus a few
 * that a student on Setu would reach for first.
 */
const COMMON = new Set(
  `
123456 123456789 12345678 1234567890 1234567 12345 1234 111111 000000 123123 123321 654321 666666 121212
112233 987654321 11111111 00000000 88888888 99999999 12341234 11223344 147258369 159753 123qwe 1q2w3e4r
1q2w3e4r5t 1qaz2wsx qwerty qwertyuiop qwerty123 qwerty12 asdfghjkl asdfgh zxcvbnm zxcvbnm123 qazwsx
password password1 password12 password123 passw0rd p@ssword p@ssw0rd pass1234 pass@123 password@123
iloveyou iloveyou1 princess princess1 sunshine sunshine1 football football1 baseball basketball cricket
cricket123 monkey monkey123 dragon dragon123 master letmein letmein1 welcome welcome1 welcome123 login
admin admin123 administrator abc123 abc12345 abcd1234 abcdefg abcdefgh aaaaaaaa shadow superman batman
spiderman pokemon minecraft minecraft1 fortnite roblox roblox123 starwars harrypotter hello123 hello1234
hellohello trustno1 freedom whatever qwerty1234 michael jennifer jordan23 charlie hunter2 secret secret123
computer internet samsung google india123 india@123 bharat123 krishna radhekrishna ganesh sairam
omsairam jaishriram jaihind setu setu123 setu1234 student student1 student123 school
school123 teacher teacher123 maths123 science123 india love123 lovely loveyou family family123
  `
    .split(/\s+/)
    .filter(Boolean),
);

/** Why a new password would be refused, or null when it is fine. */
export function passwordProblem(password: string, ctx: { email?: string; name?: string } = {}): string | null {
  if (password.length < PASSWORD_MIN) return `Password needs at least ${PASSWORD_MIN} characters.`;
  if (password.length > PASSWORD_MAX) return `Password can be at most ${PASSWORD_MAX} characters.`;
  const lc = password.toLowerCase();
  if (COMMON.has(lc) || /^(.)\1+$/.test(password) || isRun(lc))
    return "That password is one of the most common ones, so it is easy to guess. Try a short phrase only you would know.";
  const email = (ctx.email ?? "").trim().toLowerCase();
  const local = email.split("@")[0] ?? "";
  if (email && (lc === email || (local.length >= 4 && lc === local)))
    return "Your password can't be your email address.";
  const name = (ctx.name ?? "").trim().toLowerCase().replace(/\s+/g, "");
  if (name.length >= 4 && lc.replace(/\s+/g, "") === name) return "Your password can't be your name.";
  return null;
}

/** "abcdefgh", "12345678", "87654321": straight runs up or down the alphabet or digits. */
function isRun(s: string): boolean {
  if (s.length < 4) return false;
  let up = true;
  let down = true;
  for (let i = 1; i < s.length; i++) {
    const d = s.charCodeAt(i) - s.charCodeAt(i - 1);
    if (d !== 1) up = false;
    if (d !== -1) down = false;
  }
  return up || down;
}
