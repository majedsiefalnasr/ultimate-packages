import * as React from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { UScrollPanel, type UScrollPanelHandle } from "./scroll-panel";

/** jsdom has no layout: give the root a `max-height` and the content a fixed height. */
function stubLayout(contentHeight: number) {
  const computed = window.getComputedStyle.bind(window);
  vi.spyOn(window, "getComputedStyle").mockImplementation((element) => {
    const styles = computed(element);
    if (element.classList.contains("u-scroll-panel")) {
      return {
        maxHeight: "100px",
        paddingTop: "0px",
        paddingBottom: "0px",
        borderTopWidth: "0px",
        borderBottomWidth: "0px",
      } as CSSStyleDeclaration;
    }
    if (element.classList.contains("u-scroll-panel-bar-x")) {
      return { height: "5px" } as CSSStyleDeclaration;
    }
    return styles;
  });
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(function (
    this: HTMLElement
  ) {
    if (this.classList.contains("u-scroll-panel-content")) return contentHeight;
    return this.classList.contains("u-scroll-panel") ? 5 : 0;
  });
}

describe("UScrollPanel Phase 4 gap rows", () => {
  afterEach(() => vi.restoreAllMocks());

  it.each([
    [40, "40px"],
    [400, "100px"],
  ])("sizes a max-height root from a %ipx content (row 7)", (contentHeight, expected) => {
    stubLayout(contentHeight);
    const { container } = render(<UScrollPanel />);

    expect((container.firstElementChild as HTMLElement).style.height).toBe(expected);
  });

  it("sizes the root before the first bar geometry measurement (row 7)", () => {
    stubLayout(400);
    let measuredRootHeight = "";
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      measuredRootHeight = document.querySelector<HTMLElement>(".u-scroll-panel")!.style.height;
      callback(0);
      return 1;
    });

    render(<UScrollPanel />);

    expect(measuredRootHeight).toBe("100px");
  });

  it("preserves pass-through bar styles when updating thumb geometry (row 11)", () => {
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      callback(0);
      return 1;
    });
    const { container } = render(
      <UScrollPanel pt={{ bary: { style: { backgroundColor: "red" } } }} />
    );

    expect(
      (container.querySelector(".u-scroll-panel-bar-y") as HTMLElement).style.backgroundColor
    ).toBe("red");
  });

  it("exposes the PrimeReact element getters on the handle (row 8)", () => {
    const ref = React.createRef<UScrollPanelHandle>();
    const { container } = render(<UScrollPanel ref={ref} />);
    const part = (selector: string) => container.querySelector(selector);

    expect(ref.current?.getElement()).toBe(container.firstElementChild);
    expect(ref.current?.getContent()).toBe(part(".u-scroll-panel-content"));
    expect(ref.current?.getXBar()).toBe(part(".u-scroll-panel-bar-x"));
    expect(ref.current?.getYBar()).toBe(part(".u-scroll-panel-bar-y"));
  });

  it("merges pt.root.style into the style attribute (rows 9, 11)", () => {
    const { container } = render(
      <UScrollPanel style={{ maxHeight: 150 }} pt={{ root: { style: { color: "red" } } }} />
    );
    const root = container.firstElementChild as HTMLElement;

    expect(root.style.maxHeight).toBe("150px");
    expect(root.style.color).toBe("red");
  });

  it("does not crash when a ptOptions merger omits the root section (row 11a)", () => {
    expect(() =>
      render(
        <UScrollPanel
          pt={{ content: { title: "content" } }}
          ptOptions={{
            mergeProps: (_global, self, datasets) =>
              datasets?.["data-pc-section"] === "root" ? undefined : { ...self, ...datasets },
          }}
        />
      )
    ).not.toThrow();
  });

  it("puts id, style, className and other attributes on the root (row 9)", () => {
    const onClick = vi.fn();
    const { container } = render(
      <UScrollPanel
        id="panel"
        style={{ width: "10px" }}
        className="extra"
        aria-label="Log"
        data-testid="root"
        onClick={onClick}
      />
    );
    const root = container.firstElementChild as HTMLElement;
    root.click();

    expect(root.id).toBe("panel");
    expect(root.style.width).toBe("10px");
    expect(root.className).toContain("u-scroll-panel");
    expect(root.className).toContain("extra");
    expect(root.getAttribute("aria-label")).toBe("Log");
    expect(root.getAttribute("data-testid")).toBe("root");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies pt to the root and every PrimeReact-named part (row 11)", () => {
    const { container } = render(
      <UScrollPanel
        pt={{
          root: { "data-pt": "root" },
          wrapper: { "data-pt": "wrapper" },
          content: { "data-pt": "content" },
          barx: { "data-pt": "barx" },
          bary: { "data-pt": "bary" },
        }}
      />
    );
    const part = (selector: string) => container.querySelector(selector)?.getAttribute("data-pt");

    expect(part(".u-scroll-panel")).toBe("root");
    expect(part(".u-scroll-panel-content-container")).toBe("wrapper");
    expect(part(".u-scroll-panel-content")).toBe("content");
    expect(part(".u-scroll-panel-bar-x")).toBe("barx");
    expect(part(".u-scroll-panel-bar-y")).toBe("bary");
  });

  it("keeps the built-in handlers when pt adds its own (row 11)", () => {
    const onMouseEnter = vi.fn();
    const { container } = render(<UScrollPanel pt={{ content: { onMouseEnter } }} />);
    const content = container.querySelector(".u-scroll-panel-content") as HTMLElement;
    content.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));

    expect(onMouseEnter).toHaveBeenCalledOnce();
  });

  it("honours ptOptions when merging the instance pt (row 11a)", () => {
    const { container } = render(
      <UScrollPanel
        pt={{ content: { "data-pt": "content" } }}
        ptOptions={{
          mergeProps: (...sections: unknown[]) => ({
            ...Object.assign({}, ...sections),
            "data-merged": "yes",
          }),
        }}
      />
    );
    const content = container.querySelector(".u-scroll-panel-content") as HTMLElement;

    expect(content.getAttribute("data-pt")).toBe("content");
    expect(content.getAttribute("data-merged")).toBe("yes");
  });

  it("drops the component classes when unstyled (row 12)", () => {
    const { container } = render(<UScrollPanel unstyled />);

    expect(container.querySelector("[class*='u-scroll-panel']")).toBeNull();
    expect(container.querySelectorAll("[role='scrollbar']")).toHaveLength(2);
  });
});
