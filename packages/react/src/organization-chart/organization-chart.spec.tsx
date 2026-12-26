import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  UOrganizationChart,
  type OrganizationChartNodeData,
  type UOrganizationChartRef,
} from "./organization-chart";
import { organizationChartStyleModule } from "./organization-chart-style";

const child = { label: "CTO" };
const root = { label: "CEO", expanded: true, children: [child, { label: "CFO" }] };

describe("UOrganizationChart", () => {
  it("expands and collapses per node without mutating the input or selecting from the toggler", () => {
    const select = vi.fn();
    render(<UOrganizationChart value={[root]} selectionMode="single" onSelectionChange={select} />);
    const cto = screen.getByText("CTO");
    const childrenGroup = cto.closest('[role="group"]')?.parentElement;
    expect(childrenGroup).toHaveStyle({ visibility: "inherit" });

    fireEvent.click(screen.getByRole("button", { name: "Toggle CEO" }));
    // Row 15: collapsed descendants stay mounted and reserve space via visibility: hidden.
    expect(screen.getByText("CTO")).toBeInTheDocument();
    expect(childrenGroup).toHaveStyle({ visibility: "hidden" });
    expect(root.expanded).toBe(true);
    expect(select).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Toggle CEO" }));
    expect(childrenGroup).toHaveStyle({ visibility: "inherit" });
  });

  it("does not bubble nested toggler keyboard input into node selection", () => {
    const select = vi.fn();
    render(<UOrganizationChart value={[root]} selectionMode="single" onSelectionChange={select} />);
    fireEvent.keyDown(screen.getByRole("button", { name: "Toggle CEO" }), { key: "Enter" });
    expect(select).not.toHaveBeenCalled();
  });

  it("selects and unselects a single node and fires onNodeSelect/onNodeUnselect", () => {
    const onSelectionChange = vi.fn();
    const onNodeSelect = vi.fn();
    const onNodeUnselect = vi.fn();
    const { rerender } = render(
      <UOrganizationChart
        value={[root]}
        selectionMode="single"
        selection={null}
        onSelectionChange={onSelectionChange}
        onNodeSelect={onNodeSelect}
        onNodeUnselect={onNodeUnselect}
      />
    );
    fireEvent.click(screen.getByText("CEO"));
    expect(onSelectionChange).toHaveBeenLastCalledWith(root);
    expect(onNodeSelect).toHaveBeenCalledTimes(1);
    expect(onNodeSelect.mock.calls[0]?.[0]?.node).toBe(root);
    expect(onNodeSelect.mock.calls[0]?.[0]?.originalEvent).toBeTruthy();

    rerender(
      <UOrganizationChart
        value={[root]}
        selectionMode="single"
        selection={root}
        onSelectionChange={onSelectionChange}
        onNodeSelect={onNodeSelect}
        onNodeUnselect={onNodeUnselect}
      />
    );
    fireEvent.keyDown(screen.getByText("CEO"), { key: "Enter" });
    expect(onSelectionChange).toHaveBeenLastCalledWith(null);
    expect(onNodeUnselect).toHaveBeenCalledTimes(1);
    expect(onNodeUnselect.mock.calls[0]?.[0]?.node).toBe(root);
  });

  it("adds and removes multiple selection while preserving other nodes and emitting node events", () => {
    const onSelectionChange = vi.fn();
    const onNodeSelect = vi.fn();
    const onNodeUnselect = vi.fn();
    const { rerender } = render(
      <UOrganizationChart
        value={[root]}
        selectionMode="multiple"
        selection={[child]}
        onSelectionChange={onSelectionChange}
        onNodeSelect={onNodeSelect}
        onNodeUnselect={onNodeUnselect}
      />
    );
    fireEvent.click(screen.getByText("CEO"));
    expect(onSelectionChange).toHaveBeenLastCalledWith([child, root]);
    expect(onNodeSelect).toHaveBeenLastCalledWith(expect.objectContaining({ node: root }));

    rerender(
      <UOrganizationChart
        value={[root]}
        selectionMode="multiple"
        selection={[child, root]}
        onSelectionChange={onSelectionChange}
        onNodeSelect={onNodeSelect}
        onNodeUnselect={onNodeUnselect}
      />
    );
    fireEvent.click(screen.getByText("CEO"));
    expect(onSelectionChange).toHaveBeenLastCalledWith([child]);
    expect(onNodeUnselect).toHaveBeenLastCalledWith(expect.objectContaining({ node: root }));
    expect(screen.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
  });

  it("respects nonselectable nodes", () => {
    const select = vi.fn();
    const onNodeSelect = vi.fn();
    render(
      <UOrganizationChart
        value={[{ label: "Locked", selectable: false }]}
        selectionMode="single"
        onSelectionChange={select}
        onNodeSelect={onNodeSelect}
      />
    );
    fireEvent.click(screen.getByText("Locked"));
    expect(select).not.toHaveBeenCalled();
    expect(onNodeSelect).not.toHaveBeenCalled();
  });

  it("chunks children into rows of 10 (row 3)", () => {
    const children: OrganizationChartNodeData[] = Array.from({ length: 12 }, (_, i) => ({
      key: `c-${i}`,
      label: `Child ${i}`,
    }));
    render(<UOrganizationChart value={[{ key: "r", label: "Root", expanded: true, children }]} />);
    const groups = screen.getAllByRole("group");
    expect(groups).toHaveLength(2);
    expect(groups[0]?.querySelectorAll(":scope > [role='treeitem']")).toHaveLength(10);
    expect(groups[1]?.querySelectorAll(":scope > [role='treeitem']")).toHaveLength(2);
  });

  it("renders a toggler for explicit leaf: false without children (row 13)", () => {
    render(<UOrganizationChart value={[{ label: "ExpandableLeaf", leaf: false }]} />);
    const button = screen.getByRole("button", { name: "Toggle ExpandableLeaf" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("supports nodeTemplate and custom togglerIcon with default chevron icons (rows 16, 17)", () => {
    const { container } = render(
      <UOrganizationChart
        value={[root]}
        nodeTemplate={(node) => <strong data-testid="tpl">{node.label}</strong>}
      />
    );
    expect(screen.getAllByTestId("tpl")).toHaveLength(3);
    const defaultIcon = container.querySelector("button svg");
    expect(defaultIcon).toBeInTheDocument();
    const expandedPath = defaultIcon?.querySelector("path")?.getAttribute("d");
    fireEvent.click(screen.getByRole("button", { name: "Toggle CEO" }));
    const collapsedPath = defaultIcon?.querySelector("path")?.getAttribute("d");
    expect(collapsedPath).not.toBe(expandedPath);

    render(
      <UOrganizationChart
        value={[root]}
        togglerIcon={({ expanded }) => (
          <span data-testid="custom-icon">{expanded ? "V" : ">"}</span>
        )}
      />
    );
    expect(screen.getByTestId("custom-icon")).toHaveTextContent("V");
  });

  it("applies node.className and node.style to the node content element (row 18)", () => {
    render(
      <UOrganizationChart
        value={[
          {
            label: "Styled",
            className: "custom-node",
            style: { backgroundColor: "rgb(1, 2, 3)" },
          },
        ]}
      />
    );
    const content = screen.getByText("Styled");
    expect(content).toHaveClass("u-organization-chart-node-content", "custom-node");
    expect(content).toHaveStyle({ backgroundColor: "rgb(1, 2, 3)" });
    expect(content.closest('[role="treeitem"]')).not.toHaveClass("custom-node");
  });

  it("forwards root id, style, rest attrs and ref handle with getElement (row 20)", () => {
    const ref = React.createRef<UOrganizationChartRef>();
    render(
      <UOrganizationChart
        ref={ref}
        id="org-id"
        style={{ maxWidth: "500px" }}
        data-testid="org-root"
        value={[root]}
      />
    );
    const el = screen.getByTestId("org-root");
    expect(el).toHaveAttribute("id", "org-id");
    expect(el).toHaveStyle({ maxWidth: "500px" });
    expect(ref.current?.getElement()).toBe(el);
    expect(ref.current?.props.id).toBe("org-id");
  });

  it("supports pt, unstyled and token-driven CSS (rows 21, 22, 23, 25)", () => {
    const { container } = render(
      <UOrganizationChart
        value={[root]}
        unstyled
        pt={{
          root: { "data-pt": "root" },
          node: { "data-pt": "node" },
          nodeContent: { "data-pt": "content" },
          nodeToggler: { "data-pt": "toggler" },
        }}
        ptOptions={{ mergeSections: true, mergeProps: true }}
      />
    );
    const rootEl = container.querySelector('[data-pt="root"]');
    expect(rootEl).toBeInTheDocument();
    expect(rootEl).not.toHaveClass("u-organization-chart");
    expect(container.querySelector('[data-pt="node"]')).not.toHaveClass(
      "u-organization-chart-node"
    );
    expect(container.querySelector('[data-pt="content"]')).not.toHaveClass(
      "u-organization-chart-node-content"
    );
    expect(container.querySelector('[data-pt="toggler"]')).toBeInTheDocument();

    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.connector.color')");
    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.connector.height')");
    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.gutter')");
  });

  it("falls back to node.label when nodeTemplate returns nothing (row 16)", () => {
    render(<UOrganizationChart value={[root]} nodeTemplate={() => undefined} />);
    expect(screen.getByText("CEO")).toBeInTheDocument();
  });

  it("keeps a node's expansion when a sibling change moves it to another row", () => {
    const leaves = Array.from({ length: 10 }, (_, i) => ({ key: i, label: `n${i}` }));
    const last = { key: "last", label: "Last", children: [{ label: "Deep" }] };
    const top = (children: OrganizationChartNodeData[]) => [
      { key: "top", label: "Top", expanded: true, children },
    ];
    const { rerender } = render(<UOrganizationChart value={top([...leaves, last])} />);
    fireEvent.click(screen.getByRole("button", { name: "Toggle Last" }));
    rerender(<UOrganizationChart value={top([...leaves.slice(1), last])} />);
    expect(screen.getByRole("button", { name: "Toggle Last" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });
});
