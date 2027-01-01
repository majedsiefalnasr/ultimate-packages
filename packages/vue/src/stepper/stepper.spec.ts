import { describe, it, expect, vi } from "vitest";
import { mount, type VueWrapper } from "@vue/test-utils";
import { nextTick } from "vue";
import { stepperStyleModule } from "./stepper-style";
import { UStepper, UStepList, UStep, UStepPanels, UStepPanel, UStepItem } from "./index";

function mountStepper(linear = false) {
  return mount({
    components: { UStepper, UStepList, UStep, UStepPanels, UStepPanel },
    data() {
      return { linear };
    },
    template: `
      <UStepper :value="1" :linear="linear">
        <UStepList>
          <UStep :value="1">One</UStep>
          <UStep :value="2">Two</UStep>
          <UStep :value="3">Three</UStep>
        </UStepList>
        <UStepPanels>
          <UStepPanel :value="1" v-slot="{ activateCallback }">
            Panel One
            <button type="button" @click="activateCallback(2)">Next</button>
          </UStepPanel>
          <UStepPanel :value="2">Panel Two</UStepPanel>
          <UStepPanel :value="3">Panel Three</UStepPanel>
        </UStepPanels>
      </UStepper>
    `,
  });
}

describe("Stepper family (UStepper/UStepList/UStep/UStepPanels/UStepPanel)", () => {
  it("renders all steps and panels, only the active panel visible", () => {
    const wrapper = mountStepper();
    expect(wrapper.findAll('[role="tab"]').length).toBe(3);
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[0].isVisible()).toBe(true);
    expect(panels[1].isVisible()).toBe(false);
    expect(panels[2].isVisible()).toBe(false);
  });

  it("marks the active step with aria-current and data-u-active", () => {
    const wrapper = mountStepper();
    const steps = wrapper.findAll('[role="presentation"]');
    expect(steps[0].attributes("aria-current")).toBe("step");
    expect(steps[0].attributes("data-u-active")).toBe("true");
    expect(steps[1].attributes("aria-current")).toBeUndefined();
  });

  it("clicking a step header activates it and its matching panel (non-linear)", async () => {
    const wrapper = mountStepper(false);
    const headers = wrapper.findAll(".u-step-header");
    await headers[2].trigger("click");
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[2].isVisible()).toBe(true);
  });

  it("in linear mode, non-active step headers are disabled — clicking ahead does not activate", async () => {
    const wrapper = mountStepper(true);
    const headers = wrapper.findAll(".u-step-header");
    expect((headers[2].element as HTMLButtonElement).disabled).toBe(true);
    await headers[2].trigger("click");
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[0].isVisible()).toBe(true);
    expect(panels[2].isVisible()).toBe(false);
  });

  it("a panel's own Next button (activateCallback scoped-slot prop) progresses the active step", async () => {
    const wrapper = mountStepper(true);
    const nextButton = wrapper.findAll("button").find((b) => b.text() === "Next");
    await nextButton?.trigger("click");
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[0].isVisible()).toBe(false);
    expect(panels[1].isVisible()).toBe(true);
  });

  it("in linear mode, once advanced, the newly-active step's header becomes enabled", async () => {
    const wrapper = mountStepper(true);
    const nextButton = wrapper.findAll("button").find((b) => b.text() === "Next");
    await nextButton?.trigger("click");
    const headers = wrapper.findAll(".u-step-header");
    expect((headers[1].element as HTMLButtonElement).disabled).toBe(false);
    expect((headers[0].element as HTMLButtonElement).disabled).toBe(true);
  });
});

