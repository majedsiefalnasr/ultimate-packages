import { TestBed } from "@angular/core/testing";
import { beforeEach, describe, expect, it } from "vitest";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import { UEditor, U_EDITOR_LOADER } from "./index";

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

async function create(inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(UEditor);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  fixture.detectChanges();
  await flush();
  fixture.detectChanges();
  fixture.detectChanges();
  return fixture;
}

/** Phase 4 gap rows 13 to 16 for ticket #255 (Angular). */
describe("UEditor Phase 4 gap rows (#255)", () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: U_EDITOR_LOADER,
          useValue: async () => ({ Editor, StarterKit, TextStyleKit, TextAlign, Image }),
        },
      ],
    });
  });

  it("row 13: pt sections reach host, root, toolbar, and content", async () => {
    const fixture = await create({
      pt: {
        host: { "data-s": "host" },
        root: { "data-s": "root" },
        toolbar: { "data-s": "toolbar" },
        content: { "data-s": "content" },
      },
    });
    const el = fixture.nativeElement as HTMLElement;
    expect(el.getAttribute("data-s")).toBe("root");
    expect(el.querySelector('[role="toolbar"]')?.getAttribute("data-s")).toBe("toolbar");
    expect(el.querySelector(".u-editor-content")?.getAttribute("data-s")).toBe("content");
    fixture.destroy();
  });

  it("row 14: ptOptions merges a pt section with the component classes", async () => {
    const fixture = await create({
      pt: { root: { class: "from-pt" } },
      ptOptions: { mergeSections: true },
    });
    const el = fixture.nativeElement as HTMLElement;
    expect(el.classList.contains("from-pt")).toBe(true);
    expect(el.classList.contains("u-editor")).toBe(true);
    fixture.destroy();
  });

  it("row 15: unstyled drops the component class", async () => {
    const fixture = await create({ unstyled: true });
    const el = fixture.nativeElement as HTMLElement;
    expect(el.classList.contains("u-editor")).toBe(false);
    expect(el.querySelector('[role="toolbar"]')).not.toBeNull();
    fixture.destroy();
  });

  it("row 16: a per-instance dt is accepted", async () => {
    const fixture = await create({ dt: { editor: { x: "1" } } });
    expect(fixture.componentInstance.dt()).toEqual({ editor: { x: "1" } });
    expect((fixture.nativeElement as HTMLElement).classList.contains("u-editor")).toBe(true);
    fixture.destroy();
  });
});
