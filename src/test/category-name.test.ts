import { describe, expect, it } from "vitest";
import { categoryName } from "@/lib/cms/types";
const c = { name: "Suchmaschinenoptimierung", name_en: "Search engine optimization", name_es: "" };
describe("categoryName", () => {
  it("uses the translation of the page language", () => expect(categoryName(c, "en")).toBe("Search engine optimization"));
  it("falls back to German when the translation is empty", () => expect(categoryName(c, "es")).toBe("Suchmaschinenoptimierung"));
  it("uses German on German pages", () => expect(categoryName(c, "de")).toBe("Suchmaschinenoptimierung"));
});
