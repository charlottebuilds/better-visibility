/** Pure helpers for the DeepL translation path (tested in src/test/deepl.test.ts). */

export const KEEP_TERMS = [
  "Better Visibility", "bettervisibility", "E-E-A-T", "Core Web Vitals", "AI Overviews", "AI Search",
  "ChatGPT", "Perplexity", "Google", "Gemini", "SERP", "SEO", "GEO", "LLM",
];
const termRe = new RegExp(`(?<![\\w-])(${KEEP_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\-]/g, "\\$&")).join("|")})(?![\\w])`, "g");

/** Wraps brand/technical terms in <keep> tags (text nodes only) so DeepL leaves them untouched. */
export function protectTerms(html: string): string {
  return html
    .split(/(<[^>]+>)/)
    .map((part) => (part.startsWith("<") ? part : part.replace(termRe, "<keep>$1</keep>")))
    .join("");
}
export const unprotectTerms = (html: string) => html.replace(/<\/?keep>/g, "");

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unescapeHtml = (s: string) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

/** Plain text → DeepL-safe HTML (newlines as <br>). */
export const plainToHtml = (s: string) => protectTerms(escapeHtml(s).replace(/\n/g, "<br>"));
export const htmlToPlain = (s: string) => unescapeHtml(unprotectTerms(s).replace(/<br\s*\/?>/gi, "\n"));

export function slugify(s: string): string {
  const slug = s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug.length <= 80 ? slug : slug.slice(0, 80).replace(/-[^-]*$/, "").replace(/-+$/, "");
}

/** Shortens at a word boundary to at most max characters. */
export function truncateWords(s: string, max: number): string {
  const t = s.trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max + 1);
  const i = cut.lastIndexOf(" ");
  return (i > max * 0.5 ? cut.slice(0, i) : t.slice(0, max)).replace(/[\s,;:–-]+$/, "");
}

export function deeplErrorMessage(status: number): string {
  if (status === 456) return "DeepL-Kontingent für diesen Monat aufgebraucht.";
  if (status === 429) return "Zu viele Anfragen an DeepL – bitte in einer Minute erneut versuchen.";
  if (status === 403) return "Der DeepL-Schlüssel ist ungültig.";
  return "Die DeepL-Übersetzung ist fehlgeschlagen.";
}
