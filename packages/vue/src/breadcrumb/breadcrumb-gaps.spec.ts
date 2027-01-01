import { describe, it, expect, vi } from "vitest";
import { h } from "vue";
import { mount } from "@vue/test-utils";
import { UBreadcrumb } from "./index";

/** Phase 4 gap rows for ticket #249 (Vue). Row numbers follow the frozen breadcrumb report. */
describe("UBreadcrumb Phase 4 gap rows (#249)", () => {
  const model = [
    { label: "Category", url: "/category" },
    { label: "Details", url: "/category/details" },
  ];

  it("row 4: forwards target on the home link", () => {
    const wrapper = mount(UBreadcrumb, {
      props: { model, home: { icon: "pi pi-home", url: "/", target: "_self" } },
    });
    expect(wrapper.findAll("a")[0].attributes("target")).toBe("_self");
  });

  it("row 7: marks the item current when item.to matches the location", () => {
    const original = window.location.pathname;
    window.history.pushState({}, "", "/category/details");
    const wrapper = mount(UBreadcrumb, {
      props: {
        model: [
          { label: "Category", to: "/category" },
          { label: "D", to: "/category/details" },
        ],
      },
    });
    const links = wrapper.findAll("a");
    expect(links[1].attributes("aria-current")).toBe("page");
    window.history.pushState({}, "", original);
  });

  it("row 9: the separator glyph is hidden from assistive tech", () => {
    const wrapper = mount(UBreadcrumb, { props: { model } });
    const sep = wrapper.find('[role="separator"]');
    expect(sep.find('[aria-hidden="true"]').exists()).toBe(true);
  });

  it("row 10/11: separator, item and itemicon slots", () => {
    const wrapper = mount(UBreadcrumb, {
      props: {
        model: [
          { label: "A", icon: "pi pi-star", url: "/a" },
          { label: "B", url: "/b" },
        ],
      },
      slots: {
        separator: () => h("b", { class: "slash" }, "/"),
        itemicon: ({ item }: { item: { label: string } }) => h("i", { class: "ico" }, item.label),
      },
    });
    expect(wrapper.findAll('[role="separator"] b.slash').length).toBe(1);
    // PrimeVue renders the itemicon slot for every item, with or without an icon.
    expect(wrapper.findAll("i.ico").length).toBe(2);

    const custom = mount(UBreadcrumb, {
      props: { model },
      slots: {
        item: ({ item, label }: { item: { label: string }; label: string }) =>
          h("em", { class: "custom" }, `${label}:${item.label}`),
      },
    });
    expect(custom.findAll("em.custom").map((e) => e.text())).toEqual([
      "Category:Category",
      "Details:Details",
    ]);
    expect(custom.findAll("a").length).toBe(0);
  });

  it("row 12: a router link resolves the href and navigates through $router.push", async () => {
    const push = vi.fn();
    const wrapper = mount(UBreadcrumb, {
      props: { model: [{ label: "A", to: "/a" }] },
      global: { mocks: { $router: { push } } },
    });
    const a = wrapper.find("a");
    expect(a.attributes("href")).toBe("/a");
    await a.trigger("click");
    expect(push).toHaveBeenCalledWith("/a");
  });

  it("row 12: a named route resolves its href through the router and pushes the object (#346)", async () => {
    const to = { name: "details", params: { id: "7" } };
    const push = vi.fn();
    const resolve = vi.fn(() => ({ href: "/app/details/7" }));
    const wrapper = mount(UBreadcrumb, {
      props: { model: [{ label: "D", to }] },
      global: { mocks: { $router: { push, resolve } } },
    });
    const link = wrapper.find("a");
    expect(link.attributes("href")).toBe("/app/details/7");
    await link.trigger("click");
    expect(resolve).toHaveBeenCalledWith(to);
    expect(push).toHaveBeenCalledWith(to);
  });

  it("row 12: a route the router cannot resolve keeps the # fallback (#346)", () => {
    const resolve = vi.fn(() => {
      throw new Error('No match for {"name":"missing","params":{}}');
    });
    const wrapper = mount(UBreadcrumb, {
      props: { model: [{ label: "D", to: { name: "missing" } }] },
      global: { mocks: { $router: { push: vi.fn(), resolve } } },
    });
    expect(wrapper.find("a").attributes("href")).toBe("#");
  });

  it("row 14: a hidden last item leaves no trailing separator and moves current", () => {
    const original = window.location.pathname;
    window.history.pushState({}, "", "/category");
    const wrapper = mount(UBreadcrumb, {
      props: {
        model: [
          { label: "A", url: "/category" },
          { label: "H", url: "/h", visible: false },
        ],
      },
    });
    expect(wrapper.findAll('[role="separator"]').length).toBe(0);
    expect(wrapper.find("a").attributes("aria-current")).toBe("page");
    window.history.pushState({}, "", original);
  });

  it("row 17: item.class lands on the item li", () => {
    const wrapper = mount(UBreadcrumb, {
      props: { model: [{ label: "A", url: "/a", class: "mine" }] },
    });
    expect(wrapper.find("li").classes()).toContain("mine");
  });

  it("row 18: id and attributes reach the root nav", () => {
    const wrapper = mount(UBreadcrumb, {
      props: { model },
      attrs: { id: "crumbs", "data-x": "1" },
    });
    const nav = wrapper.find("nav");
    expect(nav.attributes("id")).toBe("crumbs");
    expect(nav.attributes("data-x")).toBe("1");
  });

  it("row 19: pt maps sections to rendered elements", () => {
    const wrapper = mount(UBreadcrumb, {
      props: {
        model,
        home: { icon: "pi pi-home", url: "/" },
        pt: {
          root: { "data-t": "root" },
          list: { "data-t": "list" },
          homeItem: { "data-t": "home" },
          item: { "data-t": "item" },
          itemLink: { "data-t": "link" },
          itemIcon: { "data-t": "icon" },
          itemLabel: { "data-t": "label" },
          separator: { "data-t": "sep" },
        },
      },
    });
    const tag = (v: string) => wrapper.findAll(`[data-t="${v}"]`);
    expect(tag("root")[0].element.tagName).toBe("NAV");
    expect(tag("list")[0].element.tagName).toBe("OL");
    expect(tag("home").length).toBe(1);
    expect(tag("item").length).toBe(2);
    expect(tag("link").length).toBe(3);
    expect(tag("icon").length).toBe(1);
    expect(tag("label").length).toBe(2);
    expect(tag("sep").length).toBe(2);
  });

  it("row 20: unstyled drops the component classes", () => {
    const wrapper = mount(UBreadcrumb, { props: { model, unstyled: true } });
    expect(wrapper.find("nav").classes().join(" ")).not.toContain("u-breadcrumb");
  });

  it("row 23: a label may be a function", () => {
    const wrapper = mount(UBreadcrumb, {
      props: { model: [{ label: () => "Dynamic", url: "/d" }] },
    });
    expect(wrapper.find("a").text()).toBe("Dynamic");
  });

  it("row 25: ptOptions.mergeSections false lets the instance pt replace the global one", () => {
    const wrapper = mount(UBreadcrumb, {
      props: { model, pt: { root: { class: "mine" } }, ptOptions: { mergeSections: false } },
    });
    expect(wrapper.find("nav").classes()).toContain("mine");
  });

  it("row 26: dt is accepted as a prop", () => {
    const wrapper = mount(UBreadcrumb, { props: { model, dt: { gap: "9px" } } });
    expect(wrapper.props("dt")).toEqual({ gap: "9px" });
  });
});
