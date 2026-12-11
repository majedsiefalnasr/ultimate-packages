import { TestBed } from "@angular/core/testing";
import { describe, expect, it } from "vitest";
import { URadioButton, type URadioButtonClickEvent } from "./index";

// This test imports from the package entry point on purpose: it fails to
// compile if the public type is dropped from `index.ts`.
describe("radio-button entry point", () => {
  it("exports the click event type that onClick emits", () => {
    const fixture = TestBed.createComponent(URadioButton);
    fixture.componentRef.setInput("value", "a");
    fixture.detectChanges();

    let received: URadioButtonClickEvent | undefined;
    fixture.componentInstance.onClick.subscribe((event: URadioButtonClickEvent) => {
      received = event;
    });
    (fixture.nativeElement.querySelector("input") as HTMLInputElement).click();

    expect(received?.value).toBe("a");
    expect(received?.originalEvent).toBeInstanceOf(Event);
  });
});
