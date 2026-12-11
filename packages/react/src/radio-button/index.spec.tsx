import * as React from "react";
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { URadioButton, type URadioButtonHandle, type URadioButtonChangeEvent } from "./index";

// These tests import from the package entry point on purpose: they fail to
// compile if a public type is dropped from `index.ts`.
describe("radio-button entry point", () => {
  it("exports the ref handle type and the component fills it", () => {
    const ref = React.createRef<URadioButtonHandle>();
    render(<URadioButton ref={ref} checked={false} onChange={() => {}} />);
    const handle: URadioButtonHandle | null = ref.current;
    expect(handle).not.toBeNull();
    expect(handle?.getInput()).toBeInstanceOf(HTMLInputElement);
    expect(handle?.getElement()).toBeInstanceOf(HTMLElement);
    handle?.focus();
    expect(document.activeElement).toBe(handle?.getInput());
  });

  it("exports the change event type that onChange receives", () => {
    let received: URadioButtonChangeEvent | undefined;
    const { container } = render(
      <URadioButton
        checked={false}
        value="a"
        onChange={(e: URadioButtonChangeEvent) => {
          received = e;
        }}
      />
    );
    (container.querySelector("input") as HTMLInputElement).click();
    expect(received?.checked).toBe(true);
    expect(received?.value).toBe("a");
  });
});
