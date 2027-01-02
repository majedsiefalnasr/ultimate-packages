import * as React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { UDataScroller, type UDataScrollerRef } from "./data-scroller";

const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

describe("UDataScroller", () => {
  it("renders only the first `rows` items initially", () => {
    render(
      <UDataScroller
        value={items}
        rows={5}
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
      />
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 5")).toBeInTheDocument();
    expect(screen.queryByText("Item 6")).not.toBeInTheDocument();
  });

  it("renders the empty message when value is empty", () => {
    render(
      <UDataScroller
        value={[]}
        rows={5}
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
        emptyMessage="Nothing here"
      />
    );
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });

  it("loads the next window when the internal content container scrolls near the bottom (inline mode)", () => {
    const { container } = render(
      <UDataScroller
        value={items}
        rows={5}
        inline
        scrollHeight="200px"
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
      />
    );
    const root = container.querySelector(".u-data-scroller-content") as HTMLElement;
    Object.defineProperty(root, "scrollHeight", { value: 1000, configurable: true });
    Object.defineProperty(root, "clientHeight", { value: 100, configurable: true });
    Object.defineProperty(root, "scrollTop", { value: 850, configurable: true });
    fireEvent.scroll(root);
    expect(screen.getByText("Item 10")).toBeInTheDocument();
  });

  it("does not bind a scroll listener when loader is true, and load() can be called imperatively", () => {
    const ref = React.createRef<UDataScrollerRef>();
    render(
      <UDataScroller
        ref={ref}
        value={items}
        rows={5}
        loader
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
      />
    );
    expect(screen.queryByText("Item 6")).not.toBeInTheDocument();
    act(() => {
      ref.current?.load();
    });
    expect(screen.getByText("Item 6")).toBeInTheDocument();
  });

  it("calls onLazyLoad instead of internal slicing when lazy is true", () => {
    const onLazyLoad = vi.fn();
    render(
      <UDataScroller
        value={items.slice(0, 5)}
        rows={5}
        lazy
        onLazyLoad={onLazyLoad}
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
      />
    );
    expect(onLazyLoad).toHaveBeenCalledWith({ first: 0, rows: 5 });
  });

  it("reset() clears accumulated state and reloads from the start", () => {
    const ref = React.createRef<UDataScrollerRef>();
    render(
      <UDataScroller
        ref={ref}
        value={items}
        rows={5}
        loader
        itemTemplate={(item) => <div key={item as string}>{item as string}</div>}
      />
    );
    act(() => {
      ref.current?.load();
    });
    expect(screen.getByText("Item 6")).toBeInTheDocument();
    act(() => {
      ref.current?.reset();
    });
    expect(screen.queryByText("Item 6")).not.toBeInTheDocument();
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  const tpl = (item: unknown) => <span>{item as string}</span>;

  it("restarts at the first window when value is replaced (row 3)", () => {
    const ref = React.createRef<UDataScrollerRef>();
    const { rerender } = render(
      <UDataScroller ref={ref} value={items} rows={5} itemTemplate={tpl} />
    );
    act(() => ref.current?.load());
    expect(screen.getByText("Item 10")).toBeInTheDocument();
    rerender(<UDataScroller ref={ref} value={[...items].reverse()} rows={5} itemTemplate={tpl} />);
    expect(screen.getByText("Item 20")).toBeInTheDocument();
    expect(screen.queryByText("Item 10")).not.toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("uses the largest document height for the window threshold (row 5)", () => {
    const targets: [object, string][] = [
      [document.body, "scrollHeight"],
      [document.documentElement, "scrollHeight"],
      [document.documentElement, "clientHeight"],
      [window, "scrollY"],
    ];
    const saved = targets.map(([o, k]) => Object.getOwnPropertyDescriptor(o, k));
    const set = (o: object, k: string, value: number) =>
      Object.defineProperty(o, k, { value, configurable: true });
    try {
      render(<UDataScroller value={items} rows={5} itemTemplate={tpl} buffer={0.5} />);
      set(document.body, "scrollHeight", 2000);
      set(document.documentElement, "scrollHeight", 500);
      set(document.documentElement, "clientHeight", 200);
      set(window, "scrollY", 700);
      fireEvent.scroll(window);
      // body is the tallest: threshold is 2000 * 0.5 - 200 = 800, so 700 does not load
      expect(screen.queryByText("Item 6")).not.toBeInTheDocument();
      set(window, "scrollY", 900);
      fireEvent.scroll(window);
      expect(screen.getByText("Item 6")).toBeInTheDocument();
    } finally {
      targets.forEach(([o, k], i) => {
        const d = saved[i];
        if (d) Object.defineProperty(o, k, d);
        else delete (o as Record<string, unknown>)[k];
      });
    }
  });

  it("scrolls the content element, with header and footer outside it (rows 6, 12, 14)", () => {
    const { container } = render(
      <UDataScroller
        value={items}
        rows={5}
        inline
        scrollHeight="120px"
        header="Head"
        footer="Foot"
        itemTemplate={tpl}
      />
    );
    const content = container.querySelector(".u-data-scroller-content") as HTMLElement;
    expect(content.style.maxHeight).toBe("120px");
    expect(content.querySelector("ul")).not.toBeNull();
    expect(content).not.toContainElement(screen.getByText("Head"));
    expect(content).not.toContainElement(screen.getByText("Foot"));
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("exposes DOM access and props on the ref (row 10)", () => {
    const ref = React.createRef<UDataScrollerRef>();
    render(<UDataScroller ref={ref} value={items} rows={5} id="ds" itemTemplate={tpl} />);
    expect(ref.current?.getElement()).toBe(document.getElementById("ds"));
    expect(ref.current?.getContent()?.className).toContain("u-data-scroller-content");
    expect(ref.current?.props.rows).toBe(5);
  });

  it("renders the raw item without a template; a template wins when given (row 11)", () => {
    const { rerender } = render(<UDataScroller value={["a", "b"]} rows={2} />);
    expect(screen.getByText("a")).toBeInTheDocument();
    rerender(
      <UDataScroller value={["a", "b"]} rows={2} itemTemplate={(i) => <b>T-{i as string}</b>} />
    );
    expect(screen.getByText("T-a")).toBeInTheDocument();
  });

  it("accepts a function empty message inside a list item (rows 13, 14)", () => {
    render(<UDataScroller value={[]} rows={2} emptyMessage={() => "Custom empty"} />);
    expect(screen.getByRole("listitem")).toHaveTextContent("Custom empty");
  });

  it("forwards root attributes (row 15)", () => {
    render(
      <UDataScroller
        value={items}
        rows={2}
        id="x"
        aria-label="Feed"
        data-foo="1"
        style={{ color: "red" }}
      />
    );
    const root = document.getElementById("x") as HTMLElement;
    expect(root).toHaveAttribute("aria-label", "Feed");
    expect(root).toHaveAttribute("data-foo", "1");
    expect(root.style.color).toBe("red");
  });

  it("applies pt sections and drops classes when unstyled (rows 16, 17)", () => {
    const { container } = render(
      <UDataScroller
        value={items}
        rows={2}
        header="H"
        footer="F"
        pt={{
          root: { "data-r": "1" },
          list: { "data-l": "1" },
          item: { "data-i": "1" },
          header: { "data-h": "1" },
          footer: { "data-f": "1" },
          content: { "data-c": "1" },
        }}
      />
    );
    for (const k of ["r", "l", "i", "h", "f", "c"]) {
      expect(container.querySelector(`[data-${k}="1"]`)).not.toBeNull();
    }
    const { container: bare } = render(<UDataScroller value={items} rows={2} unstyled />);
    expect(bare.querySelector(".u-data-scroller")).toBeNull();
  });

  it("renders the first window on the first render, with no empty message flash", () => {
    const html = renderToString(<UDataScroller value={items} rows={5} itemTemplate={tpl} />);
    expect(html).toContain("Item 5");
    expect(html).not.toContain("No records found");
  });

  it("styles the empty message section and honours unstyled on every section (rows 16, 17)", () => {
    const { container } = render(
      <UDataScroller value={[]} rows={2} unstyled pt={{ emptyMessage: { "data-e": "1" } }} />
    );
    expect(container.querySelector('[data-e="1"]')).not.toBeNull();
    expect(container.querySelector('[class*="u-data-scroller"]')).toBeNull();
  });

  it("pt receives the props (row 22)", () => {
    const { container } = render(
      <UDataScroller
        id="ds"
        value={items}
        rows={2}
        pt={{ root: ({ props }: { props: { id?: string } }) => ({ "data-id": props.id }) }}
      />
    );
    expect(container.firstElementChild?.getAttribute("data-id")).toBe("ds");
    expect(container.querySelector(".u-data-scroller")).not.toBeNull();
  });

  it("ptOptions.mergeProps replaces the merger and its result reaches the element (row 22)", () => {
    const merger = vi.fn((...attributes: (Record<string, unknown> | undefined)[]) => ({
      ...attributes[1],
      ...attributes[2],
      "data-merged": "yes",
    }));

    const { container } = render(
      <UDataScroller
        value={items}
        rows={2}
        pt={{ root: { "data-r": "1" } }}
        ptOptions={{ mergeProps: merger }}
      />
    );
    const root = container.firstElementChild as HTMLElement;
    expect(merger).toHaveBeenCalled();
    expect(root).toHaveAttribute("data-merged", "yes");
    expect(root).toHaveAttribute("data-r", "1");
  });

  it("shows the empty message for one commit when value arrives after mount (#346)", () => {
    const commits: string[] = [];
    const view = (value?: string[]) => (
      <React.Profiler
        id="ds"
        onRender={() => commits.push(document.querySelector("ul")?.textContent ?? "")}
      >
        <UDataScroller value={value} rows={2} />
      </React.Profiler>
    );
    const { rerender } = render(view());
    commits.length = 0;
    rerender(view(["a", "b", "c"]));
    expect(commits).toEqual(["No records found", "ab"]);
  });

  it("removes the scroll listener when loader turns on (no leak)", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const { rerender } = render(<UDataScroller value={items} rows={5} />);
    rerender(<UDataScroller value={items} rows={5} loader />);
    const added = add.mock.calls.filter((c) => c[0] === "scroll").length;
    const removed = remove.mock.calls.filter((c) => c[0] === "scroll").length;
    expect(removed).toBe(added);
    add.mockRestore();
    remove.mockRestore();
  });
});
