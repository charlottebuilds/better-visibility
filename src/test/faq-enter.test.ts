// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { FaqBlock, FaqKeys } from "@/components/cms/RichEditor";

const make = () =>
  new Editor({
    extensions: [StarterKit, FaqBlock, FaqKeys],
    content: '<div data-type="faq"><h2>FAQ</h2><h3>Frage?</h3><p>Antwort</p></div><p>Danach</p>',
  });
const enter = (e: Editor) =>
  e.view.someProp("handleKeyDown", (f) => f(e.view, new KeyboardEvent("keydown", { key: "Enter" })));
const posAtEndOf = (e: Editor, text: string) => {
  let pos = 0;
  e.state.doc.descendants((n, p) => { if (n.isTextblock && n.textContent === text) pos = p + 1 + n.content.size; });
  return pos;
};

describe("FAQ block Enter", () => {
  it("Enter at the end of the last answer adds a new question", () => {
    const e = make();
    e.commands.setTextSelection(posAtEndOf(e, "Antwort"));
    enter(e);
    expect(e.getHTML()).toContain("<p>Antwort</p><h3>Deine Frage?</h3><p></p></div>");
    expect(e.state.selection.$from.parent.textContent).toBe("Deine Frage?");
  });
  it("Enter in a question jumps to its answer", () => {
    const e = make();
    e.commands.setTextSelection(posAtEndOf(e, "Frage?"));
    enter(e);
    expect(e.state.selection.$from.parent.textContent).toBe("Antwort");
  });
  it("Enter in an empty new question leaves the block", () => {
    const e = make();
    e.commands.setTextSelection(posAtEndOf(e, "Antwort"));
    enter(e);
    e.commands.deleteSelection();
    enter(e);
    expect(e.getHTML()).toBe('<div data-type="faq"><h2>FAQ</h2><h3>Frage?</h3><p>Antwort</p></div><p></p><p>Danach</p>');
    expect(e.state.selection.$from.depth).toBe(1);
  });
});
