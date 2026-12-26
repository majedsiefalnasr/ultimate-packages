import { describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";

vi.mock("./load-editor", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./load-editor")>();
  return {
    ...actual,
    loadEditor: async () => ({ Editor, StarterKit, TextStyleKit, TextAlign, Image }),
  };
});

import { UEditor } from "./index";

async function mountEditor(props: Record<string, unknown> = {}) {
  const wrapper = mount(UEditor, { props });
  await flushPromises();
  return wrapper;
}

/** Phase 4 gap rows 13 to 16 for ticket #255 (Vue). Row numbers follow the frozen editor report. */
describe("UEditor Phase 4 gap rows (#255)", () => {
  it("row 13: pt sections reach root, toolbar, and content", async () => {
    const wrapper = await mountEditor({
      pt: {
        root: { "data-s": "root" },
        toolbar: { "data-s": "toolbar" },
        content: { "data-s": "content" },
      },
    });
    expect(wrapper.attributes("data-s")).toBe("root");
    expect(wrapper.find('[role="toolbar"]').attributes("data-s")).toBe("toolbar");
    expect(wrapper.find(".u-editor-content").attributes("data-s")).toBe("content");
    wrapper.unmount();
  });

  it("row 14: ptOptions merges a pt section with the component classes", async () => {
    const wrapper = await mountEditor({
      pt: { root: { class: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    expect(wrapper.classes()).toContain("from-pt");
    expect(wrapper.classes()).toContain("u-editor");
    wrapper.unmount();
  });

  it("row 15: unstyled drops the component class", async () => {
    const wrapper = await mountEditor({ unstyled: true });
    expect(wrapper.classes()).not.toContain("u-editor");
    expect(wrapper.find(".ProseMirror").exists()).toBe(true);
    wrapper.unmount();
  });

  it("row 16: a per-instance dt is accepted", async () => {
    const wrapper = await mountEditor({ dt: { editor: { x: "1" } } });
    const css = [...document.querySelectorAll("style")].map((style) => style.textContent).join("");
    expect(css).toMatch(/-editor-x:\s*1/);
    wrapper.unmount();
  });
});
