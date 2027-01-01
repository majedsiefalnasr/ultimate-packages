import * as React from "react";
import { render, act } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { UToast, type UToastHandle } from "./toast";

describe("UToast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows a message queued via the ref's show()", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ severity: "info", summary: "Saved", detail: "Your changes were saved." });
    });

    expect(container.querySelector(".u-toast-summary")?.textContent).toBe("Saved");
    expect(container.querySelector(".u-toast-detail")?.textContent).toBe(
      "Your changes were saved."
    );
  });

  it("applies the severity class", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ severity: "error", summary: "Failed" });
    });

    expect(container.querySelector(".u-toast-message")?.className).toContain(
      "u-toast-message-error"
    );
  });

  it("auto-dismisses after the default life elapses", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ summary: "Bye" });
    });
    expect(container.querySelector(".u-toast-message")).toBeTruthy();

    await act(async () => {
      vi.advanceTimersByTime(3000);
    });
    expect(container.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("does not auto-dismiss a sticky message", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ summary: "Persistent", sticky: true });
    });
    await act(async () => {
      vi.advanceTimersByTime(10000);
    });

    expect(container.querySelector(".u-toast-message")).toBeTruthy();
  });

  it("dismisses manually via the close button, removing only that message (queue-identity)", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show([
        { summary: "First", sticky: true },
        { summary: "Second", sticky: true },
      ]);
    });

    const buttons = container.querySelectorAll<HTMLButtonElement>(".u-toast-close-button");
    expect(buttons.length).toBe(2);
    await act(async () => {
      buttons[0].click();
    });

    const summaries = container.querySelectorAll(".u-toast-summary");
    expect(summaries.length).toBe(1);
    expect(summaries[0].textContent).toBe("Second");
  });

  it("stacks multiple queued messages in order", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ summary: "One", sticky: true });
    });
    await act(async () => {
      ref.current?.show({ summary: "Two", sticky: true });
    });
    await act(async () => {
      ref.current?.show({ summary: "Three", sticky: true });
    });

    const summaries = container.querySelectorAll(".u-toast-summary");
    expect(Array.from(summaries).map((el) => el.textContent)).toEqual(["One", "Two", "Three"]);
  });

  it("clears all messages when clear() is called", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show([
        { summary: "A", sticky: true },
        { summary: "B", sticky: true },
      ]);
    });
    expect(container.querySelectorAll(".u-toast-message").length).toBe(2);

    await act(async () => {
      ref.current?.clear();
    });
    expect(container.querySelectorAll(".u-toast-message").length).toBe(0);
  });

  it("applies the position class", async () => {
    const { container } = render(<UToast position="bottom-left" />);
    expect(container.querySelector(".u-toast")?.className).toContain("u-toast-bottom-left");
  });

  it("does not render a close button when closable is false", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ summary: "No close", closable: false, sticky: true });
    });

    expect(container.querySelector(".u-toast-close-button")).toBeFalsy();
  });

  it("removes a specific message via ref.remove()", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);
    const first = { summary: "First", sticky: true };
    const second = { summary: "Second", sticky: true };

    await act(async () => {
      ref.current?.show([first, second]);
    });
    expect(container.querySelectorAll(".u-toast-message").length).toBe(2);

    await act(async () => {
      ref.current?.remove(first);
    });
    const summaries = container.querySelectorAll(".u-toast-summary");
    expect(summaries.length).toBe(1);
    expect(summaries[0].textContent).toBe("Second");
  });

  it("supports custom/headless message content renderer with close callback", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({
        summary: "Headless",
        sticky: true,
        content: ({ message, close }) => (
          <div>
            <span className="custom-content">{message.summary}</span>
            <button type="button" className="custom-close" onClick={close}>
              Close
            </button>
          </div>
        ),
      });
    });

    expect(container.querySelector(".custom-content")?.textContent).toBe("Headless");
    await act(async () => {
      (container.querySelector(".custom-close") as HTMLButtonElement).click();
    });
    expect(container.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("pauses auto-dismiss on mouseEnter and restarts the full life on mouseLeave", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);

    await act(async () => {
      ref.current?.show({ summary: "Hover", life: 3000 });
    });
    const message = container.querySelector(".u-toast-message") as HTMLElement;

    await act(async () => {
      vi.advanceTimersByTime(1000);
      message.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    });
    await act(async () => {
      vi.advanceTimersByTime(5000);
    });
    expect(container.querySelector(".u-toast-message")).toBeTruthy();

    await act(async () => {
      message.dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));
    });
    await act(async () => {
      vi.advanceTimersByTime(2999);
    });
    expect(container.querySelector(".u-toast-message")).toBeTruthy();

    await act(async () => {
      vi.advanceTimersByTime(1);
    });
    expect(container.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("supports Portal placement (appendTo) and managed ZIndex stacking", async () => {
    const ref = React.createRef<UToastHandle>();
    const target = document.createElement("div");
    document.body.appendChild(target);
    const { unmount } = render(<UToast ref={ref} appendTo={target} baseZIndex={1500} />);

    const root = target.querySelector(".u-toast") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.style.zIndex).toBe("");

    await act(async () => {
      ref.current?.show({ summary: "Portal", sticky: true });
    });
    expect(Number(root.style.zIndex)).toBeGreaterThan(1500);

    await act(async () => {
      ref.current?.clear();
    });
    expect(root.style.zIndex).toBe("");

    unmount();
    target.remove();
  });

  it("forwards consumer attributes, pt, ptOptions, and unstyled to the rendered root", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(
      <UToast
        ref={ref}
        id="my-toast"
        data-custom="root-attr"
        unstyled
        pt={{
          root: { "data-pt-root": "yes" },
          message: { "data-pt-msg": "yes" },
        }}
        ptOptions={{
          mergeProps: (...attrs) =>
            Object.assign({}, ...attrs.filter(Boolean), { "data-merged": "custom" }),
        }}
      />
    );

    await act(async () => {
      ref.current?.show({ summary: "PT", sticky: true });
    });

    const root = container.querySelector("#my-toast") as HTMLElement;
    const message = container.querySelector("[data-pt-msg='yes']") as HTMLElement;
    expect(root).toBeTruthy();
    expect(root.getAttribute("data-custom")).toBe("root-attr");
    expect(root.getAttribute("data-pt-root")).toBe("yes");
    expect(root.getAttribute("data-merged")).toBe("custom");
    expect(root.classList.contains("u-toast")).toBe(false);
    expect(message).toBeTruthy();
    expect(message.classList.contains("u-toast-message")).toBe(false);
  });

  it("treats life: 0 as fallback to component life (PrimeReact parity)", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} life={2000} />);

    await act(async () => {
      ref.current?.show({ summary: "Zero", life: 0 });
    });
    await act(async () => {
      vi.advanceTimersByTime(1999);
    });
    expect(container.querySelector(".u-toast-message")).toBeTruthy();

    await act(async () => {
      vi.advanceTimersByTime(1);
    });
    expect(container.querySelector(".u-toast-message")).toBeFalsy();
  });

  it("stacks at the Prime toast layer when baseZIndex is not set", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);
    await act(async () => {
      ref.current?.show({ summary: "Layer", sticky: true });
    });
    const root = container.querySelector(".u-toast") as HTMLElement;
    expect(Number(root.style.zIndex)).toBeGreaterThan(1200);
  });

  it("keeps the close button beside custom content", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);
    await act(async () => {
      ref.current?.show({ sticky: true, content: <span>Custom</span> });
    });
    expect(container.querySelector(".u-toast-close-button")).toBeTruthy();
  });

  it("removes exactly one message by caller id", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container } = render(<UToast ref={ref} />);
    await act(async () => {
      ref.current?.show([
        { id: "a", summary: "One", sticky: true },
        { id: "a", summary: "Two", sticky: true },
      ]);
    });
    await act(async () => {
      ref.current?.remove({ id: "a" });
    });
    expect(container.querySelectorAll(".u-toast-message")).toHaveLength(1);
  });

  it("does not restart the life timer when the consumer re-renders", async () => {
    const ref = React.createRef<UToastHandle>();
    const { container, rerender } = render(<UToast ref={ref} motionOptions={{}} />);
    await act(async () => {
      ref.current?.show({ summary: "Once", life: 3000 });
    });
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    rerender(<UToast ref={ref} motionOptions={{}} />);
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    expect(container.querySelector(".u-toast-message")).toBeFalsy();
  });
});
