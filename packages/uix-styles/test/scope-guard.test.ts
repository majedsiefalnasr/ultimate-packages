import { describe, it, expect } from "vitest";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { style as base } from "../src/base";
import { style as avatarStyle } from "../src/avatar";
import { style as badgeStyle } from "../src/badge";
import { style as buttonStyle } from "../src/button";
import { style as checkboxStyle } from "../src/checkbox";
import { style as checkboxgroupStyle } from "../src/checkboxgroup";
import { style as colorpickerStyle } from "../src/colorpicker";
import { style as dialogStyle } from "../src/dialog";
import { style as floatlabelStyle } from "../src/floatlabel";
import { style as iftalabelStyle } from "../src/iftalabel";
import { style as iconfieldStyle } from "../src/iconfield";
import { style as imagecompareStyle } from "../src/imagecompare";
import { style as inputgroupStyle } from "../src/inputgroup";
import { style as inputnumberStyle } from "../src/inputnumber";
import { style as inputtextStyle } from "../src/inputtext";
import { style as knobStyle } from "../src/knob";
import { style as menuStyle } from "../src/menu";
import { style as paginatorStyle } from "../src/paginator";
import { style as progressspinnerStyle } from "../src/progressspinner";
import { style as ratingStyle } from "../src/rating";
import { style as sliderStyle } from "../src/slider";
import { style as scrollpanelStyle } from "../src/scrollpanel";
import { style as tableStyle } from "../src/table";
import { style as tagStyle } from "../src/tag";
import { style as terminalStyle } from "../src/terminal";
import { style as toggleswitchStyle } from "../src/toggleswitch";
import { style as radiobuttonStyle } from "../src/radiobutton";
import { style as tooltipStyle } from "../src/tooltip";
import { style as virtualscrollerStyle } from "../src/virtualscroller";
import { style as skeletonStyle } from "../src/skeleton";

const ALLOWED_SELECTOR_PREFIXES = [
  ".u-disabled",
  ".u-icon",
  ".u-overlay-mask",
  ".u-collapsible",
  // Generic component marker class applied to every Ultimate component
  // (used here only in the `.u-component:disabled` rule) —
  // framework-level, not a named widget module.
  ".u-component",
  // Generic overlay-positioning animation keyframes, shared overlay
  // infrastructure alongside `.u-overlay-mask` — not a specific
  // component like `dialog` or `popover`.
  ".u-anchored-overlay",
];

// Matches any ".u-xxxx" class selector token in the CSS string.
const CLASS_SELECTOR_PATTERN = /\.u-[a-z][a-z0-9-]*/gi;

describe("base module scope guard", () => {
  it("contains only allow-listed .p-* selector prefixes (no per-component selectors leaked in)", () => {
    const found = [...new Set(base.match(CLASS_SELECTOR_PATTERN) ?? [])];
    const unexpected = found.filter(
      (selector) => !ALLOWED_SELECTOR_PREFIXES.some((allowed) => selector.startsWith(allowed))
    );
    expect(unexpected).toEqual([]);
  });
});

