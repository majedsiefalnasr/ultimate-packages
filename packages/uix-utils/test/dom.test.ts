import { describe, it, expect } from "vitest";
import { hasClass, addClass, removeClass, getFocusTrapBoundary } from "../src/dom";

describe("getFocusTrapBoundary", () => {
  it.each(["first", "last"] as const)("resolves focus at the %s sentinel", (boundary) => {
    const container = document.createElement("div");
    const inside = document.createElement("button");
    const oppositeSentinel = document.createElement("span");
    const outside = document.createElement("button");
    container.append(inside, oppositeSentinel);

    expect(getFocusTrapBoundary(container, outside, oppositeSentinel, boundary)).toBe(boundary);
    expect(getFocusTrapBoundary(container, null, oppositeSentinel, boundary)).toBe(boundary);
    expect(getFocusTrapBoundary(container, oppositeSentinel, oppositeSentinel, boundary)).toBe(
      boundary
    );
    expect(getFocusTrapBoundary(container, inside, oppositeSentinel, boundary)).toBe(
      boundary === "first" ? "last" : "first"
    );
  });
});

describe("dom classList helpers", () => {
  it("addClass adds a class that hasClass then detects", () => {
    const el = document.createElement("div");

    expect(hasClass(el, "active")).toBe(false);

    addClass(el, "active");

    expect(hasClass(el, "active")).toBe(true);
  });

  it("removeClass removes a class that hasClass then no longer detects", () => {
    const el = document.createElement("div");

    addClass(el, "active");
    expect(hasClass(el, "active")).toBe(true);

    removeClass(el, "active");

    expect(hasClass(el, "active")).toBe(false);
  });

  it("addClass supports multiple space-separated classes and array input", () => {
    const el = document.createElement("div");

    addClass(el, "a b");
    addClass(el, ["c", "d"]);

    expect(hasClass(el, "a")).toBe(true);
    expect(hasClass(el, "b")).toBe(true);
    expect(hasClass(el, "c")).toBe(true);
    expect(hasClass(el, "d")).toBe(true);
  });
});
