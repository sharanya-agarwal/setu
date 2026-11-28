/**
 * Best-effort country detection from the browser's own timezone.
 *
 * Deliberately NOT an IP lookup: no third-party geolocation service, no IP leaves the
 * device, nothing to configure, and it works offline. The browser already knows its
 * timezone, and for a single-country-per-zone mapping that's accurate enough to
 * pre-fill a field the student can correct.
 *
 * It is a guess, so it's only ever used as a DEFAULT — anything the student types
 * themselves wins.
 */

/** IANA zone -> country. Ordered by where Setu students actually are. */
const ZONE_COUNTRY: Record<string, string> = {
  // South Asia
  "Asia/Kolkata": "India",
  "Asia/Calcutta": "India",
  "Asia/Karachi": "Pakistan",
  "Asia/Dhaka": "Bangladesh",
  "Asia/Colombo": "Sri Lanka",
  "Asia/Kathmandu": "Nepal",
  "Asia/Thimphu": "Bhutan",
  "Indian/Maldives": "Maldives",

  // Gulf — a lot of CBSE/IB families
  "Asia/Dubai": "United Arab Emirates",
  "Asia/Muscat": "Oman",
  "Asia/Qatar": "Qatar",
  "Asia/Bahrain": "Bahrain",
  "Asia/Kuwait": "Kuwait",
  "Asia/Riyadh": "Saudi Arabia",

  // South-east + east Asia
  "Asia/Singapore": "Singapore",
  "Asia/Kuala_Lumpur": "Malaysia",
  "Asia/Jakarta": "Indonesia",
  "Asia/Bangkok": "Thailand",
  "Asia/Manila": "Philippines",
  "Asia/Hong_Kong": "Hong Kong",
  "Asia/Tokyo": "Japan",
  "Asia/Seoul": "South Korea",
  "Asia/Shanghai": "China",

  // UK / Europe
  "Europe/London": "United Kingdom",
  "Europe/Dublin": "Ireland",
  "Europe/Paris": "France",
  "Europe/Berlin": "Germany",
  "Europe/Madrid": "Spain",
  "Europe/Rome": "Italy",
  "Europe/Amsterdam": "Netherlands",
  "Europe/Zurich": "Switzerland",
  "Europe/Stockholm": "Sweden",
  "Europe/Oslo": "Norway",
  "Europe/Lisbon": "Portugal",
  "Europe/Warsaw": "Poland",
  "Europe/Moscow": "Russia",
  "Europe/Istanbul": "Turkey",

  // Africa
  "Africa/Lagos": "Nigeria",
  "Africa/Nairobi": "Kenya",
  "Africa/Johannesburg": "South Africa",
  "Africa/Cairo": "Egypt",
  "Africa/Accra": "Ghana",
  "Africa/Dar_es_Salaam": "Tanzania",
  "Africa/Kampala": "Uganda",

  // Americas
  "America/New_York": "United States",
  "America/Chicago": "United States",
  "America/Denver": "United States",
  "America/Phoenix": "United States",
  "America/Los_Angeles": "United States",
  "America/Anchorage": "United States",
  "Pacific/Honolulu": "United States",
  "America/Toronto": "Canada",
  "America/Vancouver": "Canada",
  "America/Edmonton": "Canada",
  "America/Winnipeg": "Canada",
  "America/Halifax": "Canada",
  "America/Mexico_City": "Mexico",
  "America/Sao_Paulo": "Brazil",
  "America/Argentina/Buenos_Aires": "Argentina",
  "America/Bogota": "Colombia",
  "America/Santiago": "Chile",
  "America/Lima": "Peru",

  // Oceania
  "Australia/Sydney": "Australia",
  "Australia/Melbourne": "Australia",
  "Australia/Brisbane": "Australia",
  "Australia/Perth": "Australia",
  "Australia/Adelaide": "Australia",
  "Pacific/Auckland": "New Zealand",
  "Pacific/Fiji": "Fiji",
};

/** Coarse fallback when the exact zone isn't listed — better than nothing. */
const PREFIX_COUNTRY: [string, string][] = [
  ["Asia/Kolkata", "India"],
  ["Australia/", "Australia"],
  ["America/Argentina/", "Argentina"],
];

/**
 * The student's likely country, or null if we can't tell.
 * Safe to call during render — returns null on the server.
 */
export function detectCountry(): string | null {
  if (typeof Intl === "undefined") return null;
  let zone: string | undefined;
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return null;
  }
  if (!zone) return null;
  if (ZONE_COUNTRY[zone]) return ZONE_COUNTRY[zone];
  for (const [prefix, country] of PREFIX_COUNTRY) {
    if (zone.startsWith(prefix)) return country;
  }
  return null;
}

/** The raw timezone, stored alongside the guess so a wrong mapping is debuggable. */
export function detectTimezone(): string | null {
  if (typeof Intl === "undefined") return null;
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}
