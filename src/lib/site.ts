/** The address this copy of Setu is served from (absolute URLs in metadata). Local by default. */
export const SITE_URL = (process.env.SETU_SITE_URL?.trim() || "http://localhost:3400").replace(/\/+$/, "");
