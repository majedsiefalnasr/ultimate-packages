import * as React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { renderIcon } from "./render-icon";

describe("renderIcon", () => {
  const slot = { className: "u-slot", "data-pc-section": "icon" };

  it("renders a class string on a span with the slot props", () => {
    const { container } = render(<>{renderIcon("pi pi-check", slot)}</>);
    const span = container.querySelector("span");
    expect(span?.className).toBe("u-slot pi pi-check");
    expect(span?.getAttribute("data-pc-section")).toBe("icon");
  });

  it("clones an element, joining the slot class with its own", () => {
    const { container } = render(<>{renderIcon(<b className="own" />, slot)}</>);
    const element = container.querySelector("b");
    expect(element?.className).toBe("u-slot own");
    expect(element?.getAttribute("data-pc-section")).toBe("icon");
  });

  it("calls a function with the slot props", () => {
    const { container } = render(
      <>
        {renderIcon(
          (props) => (
            <i {...props} />
          ),
          slot
        )}
      </>
    );
    expect(container.querySelector("i")?.className).toBe("u-slot");
  });
});
