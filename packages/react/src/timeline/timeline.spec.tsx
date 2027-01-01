import * as React from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { UTimeline, type UTimelineHandle } from "./timeline";

describe("UTimeline", () => {
  it("renders one event row per value entry", () => {
    const { container } = render(
      <UTimeline value={["Ordered", "Shipped", "Delivered"]} content={(e) => e} />
    );
    const rows = container.querySelectorAll(".u-timeline-event");
    expect(rows.length).toBe(3);
    expect(rows[0].textContent).toContain("Ordered");
    expect(rows[2].textContent).toContain("Delivered");
  });

  it("renders a connector between events but not after the last one", () => {
    const { container } = render(<UTimeline value={["A", "B"]} />);
    expect(container.querySelectorAll(".u-timeline-event-connector").length).toBe(1);
  });

  it("applies horizontal layout class", () => {
    const { container } = render(<UTimeline value={["A"]} layout="horizontal" />);
    expect(container.querySelector(".u-timeline")?.className).toContain("u-timeline-horizontal");
  });

  it("renders a default marker when no marker render-prop is provided", () => {
    const { container } = render(<UTimeline value={["A"]} />);
    expect(container.querySelector(".u-timeline-event-marker")).toBeTruthy();
  });

  it("renders a custom marker when provided", () => {
    const { container } = render(
      <UTimeline value={["A"]} marker={(e) => <span className="custom-marker">{e}</span>} />
    );
    expect(container.querySelector(".custom-marker")?.textContent).toBe("A");
    expect(container.querySelector(".u-timeline-event-marker")).toBeFalsy();
  });

  it("row 2: applies align class and data-p", () => {
    const { container, rerender } = render(
      <UTimeline value={["A", "B"]} align="right" layout="vertical" />
    );
    const root = container.querySelector(".u-timeline") as HTMLElement;
    expect(root.className).toContain("u-timeline-right");
    expect(root.getAttribute("data-p")).toBe("vertical right");

    rerender(<UTimeline value={["A", "B"]} align="alternate" layout="horizontal" />);
    expect(root.className).toContain("u-timeline-alternate");
    expect(root.className).toContain("u-timeline-horizontal");
    expect(root.getAttribute("data-p")).toBe("horizontal alternate");

    rerender(<UTimeline value={["A", "B"]} align="bottom" layout="horizontal" />);
    expect(root.className).toContain("u-timeline-bottom");
    expect(root.getAttribute("data-p")).toBe("horizontal bottom");
  });

  it("row 4: accepts dataKey for nested event keys", () => {
    const events = [
      { meta: { id: "ev-1" }, label: "First" },
      { meta: { id: "ev-2" }, label: "Second" },
    ];
    const { container } = render(
      <UTimeline value={events} dataKey="meta.id" content={(item) => item.label} />
    );
    const rows = container.querySelectorAll(".u-timeline-event");
    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toBe("First");
    expect(rows[1].textContent).toBe("Second");
  });

  it("row 5: passes index to renderers and supports static React nodes", () => {
    const { container } = render(
      <UTimeline
        value={["One", "Two"]}
        opposite={(_, index) => `opp-${index}`}
        marker={<span className="static-marker">M</span>}
        content={(item, index) => `${item}:${index}`}
      />
    );
    expect(container.querySelectorAll(".u-timeline-event-opposite")[1].textContent).toBe("opp-1");
    expect(container.querySelectorAll(".static-marker").length).toBe(2);
    expect(container.querySelectorAll(".u-timeline-event-content")[0].textContent).toBe("One:0");
  });

  it("row 5: shows the default marker when the renderer returns a falsy node", () => {
    const { container } = render(<UTimeline value={["A", "B"]} marker={() => false} />);
    expect(container.querySelectorAll(".u-timeline-event-marker").length).toBe(2);
  });

  it("row 7: exposes getElement() through ref", () => {
    const ref = React.createRef<UTimelineHandle>();
    const { container } = render(<UTimeline ref={ref} value={["A"]} />);
    expect(ref.current?.getElement()).toBe(container.firstElementChild);
  });

  it("row 8: forwards native root attributes", () => {
    const { container } = render(
      <UTimeline
        value={["A"]}
        id="react-tl"
        className="custom-react-tl"
        style={{ gap: "5px" }}
        aria-label="Timeline events"
        data-testid="tl-root"
      />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.id).toBe("react-tl");
    expect(root.className).toContain("u-timeline");
    expect(root.className).toContain("custom-react-tl");
    expect(root.style.gap).toBe("5px");
    expect(root.getAttribute("aria-label")).toBe("Timeline events");
    expect(root.getAttribute("data-testid")).toBe("tl-root");
  });

  it("rows 10-13: registers Aura tokens and forwards pt, ptOptions, and unstyled", () => {
    const { container, rerender } = render(
      <UTimeline
        value={["A", "B"]}
        pt={{
          root: { "data-pt-root": "yes" },
          event: ({ context }: { context: { index: number; count: number } }) => ({
            "data-idx": String(context.index),
            "data-count": String(context.count),
          }),
          opposite: { "data-pt-opp": "yes" },
          separator: { "data-pt-sep": "yes" },
          marker: { "data-pt-marker": "yes" },
          connector: { "data-pt-conn": "yes" },
          content: { "data-pt-content": "yes" },
        }}
        ptOptions={{ mergeProps: true }}
      />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.getAttribute("data-pt-root")).toBe("yes");
    expect(root.getAttribute("data-pc-name")).toBe("timeline");
    const rows = container.querySelectorAll(".u-timeline-event");
    expect(rows[0].getAttribute("data-idx")).toBe("0");
    expect(rows[1].getAttribute("data-count")).toBe("2");
    expect(container.querySelector("[data-pt-opp='yes']")).toBeTruthy();
    expect(container.querySelector("[data-pt-sep='yes']")).toBeTruthy();
    expect(container.querySelector("[data-pt-marker='yes']")).toBeTruthy();
    expect(container.querySelector("[data-pt-conn='yes']")).toBeTruthy();
    expect(container.querySelector("[data-pt-content='yes']")).toBeTruthy();

    rerender(<UTimeline value={["A"]} unstyled pt={{ root: { "data-pt-root": "yes" } }} />);
    expect(root.className).not.toContain("u-timeline");
    expect(root.getAttribute("data-pt-root")).toBe("yes");
  });
});
