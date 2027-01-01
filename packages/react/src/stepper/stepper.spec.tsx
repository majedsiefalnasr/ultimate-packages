import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { UStepper } from "./stepper";
import { UStepperPanel } from "./stepper-panel";

describe("UStepper / UStepperPanel", () => {
  function renderStepper(linear = false) {
    return render(
      <UStepper linear={linear}>
        <UStepperPanel header="One">
          {({ nextCallback }: { nextCallback: (e: React.SyntheticEvent) => void }) => (
            <>
              Panel One
              <button type="button" onClick={nextCallback}>
                Next
              </button>
            </>
          )}
        </UStepperPanel>
        <UStepperPanel header="Two">Panel Two</UStepperPanel>
        <UStepperPanel header="Three">Panel Three</UStepperPanel>
      </UStepper>
    );
  }

  it("renders all headers and panels, only the active panel visible", () => {
    const { container } = renderStepper();
    expect(container.querySelectorAll('[role="tabpanel"]').length).toBe(3);
    const panels = container.querySelectorAll('[role="tabpanel"]');
    expect((panels[0] as HTMLElement).hidden).toBe(false);
    expect((panels[1] as HTMLElement).hidden).toBe(true);
  });

  it("marks the active header with aria-current and data-u-active", () => {
    const { container } = renderStepper();
    const headers = container.querySelectorAll("li");
    expect(headers[0].getAttribute("aria-current")).toBe("step");
    expect(headers[0].getAttribute("data-u-active")).toBe("true");
    expect(headers[1].getAttribute("aria-current")).toBeNull();
  });

  it("clicking a header activates it and its matching panel (non-linear)", () => {
    const { container } = renderStepper(false);
    const headerButtons = container.querySelectorAll(".u-stepper-header-action");
    fireEvent.click(headerButtons[2]);
    const panels = container.querySelectorAll('[role="tabpanel"]');
    expect((panels[2] as HTMLElement).hidden).toBe(false);
  });

  it("in linear mode, non-active step headers are disabled — clicking ahead does not activate", () => {
    const { container } = renderStepper(true);
    const headerButtons = container.querySelectorAll(
      ".u-stepper-header-action"
    ) as NodeListOf<HTMLButtonElement>;
    expect(headerButtons[2].disabled).toBe(true);
    fireEvent.click(headerButtons[2]);
    const panels = container.querySelectorAll('[role="tabpanel"]');
    expect((panels[0] as HTMLElement).hidden).toBe(false);
    expect((panels[2] as HTMLElement).hidden).toBe(true);
  });

  it("in linear mode, clicking the active header does not fire onChangeStep", () => {
    const onChangeStep = vi.fn();
    render(
      <UStepper linear onChangeStep={onChangeStep}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
        <UStepperPanel header="Two">Panel Two</UStepperPanel>
      </UStepper>
    );
    const headerButtons = document.querySelectorAll(".u-stepper-header-action");
    fireEvent.click(headerButtons[0]);
    expect(onChangeStep).not.toHaveBeenCalled();
  });

  it("in non-linear mode, clicking the active header does not fire onChangeStep", () => {
    const onChangeStep = vi.fn();
    render(
      <UStepper onChangeStep={onChangeStep}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
        <UStepperPanel header="Two">Panel Two</UStepperPanel>
      </UStepper>
    );
    const headerButtons = document.querySelectorAll(".u-stepper-header-action");
    fireEvent.click(headerButtons[0]);
    expect(onChangeStep).not.toHaveBeenCalled();
  });

  it("a panel's own Next button (nextCallback) progresses the active step — validation-gating via the render-prop children", () => {
    const { container } = renderStepper(true);
    const nextButton = container.querySelector(
      "button:not(.u-stepper-header-action)"
    ) as HTMLButtonElement;
    fireEvent.click(nextButton);
    const panels = container.querySelectorAll('[role="tabpanel"]');
    expect((panels[0] as HTMLElement).hidden).toBe(true);
    expect((panels[1] as HTMLElement).hidden).toBe(false);
  });

  it("in linear mode, once advanced, the newly-active step's header becomes enabled and the previous one disabled", () => {
    const { container } = renderStepper(true);
    const nextButton = container.querySelector(
      "button:not(.u-stepper-header-action)"
    ) as HTMLButtonElement;
    fireEvent.click(nextButton);
    const headerButtons = container.querySelectorAll(
      ".u-stepper-header-action"
    ) as NodeListOf<HTMLButtonElement>;
    expect(headerButtons[1].disabled).toBe(false);
    expect(headerButtons[0].disabled).toBe(true);
  });
});

