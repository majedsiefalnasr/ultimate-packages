import * as React from "react";
import { render, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { UDeferredContent, type UDeferredContentRef } from "./deferred-content";

const VIEWPORT_HEIGHT = 800;

/** Places the element's top edge at `top`. */
function placeAt(element: Element, top: number): void {
  element.getBoundingClientRect = () => ({ top }) as DOMRect;
}

/** Renders with the root measured at `top` before the mount effect runs. */
function renderAt(top: number, ui: React.ReactElement) {
  const proto = HTMLDivElement.prototype;
  const original = proto.getBoundingClientRect;
  proto.getBoundingClientRect = () => ({ top }) as DOMRect;
  try {
    return render(ui);
  } finally {
    proto.getBoundingClientRect = original;
  }
}

describe("UDeferredContent", () => {
  beforeEach(() => {
    Object.defineProperty(document.documentElement, "clientHeight", {
      configurable: true,
      value: VIEWPORT_HEIGHT,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders no children while the root is below the viewport", () => {
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 1,
      <UDeferredContent>
        <span>Loaded</span>
      </UDeferredContent>
    );
    expect(container.querySelector("span")).toBeNull();
  });

  it("loads on mount when the root is inside the viewport", () => {
    const onLoad = vi.fn();
    const { container } = renderAt(
      100,
      <UDeferredContent onLoad={onLoad}>
        <span>Loaded</span>
      </UDeferredContent>
    );
    expect(container.querySelector("span")?.textContent).toBe("Loaded");
    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(onLoad).toHaveBeenCalledWith();
  });

  it("loads on mount when the root is already above the viewport", () => {
    const { container } = renderAt(
      -5000,
      <UDeferredContent>
        <span>Loaded</span>
      </UDeferredContent>
    );
    expect(container.querySelector("span")?.textContent).toBe("Loaded");
  });

  it("loads on a window scroll once the root enters the viewport", () => {
    const onLoad = vi.fn();
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 500,
      <UDeferredContent onLoad={onLoad}>
        <span>Loaded</span>
      </UDeferredContent>
    );
    const root = container.firstElementChild as HTMLElement;
    placeAt(root, VIEWPORT_HEIGHT + 500);

    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(container.querySelector("span")).toBeNull();
    expect(onLoad).not.toHaveBeenCalled();

    placeAt(root, VIEWPORT_HEIGHT);
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(container.querySelector("span")?.textContent).toBe("Loaded");
    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(onLoad).toHaveBeenCalledWith();
  });

  it("does not load from a scroll inside a nested scroller", () => {
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 500,
      <UDeferredContent>
        <span>Loaded</span>
      </UDeferredContent>
    );
    const root = container.firstElementChild as HTMLElement;
    placeAt(root, 0);
    act(() => {
      // Scroll events from elements do not bubble; only the window listener counts.
      root.dispatchEvent(new Event("scroll", { bubbles: false }));
    });
    expect(container.querySelector("span")).toBeNull();
  });

  it("loads once and stops listening after the load", () => {
    const onLoad = vi.fn();
    const remove = vi.spyOn(window, "removeEventListener");
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 500,
      <UDeferredContent onLoad={onLoad}>
        <span>Loaded</span>
      </UDeferredContent>
    );
    const root = container.firstElementChild as HTMLElement;
    placeAt(root, 0);
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(remove.mock.calls.some(([type]) => type === "scroll")).toBe(true);
  });

  it("removes the scroll listener on unmount", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderAt(
      VIEWPORT_HEIGHT + 500,
      <UDeferredContent>
        <span>Loaded</span>
      </UDeferredContent>
    );
    const added = add.mock.calls.find(([type]) => type === "scroll");
    expect(added).toBeDefined();
    unmount();
    expect(remove).toHaveBeenCalledWith("scroll", added?.[1]);
  });

  it("calls onLoad once under StrictMode", () => {
    const onLoad = vi.fn();
    const proto = HTMLDivElement.prototype;
    const original = proto.getBoundingClientRect;
    proto.getBoundingClientRect = () => ({ top: 10 }) as DOMRect;
    try {
      const { container } = render(
        <React.StrictMode>
          <UDeferredContent onLoad={onLoad}>
            <span>Loaded</span>
          </UDeferredContent>
        </React.StrictMode>
      );
      expect(container.querySelector("span")).not.toBeNull();
    } finally {
      proto.getBoundingClientRect = original;
    }
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it("passes the loaded state to pt functions", () => {
    const pt = vi.fn((options?: { state?: { loaded?: boolean } }) => {
      void options;
      return {};
    });
    renderAt(10, <UDeferredContent pt={{ root: pt }} />);
    expect(pt.mock.calls.some(([options]) => options?.state?.loaded === true)).toBe(true);
  });

  it("accepts unstyled without leaking it to the DOM", () => {
    const { container } = renderAt(VIEWPORT_HEIGHT + 1, <UDeferredContent unstyled />);
    expect(container.firstElementChild?.hasAttribute("unstyled")).toBe(false);
  });

  it("does not use IntersectionObserver", () => {
    const observer = vi.fn();
    (globalThis as unknown as { IntersectionObserver: unknown }).IntersectionObserver = observer;
    renderAt(
      100,
      <UDeferredContent>
        <span>Loaded</span>
      </UDeferredContent>
    );
    expect(observer).not.toHaveBeenCalled();
    delete (globalThis as unknown as { IntersectionObserver?: unknown }).IntersectionObserver;
  });

  it("forwards native attributes and listeners to the root", () => {
    const onClick = vi.fn();
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 1,
      <UDeferredContent id="dc" data-testid="dc" aria-label="Deferred" onClick={onClick} />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.id).toBe("dc");
    expect(root.getAttribute("data-testid")).toBe("dc");
    expect(root.getAttribute("aria-label")).toBe("Deferred");
    root.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("merges className with forwarded attributes", () => {
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 1,
      <UDeferredContent className="mine" id="dc" />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toBe("mine");
    expect(root.id).toBe("dc");
  });

  it("exposes the mounted root and the resolved props through the ref", () => {
    const ref = React.createRef<UDeferredContentRef>();
    const { container } = renderAt(VIEWPORT_HEIGHT + 1, <UDeferredContent ref={ref} id="dc" />);
    expect(ref.current?.getElement()).toBe(container.firstElementChild);
    expect(ref.current?.props.id).toBe("dc");
  });

  it("applies pt to the root and tags it with the data attributes", () => {
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 1,
      <UDeferredContent
        className="mine"
        pt={{ root: { className: "from-pt", "data-pt": "yes" } }}
      />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-pt")).toBe("yes");
    expect(root.className).toContain("from-pt");
    expect(root.className).toContain("mine");
    expect(root.getAttribute("data-pc-name")).toBe("deferredcontent");
    expect(root.getAttribute("data-pc-section")).toBe("root");
  });

  it("honors ptOptions.mergeSections false for the instance pt", () => {
    const { container } = renderAt(
      VIEWPORT_HEIGHT + 1,
      <UDeferredContent pt={{ root: { className: "mine" } }} ptOptions={{ mergeSections: false }} />
    );
    expect(container.firstElementChild?.classList.contains("mine")).toBe(true);
  });
});