describe("UStepPanel vertical separator (GAP-063)", () => {
  function mountVertical(count = 3) {
    return mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      data() {
        return { count };
      },
      template: `
        <UStepper :value="1">
          <UStepItem v-for="n in count" :key="n" :value="n">
            <UStep :value="n">Step {{ n }}</UStep>
            <UStepPanel :value="n">Content {{ n }}</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
  }

  const sepCounts = (w: ReturnType<typeof mountVertical>) =>
    w.findAll('[role="tabpanel"]').map((p) => p.findAll(".u-stepper-separator").length);

  it("renders separators in all but the last vertical panel, inside the content wrapper before the content", async () => {
    const wrapper = mountVertical(3);
    await nextTick();
    expect(sepCounts(wrapper)).toEqual([1, 1, 0]);
    const wrapperEl = wrapper.find('[role="tabpanel"] .u-step-panel-content-wrapper');
    expect(wrapperEl.exists()).toBe(true);
    const kids = Array.from(wrapperEl.element.children);
    expect(kids[0].classList.contains("u-stepper-separator")).toBe(true);
    expect(kids[1].classList.contains("u-step-panel-content")).toBe(true);
    expect(kids[1].textContent).toContain("Content 1");
  });

  it("forwards a value set only on UStepItem to its step and panel", async () => {
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem :value="1">
            <UStep>One</UStep>
            <UStepPanel>Panel One</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
    await nextTick();
    const header = wrapper.get('[role="tab"]');
    const panel = wrapper.get('[role="tabpanel"]');
    expect(header.attributes("id")).toMatch(/_step_1$/);
    expect(panel.attributes("aria-labelledby")).toBe(header.attributes("id"));
    expect(header.attributes("aria-controls")).toBe(panel.attributes("id"));
    expect(panel.isVisible()).toBe(true);
    expect(panel.text()).toContain("Panel One");
  });

  it("passes context.active to panel pt functions", async () => {
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem :value="1">
            <UStep>One</UStep>
            <UStepPanel :pt="{ content: ({ context }) => ({ 'data-ctx': String(context.active) }) }">Panel One</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
    await nextTick();
    expect(wrapper.find('[data-ctx="true"]').exists()).toBe(true);
  });

  it("a nested stepper keeps its own step values, not the outer item's", async () => {
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem :value="1">
            <UStepper :value="2">
              <UStep :value="2">Inner</UStep>
              <UStepPanel :value="2">Inner panel</UStepPanel>
            </UStepper>
          </UStepItem>
        </UStepper>
      `,
    });
    await nextTick();
    const header = wrapper.get('[role="tab"]');
    expect(header.attributes("id")).toMatch(/_step_2$/);
    expect(wrapper.find('[role="tabpanel"]').isVisible()).toBe(true);
  });

  it("updates separator visibility when items are added or removed", async () => {
    const wrapper = mountVertical(3);
    await nextTick();
    (wrapper.vm as unknown as { count: number }).count = 4;
    await nextTick();
    await nextTick();
    expect(sepCounts(wrapper)).toEqual([1, 1, 1, 0]);
    (wrapper.vm as unknown as { count: number }).count = 2;
    await nextTick();
    await nextTick();
    expect(sepCounts(wrapper)).toEqual([1, 0]);
  });

  it("keeps v-show on the panel root in vertical mode", () => {
    const wrapper = mountVertical(3);
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[0].isVisible()).toBe(true);
    expect(panels[1].isVisible()).toBe(false);
  });

  it("horizontal mode renders no panel separators and no content wrapper", async () => {
    const wrapper = mountStepper();
    await nextTick();
    expect(wrapper.findAll('[role="tabpanel"] .u-stepper-separator').length).toBe(0);
    expect(wrapper.find(".u-step-panel-content-wrapper").exists()).toBe(false);
    expect(wrapper.find('[role="tabpanel"]').html()).toContain("Panel One");
  });
});

