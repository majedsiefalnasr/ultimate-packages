import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import UOrganizationChart from "./OrganizationChart.vue";
import { organizationChartStyleModule } from "./organization-chart-style";

const value = {
  label: "CEO",
  key: "0",
  children: [
    { label: "CTO", key: "0_0" },
    { label: "CFO", key: "0_1" },
  ],
};

describe("UOrganizationChart", () => {
  it("renders a single root object and expanded children without a collapse affordance by default", () => {
    const wrapper = mount(UOrganizationChart, { props: { value } });
    expect(wrapper.text()).toContain("CEO");
    expect(wrapper.text()).toContain("CTO");
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("collapses and expands by defined key, emits node-collapse/node-expand, and keeps descendants mounted (rows 9, 14, 15)", async () => {
    const wrapper = mount(UOrganizationChart, { props: { value, collapsible: true } });
    const childrenGroup = wrapper.find('[role="group"]');
    expect(childrenGroup.attributes("style")).toContain("visibility: inherit");

    await wrapper.find("button").trigger("click");
    expect(wrapper.text()).toContain("CTO");
    expect(childrenGroup.attributes("style")).toContain("visibility: hidden");
    expect(wrapper.emitted("update:collapsedKeys")?.[0]?.[0]).toEqual({ "0": true });
    expect(wrapper.emitted("node-collapse")?.[0]?.[0]).toEqual(value);

    await wrapper.find("button").trigger("click");
    expect(childrenGroup.attributes("style")).toContain("visibility: inherit");
    expect(wrapper.emitted("node-expand")?.[0]?.[0]).toEqual(value);

    await wrapper.setProps({ collapsedKeys: { "0": false } });
    // A defined value collapses regardless of truthiness.
    expect(childrenGroup.attributes("style")).toContain("visibility: hidden");
    expect(value).not.toHaveProperty("expanded");
  });

  it("respects collapsedKeys even when collapsible is false (row 11)", () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value, collapsible: false, collapsedKeys: { "0": true } },
    });
    expect(wrapper.find("button").exists()).toBe(false);
    expect(wrapper.find('[role="group"]').attributes("style")).toContain("visibility: hidden");
  });

  it("hides toggle when node.collapsible is false (row 12)", () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value: { ...value, collapsible: false }, collapsible: true },
    });
    expect(wrapper.find("button").exists()).toBe(false);
  });

  it("shows toggle for explicit leaf: false without children (row 13)", async () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value: { label: "Leaf", key: "leaf", leaf: false }, collapsible: true },
    });
    const button = wrapper.find("button");
    expect(button.exists()).toBe(true);
    expect(button.attributes("aria-expanded")).toBe("true");
    await button.trigger("click");
    expect(button.attributes("aria-expanded")).toBe("false");
  });

  it("does not bubble nested toggler keyboard input into node selection", async () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value, collapsible: true, selectionMode: "single", selectionKeys: {} },
    });
    await wrapper.find("button").trigger("keydown", { key: "Enter" });
    expect(wrapper.emitted("update:selectionKeys")).toBeUndefined();
  });

  it("emits node-select/node-unselect and update:selectionKeys in single mode (row 8)", async () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value, selectionMode: "single", selectionKeys: {} },
    });
    await wrapper.find(".u-organization-chart-node-content").trigger("click");
    expect(wrapper.emitted("update:selectionKeys")?.[0]?.[0]).toEqual({ "0": true });
    expect(wrapper.emitted("node-select")?.[0]?.[0]).toEqual(value);

    await wrapper.setProps({ selectionKeys: { "0": true } });
    await wrapper.find(".u-organization-chart-node-content").trigger("keydown", { key: "Enter" });
    expect(wrapper.emitted("update:selectionKeys")?.[1]?.[0]).toEqual({});
    expect(wrapper.emitted("node-unselect")?.[0]?.[0]).toEqual(value);
  });

  it("adds and removes keys in multiple mode without discarding unrelated selections", async () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value, selectionMode: "multiple", selectionKeys: { "0_0": true } },
    });
    await wrapper.find(".u-organization-chart-node-content").trigger("click");
    expect(wrapper.emitted("update:selectionKeys")?.[0]?.[0]).toEqual({ "0": true, "0_0": true });
    await wrapper.setProps({ selectionKeys: { "0": true, "0_0": true } });
    await wrapper.find(".u-organization-chart-node-content").trigger("click");
    expect(wrapper.emitted("update:selectionKeys")?.[1]?.[0]).toEqual({ "0_0": true });
    expect(wrapper.find('[role="tree"]').attributes("aria-multiselectable")).toBe("true");
  });

  it("renders typed/default slots and toggleicon/togglericon slots with chevron default (rows 16, 17)", async () => {
    const typed = {
      label: "CEO",
      key: "0",
      type: "person",
      children: [{ label: "CTO", key: "0_0" }],
    };
    const wrapper = mount(UOrganizationChart, {
      props: { value: typed, collapsible: true },
      slots: {
        person: ({ node }: { node: { label: string } }) => `Person: ${node.label}`,
        default: ({ node }: { node: { label: string } }) => `Default: ${node.label}`,
      },
    });
    expect(wrapper.text()).toContain("Person: CEO");
    expect(wrapper.text()).toContain("Default: CTO");

    const expandedPath = wrapper.find("button svg path").attributes("d");
    await wrapper.find("button").trigger("click");
    const collapsedPath = wrapper.find("button svg path").attributes("d");
    expect(collapsedPath).not.toBe(expandedPath);

    const withToggleSlot = mount(UOrganizationChart, {
      props: { value, collapsible: true },
      slots: { toggleicon: ({ expanded }: { expanded: boolean }) => (expanded ? "D" : "U") },
    });
    expect(withToggleSlot.find("button").text()).toBe("D");

    const withLegacySlot = mount(UOrganizationChart, {
      props: { value, collapsible: true },
      slots: {
        togglericon: ({ expanded }: { expanded: boolean }) => (expanded ? "Open" : "Closed"),
      },
    });
    expect(withLegacySlot.find("button").text()).toBe("Open");
  });

  it("applies styleClass, className and style to the node content element (row 18)", () => {
    const wrapper = mount(UOrganizationChart, {
      props: {
        value: {
          label: "Styled",
          key: "0",
          styleClass: "prime-cls",
          className: "extra-cls",
          style: { color: "rgb(1, 2, 3)" },
        },
      },
    });
    const content = wrapper.find(".u-organization-chart-node-content");
    expect(content.classes()).toContain("prime-cls");
    expect(content.classes()).toContain("extra-cls");
    expect(content.attributes("style")).toContain("color: rgb(1, 2, 3)");
    expect(wrapper.find('[role="treeitem"]').classes()).not.toContain("prime-cls");
  });

  it("supports pt, unstyled, dt and token-driven connectors (rows 21-25)", () => {
    const wrapper = mount(UOrganizationChart, {
      attrs: { id: "org-vue", "data-testid": "org-root" },
      props: {
        value,
        collapsible: true,
        unstyled: true,
        dt: { "connector.height": "32px" },
        pt: {
          root: { "data-pt": "root" },
          node: { "data-pt": "node" },
          nodeContent: { "data-pt": "content" },
          nodeToggleButton: { "data-pt": "toggle" },
          nodeChildren: { "data-pt": "children" },
        },
        ptOptions: { mergeSections: true, mergeProps: true },
      },
    });
    expect(wrapper.attributes("id")).toBe("org-vue");
    expect(wrapper.attributes("data-pt")).toBe("root");
    expect(wrapper.classes()).not.toContain("u-organization-chart");
    expect(wrapper.find('[data-pt="node"]').classes()).not.toContain("u-organization-chart-node");
    expect(wrapper.find('[data-pt="content"]').classes()).not.toContain(
      "u-organization-chart-node-content"
    );
    expect(wrapper.find('[data-pt="toggle"]').exists()).toBe(true);
    expect(wrapper.find('[data-pt="children"]').exists()).toBe(true);

    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.connector.color')");
    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.connector.height')");
    expect(organizationChartStyleModule.css).toContain("dt('organizationchart.gutter')");
  });

  it("treats an undefined collapsedKeys entry as expanded (row 9)", () => {
    const wrapper = mount(UOrganizationChart, {
      props: { value, collapsible: true, collapsedKeys: { "0": undefined } },
    });
    expect(wrapper.find('[role="group"]').attributes("style")).toContain("visibility: inherit");
  });
});
