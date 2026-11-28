import { deeplErrorMessage, htmlToPlain, plainToHtml, protectTerms, unprotectTerms } from "./deepl";

export class DeepLError extends Error {}

export const hasDeepL = () => Boolean(process.env["DEEPL_API_KEY"]);

/** Translates German texts. kind "html" keeps markup; "plain" keeps line breaks. Output order matches input. */
export async function deeplTranslate(texts: { text: string; kind: "html" | "plain" }[], to: "en" | "es"): Promise<string[]> {
  const key = process.env["DEEPL_API_KEY"];
  if (!key) throw new DeepLError("DeepL ist nicht konfiguriert.");
  const url = key.endsWith(":fx") ? "https://api-free.deepl.com/v2/translate" : "https://api.deepl.com/v2/translate";
  const out: string[] = [];
  for (let i = 0; i < texts.length; i += 50) {
    const chunk = texts.slice(i, i + 50);
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `DeepL-Auth-Key ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        text: chunk.map((t) => (t.kind === "html" ? protectTerms(t.text) : plainToHtml(t.text))),
        source_lang: "DE",
        target_lang: to === "en" ? "EN-US" : "ES",
        ...(to === "es" ? { formality: "prefer_more" } : {}),
        tag_handling: "html",
        ignore_tags: ["keep"],
        preserve_formatting: true,
      }),
    });
    if (!res.ok) {
      console.error("[deepl] error", res.status);
      throw new DeepLError(deeplErrorMessage(res.status));
    }
    const json = (await res.json()) as { translations?: { text: string }[] };
    const tr = json.translations ?? [];
    if (tr.length !== chunk.length) throw new DeepLError("Die DeepL-Übersetzung war unvollständig.");
    chunk.forEach((t, j) => out.push(t.kind === "html" ? unprotectTerms(tr[j]!.text) : htmlToPlain(tr[j]!.text)));
  }
  return out;
}
