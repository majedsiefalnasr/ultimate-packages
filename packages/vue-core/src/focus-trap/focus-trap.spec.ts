import { describe, it, expect, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { focusTrapDirective, type FocusTrapElement } from "./focus-trap";

function template() {
  return `
    <div v-focustrap="{ disabled }">
      <button id="first">First</button>
      <button id="second">Second</button>
    </div>
  `;
}

describe("v-focustrap", () => {
  it("creates two hidden sentinel spans bracketing the trapped content when not disabled", () => {
    const wrapper = mount(
      { template: template(), data: () => ({ disabled: false }) },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const spans = wrapper.findAll("span");
    expect(spans.length).toBe(2);
    expect(spans[0].attributes("role")).toBe("presentation");
    wrapper.unmount();
  });

  it("does not create sentinels when disabled", () => {
    const wrapper = mount(
      { template: template(), data: () => ({ disabled: true }) },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    expect(wrapper.findAll("span").length).toBe(0);
    wrapper.unmount();
  });

  it("auto-focuses the first focusable element when autoFocus is set", () => {
    const wrapper = mount(
      {
        template: `<div v-focustrap="{ autoFocus: true }"><button id="first">First</button></div>`,
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    expect(document.activeElement?.id).toBe("first");
    wrapper.unmount();
  });

  it("redirects focus into the trap when the first sentinel is focused (Shift+Tab wraparound)", () => {
    const wrapper = mount(
      { template: template(), data: () => ({ disabled: false }) },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    // Simulate a real Shift+Tab off the top of the trapped content: focus
    // starts on the first real element, then moves to the first sentinel.
    // jsdom populates `relatedTarget` on the resulting focus event from the
    // previously-focused element (verified directly), exactly like a real
    // browser Tab traversal — a bare `dispatchEvent(new FocusEvent("focus"))`
    // with no prior focus does NOT carry a `relatedTarget` and would not
    // exercise the wraparound branch at all.
    const first = document.getElementById("first") as HTMLElement;
    first.focus();
    const firstSentinel = wrapper.findAll("span")[0].element as HTMLElement;
    firstSentinel.focus();
    expect(document.activeElement?.id).toBe("second"); // wraps to the last real focusable
    wrapper.unmount();
  });

  it("redirects focus after the trapped content dynamically changes and focus is lost", async () => {
    const wrapper = mount(
      {
        template: `
          <div v-focustrap="{ disabled: false }">
            <button v-if="showFirst" id="first">First</button>
            <button id="second">Second</button>
          </div>
        `,
        data: () => ({ showFirst: true }),
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const first = document.getElementById("first") as HTMLElement;
    first.focus();
    expect(document.activeElement?.id).toBe("first");

    // Removing the focused element is a dynamic content change that loses
    // focus (activeElement falls back to <body>); the bound MutationObserver
    // must redirect focus back into the trap.
    await wrapper.setData({ showFirst: false });
    // MutationObserver callbacks are microtask-queued — flush before asserting.
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(document.activeElement?.id).toBe("second");
    wrapper.unmount();
  });

  it("recovers focus to the next focusable sibling after the focused child is removed", async () => {
    const wrapper = mount(
      {
        template: `
          <div v-focustrap>
            <button id="first">First</button>
            <button v-if="showMiddle" id="middle">Middle</button>
            <button id="last">Last</button>
          </div>
        `,
        data: () => ({ showMiddle: true }),
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    (document.getElementById("middle") as HTMLElement).focus();
    await wrapper.setData({ showMiddle: false });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.activeElement?.id).toBe("last");
    wrapper.unmount();
  });

  it("applies both configured boundary selectors and sentinel tabIndex", () => {
    const wrapper = mount(
      {
        template: `
          <div v-focustrap="{ firstFocusableSelector: '[data-first]', lastFocusableSelector: '[data-last]', tabIndex: -1 }">
            <button data-first>First match</button>
            <button>Middle</button>
            <button data-last>Last match</button>
          </div>
        `,
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const sentinels = wrapper.findAll("span");
    expect(sentinels.map((sentinel) => sentinel.element.tabIndex)).toEqual([-1, -1]);

    (wrapper.findAll("button")[1].element as HTMLElement).focus();
    (sentinels[0].element as HTMLElement).focus();
    expect(document.activeElement?.textContent).toBe("Last match");

    (wrapper.findAll("button")[1].element as HTMLElement).focus();
    (sentinels[1].element as HTMLElement).focus();
    expect(document.activeElement?.textContent).toBe("First match");
    wrapper.unmount();
  });

  it("calls focus-in and focus-out callbacks on container transitions", () => {
    const onFocusIn = vi.fn();
    const onFocusOut = vi.fn();
    const wrapper = mount(
      {
        template: `<div v-focustrap="{ onFocusIn, onFocusOut }"><button id="inside">Inside</button></div>`,
        data: () => ({ onFocusIn, onFocusOut }),
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const button = wrapper.find("#inside").element as HTMLElement;
    button.focus();
    button.blur();
    expect(onFocusIn).toHaveBeenCalledTimes(1);
    expect(onFocusOut).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it("exposes an imperative autoFocus method on the bound element", () => {
    const wrapper = mount(
      {
        template: `<div v-focustrap="{ firstFocusableSelector: '#last' }"><button id="first">First</button><button id="last">Last</button></div>`,
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const host = wrapper.element as FocusTrapElement;
    expect(host.$focustrap).toBeDefined();
    host.$focustrap?.autoFocus();
    expect(document.activeElement?.id).toBe("first");
    host.$focustrap?.autoFocus({ firstFocusableSelector: "#last" });
    expect(document.activeElement?.id).toBe("last");
    wrapper.unmount();
  });

  it("exposes autoFocus when mounted disabled and removes the API on unmount", () => {
    const wrapper = mount(
      {
        template: `<div v-focustrap="{ disabled: true }"><button id="first">First</button></div>`,
      },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    const host = wrapper.element as FocusTrapElement;
    expect(host.$focustrap).toBeDefined();
    host.$focustrap?.autoFocus();
    expect(document.activeElement?.id).toBe("first");

    wrapper.unmount();
    expect(host.$focustrap).toBeUndefined();
  });

  it("unbinds the MutationObserver and listeners when disabled transitions to true on update", async () => {
    const wrapper = mount(
      { template: template(), data: () => ({ disabled: false }) },
      { global: { directives: { focustrap: focusTrapDirective } }, attachTo: document.body }
    );
    expect(wrapper.findAll("span").length).toBe(2);

    await wrapper.setData({ disabled: true });

    // Sentinels created at mount are not retroactively removed by `updated`
    // (verified upstream: `updated` only calls `unbind`, which disconnects
    // the observer/listeners — it does not remove the sentinel spans from
    // the DOM). What must be verified is that the observer no longer reacts:
    // removing the focused element after unbind must NOT redirect focus.
    const first = document.getElementById("first") as HTMLElement;
    first.focus();
    expect(document.activeElement?.id).toBe("first");

    // Simulate the button being removed (dynamic content change) after unbind.
    first.remove();
    await new Promise((resolve) => setTimeout(resolve, 0));

    // No redirection should occur: activeElement falls back to <body>,
    // proving the MutationObserver was disconnected by `unbind`.
    expect(document.activeElement?.id).not.toBe("second");
    wrapper.unmount();
  });
});