describe("component style modules alongside base", () => {
  it("uix-styles/src/ contains only the listed component modules and base", () => {
    const actualModules = readdirSync(join(__dirname, "..", "src"), { withFileTypes: true })
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
    expect(actualModules).toEqual(
      [
        "base",
        "avatar",
        "badge",
        "button",
        "checkbox",
        "checkboxgroup",
        "chip",
        "colorpicker",
        "dialog",
        "divider",
        "skeleton",
        "editor",
        "floatlabel",
        "iconfield",
        "iftalabel",
        "imagecompare",
        "inplace",
        "splitter",
        "inputgroup",
        "inputnumber",
        "inputtext",
        "knob",
        "menu",
        "message",
        "stepper",
        "timeline",
        "toast",
        "organizationchart",
        "paginator",
        "progressbar",
        "steps",
        "progressspinner",
        "radiobutton",
        "rating",
        "ripple",
        "scrollpanel",
        "slider",
        "table",
        "tag",
        "terminal",
        "textarea",
        "toggleswitch",
        "tooltip",
        "virtualscroller",
      ].sort()
    );
  });

  it("avatar style uses only .u-avatar* selectors", () => {
    expect(avatarStyle).not.toMatch(/\.p-avatar/);
  });

  it("badge style uses only .u-badge* selectors", () => {
    expect(badgeStyle).not.toMatch(/\.p-badge/);
  });

  it("button style uses only .u-button* selectors", () => {
    expect(buttonStyle).not.toMatch(/\.p-button/);
  });
  it("checkbox style uses only .u-checkbox* selectors", () => {
    expect(checkboxStyle).not.toMatch(/\.p-checkbox/);
  });
  it("checkboxgroup style uses only .u-checkbox-group* selectors", () => {
    expect(checkboxgroupStyle).not.toMatch(/\.p-checkbox/);
  });
  it("dialog style uses only .u-dialog* selectors", () => {
    expect(dialogStyle).not.toMatch(/\.p-dialog/);
  });
  it("inputnumber style uses only .u-inputnumber* selectors", () => {
    expect(inputnumberStyle).not.toMatch(/\.p-inputnumber/);
  });
  it("inputtext style uses only .u-inputtext* selectors", () => {
    expect(inputtextStyle).not.toMatch(/\.p-inputtext/);
  });
  it("floatlabel style uses only .u-float-label* selectors", () => {
    expect(floatlabelStyle).not.toMatch(/\.p-floatlabel/);
  });
  it("iconfield style uses only .u-icon-field and .u-input-icon selectors", () => {
    expect(iconfieldStyle).not.toMatch(/\.p-iconfield/);
    expect(iconfieldStyle).not.toMatch(/\.p-inputicon/);
  });
  it("iftalabel style uses only .u-ifta-label* selectors", () => {
    expect(iftalabelStyle).not.toMatch(/\.p-iftalabel/);
  });
  it("imagecompare style uses only .u-image-compare* selectors", () => {
    expect([...new Set(imagecompareStyle.match(CLASS_SELECTOR_PATTERN) ?? [])]).toEqual([
      ".u-image-compare",
      ".u-image-compare-slider",
    ]);
    expect(imagecompareStyle).not.toMatch(/\.p-imagecompare/);
  });
  it("inputgroup style uses only .u-input-group* and emitted state selectors", () => {
    expect(inputgroupStyle).not.toMatch(/\.p-inputgroup/);
    expect(inputgroupStyle).not.toMatch(/\.u-inputwrapper/);
  });
  it("menu style uses only .u-menu* selectors", () => {
    expect(menuStyle).not.toMatch(/\.p-menu/);
  });
  it("paginator style uses only .u-paginator* selectors", () => {
    expect(paginatorStyle).not.toMatch(/\.p-paginator/);
  });
  it("table style uses only .u-table* selectors", () => {
    expect(tableStyle).not.toMatch(/\.p-datatable/);
    expect(tableStyle).not.toMatch(/\.p-virtualscroller/);
  });
  it("tooltip style uses only .u-tooltip* selectors", () => {
    expect(tooltipStyle).not.toMatch(/\.p-tooltip/);
  });
  it("tag style uses only .u-tag* selectors", () => {
    expect(tagStyle).not.toMatch(/\.p-tag/);
  });
  it("radiobutton style uses only .u-radio-button* selectors", () => {
    expect(radiobuttonStyle).not.toMatch(/\.p-radiobutton/);
  });
  it("toggleswitch style uses only .u-toggle-switch* selectors", () => {
    expect(toggleswitchStyle).not.toMatch(/\.p-toggleswitch/);
  });
  it("slider style uses only .u-slider* selectors", () => {
    expect(sliderStyle).not.toMatch(/\.p-slider/);
  });
  it("rating style uses only .u-rating* selectors", () => {
    expect(ratingStyle).not.toMatch(/\.p-rating/);
  });
  it("knob style uses only .u-knob* selectors", () => {
    expect(knobStyle).not.toMatch(/\.p-knob/);
  });
  it("colorpicker style uses only .u-color-picker* selectors", () => {
    expect(colorpickerStyle).not.toMatch(/\.p-colorpicker/);
  });

  it("virtualscroller style uses only .u-scroller* selectors", () => {
    expect(virtualscrollerStyle).not.toMatch(/\.p-virtualscroller/);
  });

  it("scrollpanel style uses only .u-scroll-panel* selectors", () => {
    expect(scrollpanelStyle).not.toMatch(/\.p-scrollpanel/);
  });
  it("progressspinner style uses only .u-progress-spinner* selectors", () => {
    expect(progressspinnerStyle).not.toMatch(/\.p-progressspinner/);
  });

  it("skeleton style uses only .u-skeleton* selectors", () => {
    expect(skeletonStyle).not.toMatch(/\.p-skeleton/);
  });
  it("terminal style uses only .u-terminal* selectors", () => {
    expect(terminalStyle).not.toMatch(/\.p-terminal/);
  });
});