describe("Stepper vertical StepItem layout CSS (GAP-063)", () => {
  const css = stepperStyleModule.css as string;
  const rule = (selector: string) => {
    const m = css.match(
      new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "m")
    );
    return m
      ? m[1]
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => `${d};`)
          .join(" ")
      : null;
  };

  it("lays the step item out as a column, active item growing", () => {
    expect(rule(".u-step-item")).toBe("display: flex; flex-direction: column; flex: initial;");
    expect(rule(".u-step-item.u-step-item-active")).toBe("flex: 1 1 auto;");
  });

  it("keeps the vertical step header left-aligned without touching the global .u-step rule", () => {
    // G3-C1 (upstream group 21): the vertical override is `flex: initial` only; the header's
    // left alignment is asserted in the browser (G3-C1 e2e Stepper layout test, Spec §17).
    expect(rule(".u-step-item .u-step")).toBe("flex: initial;");
    expect(rule(".u-step")).toContain("align-items: center;");
  });

  it("makes the panel a grid, offsets content, handles RTL and last-item padding", () => {
    expect(rule(".u-step-item .u-step-panel")).toBe("display: grid; grid-template-rows: 1fr;");
    expect(rule(".u-step-item .u-step-panel-content")).toBe(
      "width: 100%; padding: dt('stepper.steppanel.padding'); margin-inline-start: 1rem;"
    );
    expect(rule(".u-step-item .u-stepper-separator:dir(rtl)")).toBe(
      "left: calc(-9 * dt('stepper.separator.size'));"
    );
    expect(rule(".u-step-item:last-of-type .u-step-panel")).toBe(
      "padding-inline-start: dt('stepper.step.number.size');"
    );
  });

  it("keeps inactive vertical panels hidden although the grid rule sets display", async () => {
    // G3-C1 drops the old `[data-u-hidden]` rule (Spec §6.4): v-show hides inactive panels
    // with an inline `display: none`, which no stylesheet rule (incl. the grid rule) overrides.
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem v-for="n in 3" :key="n" :value="n">
            <UStep :value="n">Step {{ n }}</UStep>
            <UStepPanel :value="n">Content {{ n }}</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
    await nextTick();
    expect(rule(".u-step-item .u-step-panel")).toContain("display: grid;");
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels).toHaveLength(3);
    expect((panels[0].element as HTMLElement).style.display).toBe("");
    expect((panels[1].element as HTMLElement).style.display).toBe("none");
    expect((panels[2].element as HTMLElement).style.display).toBe("none");
  });
});

describe("UStep horizontal separators (GAP-077)", () => {
  function mountHorizontal(count = 3) {
    return mount({
      components: { UStepper, UStepList, UStep },
      data() {
        return { count };
      },
      template: `
        <UStepper :value="1">
          <UStepList>
            <UStep v-for="n in count" :key="n" :value="n">Step {{ n }}</UStep>
          </UStepList>
        </UStepper>
      `,
    });
  }

  const stepSepCounts = (w: VueWrapper) =>
    w.findAll("[data-u-step]").map((s) => s.findAll(".u-stepper-separator").length);

  it("renders a separator after every step header except the last", async () => {
    const wrapper = mountHorizontal(3);
    await nextTick();
    expect(stepSepCounts(wrapper)).toEqual([1, 1, 0]);
    const firstStep = wrapper.find("[data-u-step]").element;
    const kids = Array.from(firstStep.children);
    expect(kids[0].classList.contains("u-step-header")).toBe(true);
    expect(kids[1].classList.contains("u-stepper-separator")).toBe(true);
  });

  it("renders no separator for a single step", async () => {
    const wrapper = mountHorizontal(1);
    await nextTick();
    expect(stepSepCounts(wrapper)).toEqual([0]);
  });

  it("moves the separator-less position when steps are added or removed", async () => {
    const wrapper = mountHorizontal(3);
    await nextTick();
    (wrapper.vm as unknown as { count: number }).count = 4;
    await nextTick();
    await nextTick();
    expect(stepSepCounts(wrapper)).toEqual([1, 1, 1, 0]);
    (wrapper.vm as unknown as { count: number }).count = 2;
    await nextTick();
    await nextTick();
    expect(stepSepCounts(wrapper)).toEqual([1, 0]);
  });

  it("renders no step-header separator for vertical steps (StepItem layout)", async () => {
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem v-for="n in 3" :key="n" :value="n">
            <UStep :value="n">Step {{ n }}</UStep>
            <UStepPanel :value="n">Content {{ n }}</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
    await nextTick();
    expect(stepSepCounts(wrapper)).toEqual([0, 0, 0]);
  });
});

