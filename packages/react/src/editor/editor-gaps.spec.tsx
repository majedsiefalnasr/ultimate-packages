import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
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

async function renderEditor(props: React.ComponentProps<typeof UEditor> = {}) {
  const utils = render(<UEditor {...props} />);
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
  return utils;
}

/** Phase 4 gap rows 13 to 15 for ticket #255 (React; row 16 `dt` is N/A per PrimeReact 10.9.9). */
describe("UEditor Phase 4 gap rows (#255)", () => {
  it("row 13: pt sections reach root, toolbar, and content", async () => {
    const { container, unmount } = await renderEditor({
      pt: {
        root: { "data-s": "root" },
        toolbar: { "data-s": "toolbar" },
        content: { "data-s": "content" },
      },
    });
    expect(container.firstElementChild?.getAttribute("data-s")).toBe("root");
    expect(container.querySelector('[role="toolbar"]')?.getAttribute("data-s")).toBe("toolbar");
    expect(container.querySelector(".u-editor-content")?.getAttribute("data-s")).toBe("content");
    unmount();
  });

  it("row 14: ptOptions merges a pt section with the component classes", async () => {
    const { container, unmount } = await renderEditor({
      pt: { root: { className: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("from-pt")).toBe(true);
    expect(root.classList.contains("u-editor")).toBe(true);
    unmount();
  });

  it("row 15: unstyled drops the component class and keeps the caller's", async () => {
    const { container, unmount } = await renderEditor({ unstyled: true, className: "mine" });
    const root = container.firstElementChild as HTMLElement;
    expect(root.classList.contains("u-editor")).toBe(false);
    expect(root.classList.contains("mine")).toBe(true);
    unmount();
  });
});