describe("UStepper — Phase 4 gap rows (#271)", () => {
  const panels = [
    <UStepperPanel key="1" header="One">
      Panel One
    </UStepperPanel>,
    <UStepperPanel key="2" header="Two" pt={{ title: { "data-own": "2" } }}>
      Panel Two
    </UStepperPanel>,
  ];
  const all = (root: HTMLElement, selector: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(selector));

  it.each(["horizontal", "vertical"] as const)(
    "links each header tab and its panel",
    (orientation) => {
      const { container } = render(<UStepper orientation={orientation}>{panels}</UStepper>);
      const tabs = all(container, '[role="tab"]');
      const tabpanels = all(container, '[role="tabpanel"]');
      expect(tabs).toHaveLength(2);
      tabs.forEach((tab, i) => {
        expect(tab.getAttribute("aria-controls")).toBe(tabpanels[i]!.id);
        expect(tabpanels[i]!.getAttribute("aria-labelledby")).toBe(tab.id);
      });
    }
  );

  it("vertical orientation stacks each header with its content", () => {
    const { container } = render(<UStepper orientation="vertical">{panels}</UStepper>);
    expect(container.querySelector("ul")).toBeNull();
    const items = all(container, ".u-step-item");
    expect(items).toHaveLength(2);
    expect(items[0]!.querySelector('[role="tab"]')).not.toBeNull();
    expect(items[0]!.querySelector('[role="tabpanel"]')).not.toBeNull();
    expect(items[0]!.querySelector(".u-stepper-separator")).not.toBeNull();
    expect(items[1]!.querySelector(".u-stepper-separator")).toBeNull();
  });

  it("a collapsing vertical panel ends up hidden", async () => {
    const { container } = render(<UStepper orientation="vertical">{panels}</UStepper>);
    const tabpanels = all(container, '[role="tabpanel"]');
    fireEvent.click(all(container, '[role="tab"]')[1]!);
    expect(tabpanels[1]!.hidden).toBe(false);
    await waitFor(() => expect(tabpanels[0]!.hidden).toBe(true));
  });

  it("a disabled panel's headerTemplate clickCallback does not activate the step", () => {
    const changes: unknown[] = [];
    const { container } = render(
      <UStepper onChangeStep={(e) => changes.push(e)}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
        <UStepperPanel
          disabled
          headerTemplate={({ id, ariaControls, clickCallback }) => (
            <div id={id} role="tab" aria-controls={ariaControls} onClick={clickCallback}>
              custom
            </div>
          )}
        >
          Panel Two
        </UStepperPanel>
      </UStepper>
    );
    const custom = container.querySelector('[role="tab"][id$="_1_header_action"]') as HTMLElement;
    fireEvent.click(custom);
    expect(changes).toHaveLength(0);
    const panels = container.querySelectorAll('[role="tabpanel"]');
    expect((panels[0] as HTMLElement).hidden).toBe(false);
  });

  it("headerTemplate replaces the header button and can activate the step", () => {
    const { container, getByText } = render(
      <UStepper>
        <UStepperPanel header="One">Panel One</UStepperPanel>
        <UStepperPanel
          headerTemplate={({ index, active, disabled, id, ariaControls, clickCallback }) => (
            <button
              type="button"
              id={id}
              role="tab"
              aria-controls={ariaControls}
              tabIndex={disabled ? -1 : undefined}
              disabled={disabled}
              onClick={clickCallback}
            >
              custom {index} {String(active)}
            </button>
          )}
        >
          Panel Two
        </UStepperPanel>
      </UStepper>
    );
    const tabs = all(container, '[role="tab"]');
    const panels = all(container, '[role="tabpanel"]');
    expect(tabs).toHaveLength(2);
    expect(tabs[1]!.getAttribute("aria-controls")).toBe(panels[1]!.id);
    expect(panels[1]!.getAttribute("aria-labelledby")).toBe(tabs[1]!.id);
    fireEvent.click(getByText("custom 1 false"));
    expect(getByText("custom 1 true")).not.toBeNull();
  });

  it.each(["top", "right", "bottom", "left"] as const)(
    "headerPosition %s sets the header class",
    (position) => {
      const { container } = render(<UStepper headerPosition={position}>{panels}</UStepper>);
      expect(all(container, "li")[0]!.classList.contains(`u-stepper-header-${position}`)).toBe(
        true
      );
    }
  );

  it("applies stepperpanel.content once per vertical panel", () => {
    const { container } = render(
      <UStepper orientation="vertical" pt={{ stepperpanel: { content: { "data-vcontent": "1" } } }}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
        <UStepperPanel header="Two">Panel Two</UStepperPanel>
      </UStepper>
    );
    const marked = container.querySelectorAll('[data-vcontent="1"]');
    expect(marked.length).toBe(2);
    for (const el of marked) expect(el.getAttribute("role")).toBe("tabpanel");
  });

  it("applies pt to the stepper and step sections", () => {
    const seen: number[] = [];
    const { container } = render(
      <UStepper
        orientation="vertical"
        pt={{
          root: { "data-root": "1" },
          stepperpanel: {
            root: { "data-item": "1" },
            header: ({ context }: { context: { index: number } }) => {
              seen.push(context.index);
              return { "data-header": "1" };
            },
            action: { "data-action": "1" },
            number: { "data-number": "1" },
            title: { "data-title": "1" },
            toggleableContent: { "data-wrapper": "1" },
            separator: { "data-separator": "1" },
            content: { "data-content": "1" },
          },
        }}
      >
        {panels}
      </UStepper>
    );
    for (const name of [
      "root",
      "item",
      "header",
      "action",
      "number",
      "title",
      "wrapper",
      "separator",
      "content",
      "own",
    ]) {
      expect(container.querySelector(`[data-${name}]`), name).not.toBeNull();
    }
    expect(seen).toContain(1);
  });

  it("applies pt to nav and panelContainer", () => {
    const { container } = render(
      <UStepper pt={{ nav: { "data-nav": "1" }, panelContainer: { "data-panels": "1" } }}>
        {panels}
      </UStepper>
    );
    expect(container.querySelector("ul[data-nav]")).not.toBeNull();
    expect(container.querySelector(".u-step-panels[data-panels]")).not.toBeNull();
  });

  it("applies stepperpanel.root and panel-local pt to horizontal panels", () => {
    const { container } = render(
      <UStepper pt={{ stepperpanel: { root: { "data-parent-root": "1" } } }}>
        <UStepperPanel header="One" pt={{ root: { "data-panel-root": "1" } }}>
          Panel One
        </UStepperPanel>
      </UStepper>
    );
    const panel = container.querySelector('[role="tabpanel"]');
    expect(panel?.getAttribute("data-parent-root")).toBe("1");
    expect(panel?.getAttribute("data-panel-root")).toBe("1");
  });

  it("applies stepperpanel.panel to the vertical step wrapper", () => {
    const { container } = render(
      <UStepper orientation="vertical" pt={{ stepperpanel: { panel: { "data-vpanel": "1" } } }}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
      </UStepper>
    );
    expect(container.querySelector('[data-vpanel="1"]')).not.toBeNull();
  });

  it("calls a vertical panel's local content handler once when a child is clicked", () => {
    const onClick = vi.fn();
    const { getByText } = render(
      <UStepper orientation="vertical">
        <UStepperPanel header="One" pt={{ content: { onClick } }}>
          <button type="button">Panel action</button>
        </UStepperPanel>
      </UStepper>
    );
    fireEvent.click(getByText("Panel action"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies stepperpanel.root to the vertical tabpanel", () => {
    const { container } = render(
      <UStepper orientation="vertical" pt={{ stepperpanel: { root: { "data-vroot": "1" } } }}>
        <UStepperPanel header="One">Panel One</UStepperPanel>
      </UStepper>
    );
    expect(container.querySelector('[role="tabpanel"][data-vroot="1"]')).not.toBeNull();
  });

  it("respects custom ptOptions mergers on the root and individual panels", () => {
    const { container } = render(
      <UStepper
        ptOptions={{
          mergeProps: (_, section, attrs) => ({ ...section, ...attrs, "data-merged": "root" }),
        }}
      >
        <UStepperPanel
          header="One"
          ptOptions={{
            mergeProps: (_, section, attrs) => ({ ...section, ...attrs, "data-merged": "panel" }),
          }}
        />
      </UStepper>
    );
    expect(container.querySelector('[role="tablist"]')?.getAttribute("data-merged")).toBe("root");
    expect(container.querySelector('[role="tab"]')?.getAttribute("data-merged")).toBe("panel");
  });

  it("unstyled drops the component classes", () => {
    const { container } = render(<UStepper unstyled>{panels}</UStepper>);
    expect(container.querySelector('[class*="u-"]')).toBeNull();
  });
});