describe("Stepper horizontal layout CSS (GAP-077)", () => {
  const css = stepperStyleModule.css as string;
  const rule = (selector: string) => {
    const m = css.match(
      new RegExp(`^${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "m")
    );
    return m
      ? m[1]
          .split(";")
          .map((d) => d.trim())
          .filter(Boolean)
          .map((d) => `${d};`)
          .join(" ")
      : null;
  };

  it("spaces steps across a centred list row", () => {
    expect(rule(".u-step-list")).toBe(
      "position: relative; display: flex; justify-content: space-between; align-items: center; margin: 0; padding: 0; list-style-type: none; overflow-x: auto;"
    );
  });

  it("lays horizontal steps out as growing rows, last step not growing", () => {
    // G3-C1 (upstream groups 2-3): `.u-step` itself is the growing flex row (no column
    // override any more), and the last step does not grow.
    expect(rule(".u-step")).toContain("display: flex;");
    expect(rule(".u-step")).toContain("flex: 1 1 auto;");
    expect(rule(".u-step")).not.toContain("flex-direction: column");
    expect(rule(".u-step:last-of-type")).toBe("flex: initial;");
  });

  it("pins the global .u-step rule and the vertical override", () => {
    expect(rule(".u-step")).toBe(
      "position: relative; display: flex; flex: 1 1 auto; align-items: center; gap: dt('stepper.step.gap'); padding: dt('stepper.step.padding');"
    );
    expect(rule(".u-step-item .u-step")).toBe("flex: initial;");
  });
});

describe("Stepper family — Phase 4 gap rows (#271)", () => {
  function mountVertical(extra: Record<string, unknown> = {}) {
    return mount(
      {
        components: { UStepper, UStepItem, UStep, UStepPanel },
        data() {
          return {
            value: 1,
            unstyled: false,
            stepPt: {
              root: { "data-step": "1" },
              header: ({ context }: { context: { active: boolean } }) => ({
                "data-header": String(context.active),
              }),
              number: { "data-number": "1" },
              title: { "data-title": "1" },
            },
            panelPt: {
              root: { "data-panel": "1" },
              contentWrapper: { "data-wrapper": "1" },
              content: { "data-content": "1" },
            },
            ...extra,
          };
        },
        template: `
          <UStepper v-model:value="value" :unstyled="unstyled" :pt="{ root: { 'data-root': '1' }, separator: { 'data-separator': '1' } }">
            <UStepItem v-for="step in [1, 2]" :key="step" :value="step" :pt="{ root: { 'data-item': '1' } }">
              <UStep :value="step" :pt="stepPt">Title</UStep>
              <UStepPanel :value="step" :pt="panelPt">Panel {{ step }}</UStepPanel>
            </UStepItem>
          </UStepper>
        `,
      },
      { attachTo: document.body }
    );
  }

  it("links each header tab and its panel", async () => {
    const wrapper = mountVertical();
    await nextTick();
    const headers = wrapper.findAll('[role="tab"]');
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(headers).toHaveLength(2);
    headers.forEach((header, i) => {
      expect(header.attributes("id")).toMatch(/_step_/);
      expect(header.attributes("aria-controls")).toBe(panels[i].attributes("id"));
      expect(panels[i].attributes("aria-labelledby")).toBe(header.attributes("id"));
    });
    wrapper.unmount();
  });

  it("links string and number values without ambiguous ID references", async () => {
    const wrapper = mount({
      components: { UStepper, UStepList, UStep, UStepPanels, UStepPanel },
      data: () => ({ values: [1, "1", "first step", "first%20step"] }),
      template: `
        <UStepper :value="1" :pt="{ separator: { 'data-sep': 'yes' } }">
          <UStepList><UStep v-for="v in values" :key="v" :value="v">Title</UStep></UStepList>
          <UStepPanels><UStepPanel v-for="v in values" :key="v" :value="v">Panel</UStepPanel></UStepPanels>
        </UStepper>`,
    });
    await nextTick();
    const tabs = wrapper.findAll('[role="tab"]');
    const panels = wrapper.findAll('[role="tabpanel"]');
    const ids = [...tabs, ...panels].map((node) => node.attributes("id"));
    expect(new Set(ids).size).toBe(8);
    for (const id of ids) expect(id).toMatch(/^\S+$/);
    tabs.forEach((tab, i) => {
      expect(tab.attributes("aria-controls")).toBe(panels[i].attributes("id"));
      expect(panels[i].attributes("aria-labelledby")).toBe(tab.attributes("id"));
    });
    expect(wrapper.findAll('[data-sep="yes"]')).toHaveLength(3);
    wrapper.unmount();
  });

  it("keeps unbound horizontal steps inactive without dangling ID references", () => {
    const wrapper = mount({
      components: { UStepper, UStepList, UStep, UStepPanels, UStepPanel },
      template: `<UStepper><UStepList><UStep>A</UStep><UStep>B</UStep></UStepList>
        <UStepPanels><UStepPanel>A</UStepPanel><UStepPanel>B</UStepPanel></UStepPanels></UStepper>`,
    });
    expect(
      wrapper.findAll('[role="tab"][id], [role="tabpanel"][id], [aria-controls], [aria-labelledby]')
    ).toHaveLength(0);
    expect(wrapper.findAll('[role="tab"]:disabled')).toHaveLength(2);
    for (const panel of wrapper.findAll('[role="tabpanel"]')) expect(panel.isVisible()).toBe(false);
    wrapper.unmount();
  });

  it("two steppers in one app do not share ids", () => {
    // useId() is unique per app, so both steppers must live in the same app root.
    const wrapper = mount({
      components: { UStepper, UStepList, UStep, UStepPanels, UStepPanel },
      template: `
        <div>
          <UStepper :value="1"><UStepList><UStep :value="1">A</UStep></UStepList>
            <UStepPanels><UStepPanel :value="1">A</UStepPanel></UStepPanels></UStepper>
          <UStepper :value="1"><UStepList><UStep :value="1">B</UStep></UStepList>
            <UStepPanels><UStepPanel :value="1">B</UStepPanel></UStepPanels></UStepper>
        </div>
      `,
    });
    const ids = wrapper.findAll('[role="tab"]').map((t) => t.attributes("id"));
    expect(ids).toHaveLength(2);
    expect(ids[0]).not.toBe(ids[1]);
    wrapper.unmount();
  });

  it("a collapsing vertical panel ends up hidden", async () => {
    const wrapper = mountVertical();
    const panels = wrapper.findAll('[role="tabpanel"]');
    await wrapper.findAll('[role="tab"]')[1].trigger("click");
    expect(panels[1].isVisible()).toBe(true);
    await vi.waitFor(() => expect(panels[0].isVisible()).toBe(false));
    wrapper.unmount();
  });

  it("applies pt to every section with the step context", async () => {
    const wrapper = mountVertical();
    await nextTick();
    for (const name of [
      "root",
      "item",
      "step",
      "number",
      "title",
      "panel",
      "wrapper",
      "content",
      "separator",
    ]) {
      expect(wrapper.find(`[data-${name}]`).exists(), name).toBe(true);
    }
    expect(wrapper.findAll("[data-header]").map((h) => h.attributes("data-header"))).toEqual([
      "true",
      "false",
    ]);
    wrapper.unmount();
  });

  it("applies the custom ptOptions merger to the root", () => {
    const wrapper = mount(UStepper, {
      props: { ptOptions: { mergeProps: () => ({ "data-merged": "yes" }) } },
    });
    expect(wrapper.attributes("data-merged")).toBe("yes");
    wrapper.unmount();
  });

  it("unstyled drops the component classes", () => {
    const wrapper = mountVertical({ unstyled: true });
    expect(wrapper.find("[data-root]").classes()).not.toContain("u-stepper");
    wrapper.unmount();
  });

  it("unstyled vertical panel skips motion hooks and hides immediately", async () => {
    const wrapper = mount({
      components: { UStepper, UStepItem, UStep, UStepPanel },
      template: `
        <UStepper :value="1">
          <UStepItem :value="1">
            <UStep>One</UStep>
            <UStepPanel :unstyled="true">Panel One</UStepPanel>
          </UStepItem>
          <UStepItem :value="2">
            <UStep>Two</UStep>
            <UStepPanel :unstyled="true">Panel Two</UStepPanel>
          </UStepItem>
        </UStepper>
      `,
    });
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels[0].classes()).not.toContain("u-step-panel");
    await wrapper.findAll('[role="tab"]')[1].trigger("click");
    expect(panels[1].isVisible()).toBe(true);
    expect(panels[0].isVisible()).toBe(false);
    wrapper.unmount();
  });

  it("scopes a per-instance dt to the root and removes the style on unmount", () => {
    const wrapper = mount(UStepper, {
      props: { dt: { transitionDuration: "1.25s" } },
      attachTo: document.body,
    });
    const scoped = () =>
      Array.from(document.head.querySelectorAll("style")).some((style) =>
        style.textContent?.includes("1.25s")
      );
    expect(scoped()).toBe(true);
    wrapper.unmount();
    expect(scoped()).toBe(false);
  });
});
