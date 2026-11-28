import { afterEach, describe, expect, it, vi } from "vitest";
import { deeplErrorMessage, htmlToPlain, plainToHtml, protectTerms, slugify, truncateWords, unprotectTerms } from "@/lib/deepl";
import { deeplTranslate } from "@/lib/deepl.server";

describe("deepl helpers", () => {
  it("builds a url slug from the translated title", () => {
    expect(slugify("Semantic SEO: Structuring Content & Topics")).toBe("semantic-seo-structuring-content-topics");
    expect(slugify("Qué es el SEO semántico")).toBe("que-es-el-seo-semantico");
    expect(slugify("a ".repeat(60)).length).toBeLessThanOrEqual(80);
  });
  it("truncates meta fields at word boundaries", () => {
    const t = truncateWords("word ".repeat(40), 60);
    expect(t.length).toBeLessThanOrEqual(60);
    expect(t.endsWith("word")).toBe(true);
  });
  it("protects terms only in text, never in attributes", () => {
    const html = '<a href="https://google.com/seo">SEO bei Google</a>';
    const p = protectTerms(html);
    expect(p).toBe('<a href="https://google.com/seo"><keep>SEO</keep> bei <keep>Google</keep></a>');
    expect(unprotectTerms(p)).toBe(html);
  });
  it("round-trips plain text with line breaks and special chars", () => {
    expect(htmlToPlain(plainToHtml("A & B\n<C> GEO"))).toBe("A & B\n<C> GEO");
  });
  it("maps quota error 456 to a clear message", () => {
    expect(deeplErrorMessage(456)).toBe("DeepL-Kontingent für diesen Monat aufgebraucht.");
  });
});

describe("deeplTranslate", () => {
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
  it("returns translations in input order and unwraps protected terms", async () => {
    vi.stubEnv("DEEPL_API_KEY", "test:fx");
    const fetchMock = vi.fn(async (_u: string, init: RequestInit) => {
      const body = JSON.parse(init.body as string) as { text: string[] };
      return new Response(JSON.stringify({ translations: body.text.map((t) => ({ text: `EN:${t}` })) }));
    });
    vi.stubGlobal("fetch", fetchMock);
    const out = await deeplTranslate([{ text: "Hallo\nSEO", kind: "plain" }, { text: "<p>GEO</p>", kind: "html" }], "en");
    expect(out).toEqual(["EN:Hallo\nSEO", "EN:<p>GEO</p>"]);
    expect(fetchMock.mock.calls[0]![0]).toBe("https://api-free.deepl.com/v2/translate");
  });
  it("throws the quota message on 456", async () => {
    vi.stubEnv("DEEPL_API_KEY", "test:fx");
    vi.stubGlobal("fetch", vi.fn(async () => new Response("", { status: 456 })));
    await expect(deeplTranslate([{ text: "x", kind: "plain" }], "es")).rejects.toThrow("DeepL-Kontingent");
  });
});
