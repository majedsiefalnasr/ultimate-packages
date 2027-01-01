import { createRef } from "react";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { FocusTrap, type FocusTrapHandle } from "./focus-trap";

describe("FocusTrap", () => {
  it("renders two hidden, focusable sentinel spans bracketing children", () => {
    render(
      <FocusTrap>
        <button>Inside</button>
      </FocusTrap>
    );
    const sentinels = screen.getAllByRole("presentation", { hidden: true });
    expect(sentinels).toHaveLength(2);
    sentinels.forEach((s) => expect(s.tabIndex).toBe(0));
  });

  it("focusing the last sentinel redirects focus to the first focusable descendant", () => {
    render(
      <FocusTrap>
        <button>First</button>
        <button>Second</button>
      </FocusTrap>
    );
    const sentinels = screen.getAllByRole("presentation", { hidden: true });
    screen.getByText("Second").focus();
    sentinels[1].focus();
    expect(document.activeElement?.textContent).toBe("First");
  });

  it("does not auto-focus when disabled is true", () => {
    render(
      <FocusTrap disabled>
        <button>Inside</button>
      </FocusTrap>
    );
    expect(document.activeElement).not.toBe(screen.getByText("Inside"));
    expect(document.activeElement).toBe(document.body);
  });

  it("redirects focus entering from outside into the first focusable descendant", () => {
    render(
      <>
        <button>Outside</button>
        <FocusTrap>
          <button>First inside</button>
        </FocusTrap>
      </>
    );
    const outside = screen.getByText("Outside");
    const firstSentinel = screen.getAllByRole("presentation", { hidden: true })[0];
    outside.focus();
    firstSentinel.focus();
    expect(document.activeElement).toBe(screen.getByText("First inside"));
  });

  it("uses both boundary selectors and the configured sentinel tabIndex", () => {
    render(
      <FocusTrap
        firstFocusableSelector="[data-first]"
        lastFocusableSelector="[data-last]"
        tabIndex={-1}
      >
        <button data-first>First match</button>
        <button>Middle</button>
        <button data-last>Last match</button>
      </FocusTrap>
    );
    const sentinels = screen.getAllByRole("presentation", { hidden: true });
    expect(sentinels.map((sentinel) => (sentinel as HTMLElement).tabIndex)).toEqual([-1, -1]);

    screen.getByText("Middle").focus();
    sentinels[0].focus();
    expect(document.activeElement).toBe(screen.getByText("Last match"));

    screen.getByText("Middle").focus();
    sentinels[1].focus();
    expect(document.activeElement).toBe(screen.getByText("First match"));
  });

  it("exposes its sentinel and container through the imperative ref", () => {
    const ref = createRef<FocusTrapHandle>();
    const { container } = render(
      <FocusTrap ref={ref}>
        <button>Inside</button>
      </FocusTrap>
    );
    expect(ref.current?.getInk()).toBe(container.firstElementChild);
    expect(ref.current?.getTarget()).toBe(container);
    expect(ref.current?.props.children).toBeDefined();
  });
});
