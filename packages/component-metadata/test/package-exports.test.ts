import { describe, it, expect } from "vitest";
import { validateComponentMetadata } from "@ultimate/component-schema";
import { ALL_COMPONENTS } from "../src/index";

describe("@ultimate/component-metadata package exports", () => {
  it("exports an ALL_COMPONENTS array", () => {
    expect(Array.isArray(ALL_COMPONENTS)).toBe(true);
  });
});

describe("whole-set validation (cross-record checks)", () => {
  it("every record in ALL_COMPONENTS is individually and cross-validated (no duplicate names, no dangling relationships)", () => {
    for (const record of ALL_COMPONENTS) {
      const result = validateComponentMetadata(record, ALL_COMPONENTS);
      expect(
        result.valid,
        `record ${record.name} failed: ${!result.valid ? result.errors.join("; ") : ""}`
      ).toBe(true);
    }
  });

  it("contains the exact proof-set and ticket records, including Fluid, with no extras", () => {
    const names = ALL_COMPONENTS.map((c) => c.name).sort();
    expect(names).toEqual([
      "Accordion",
      "AccordionContent",
      "AccordionHeader",
      "AccordionPanel",
      "AnimateOnScroll",
      "AutoComplete",
      "AutoFocus",
      "Avatar",
      "AvatarGroup",
      "Badge",
      "BlockUI",
      "Breadcrumb",
      "Button",
      "ButtonGroup",
      "Card",
      "Carousel",
      "CascadeSelect",
      "Chart",
      "Checkbox",
      "CheckboxGroup",
      "Chip",
      "ColorPicker",
      "ConfirmDialog",
      "ConfirmPopup",
      "ContextMenu",
      "DataScroller",
      "DataView",
      "DatePicker",
      "DeferredContent",
      "Dialog",
      "Divider",
      "Dock",
      "Drawer",
      "DynamicDialog",
      "Editor",
      "Fieldset",
      "FileUpload",
      "FloatLabel",
      "Fluid",
      "FocusTrap",
      "Galleria",
      "IconField",
      "IftaLabel",
      "Image",
      "ImageCompare",
      "InlineMessage",
      "Inplace",
      "InputChips",
      "InputGroup",
      "InputMask",
      "InputNumber",
      "InputOtp",
      "InputSwitch",
      "InputText",
      "InputTextarea",
      "KeyFilter",
      "Knob",
      "Listbox",
      "MegaMenu",
      "Mention",
      "Menu",
      "Menubar",
      "Message",
      "Messages",
      "MeterGroup",
      "MultiSelect",
      "MultiStateCheckbox",
      "OrderList",
      "OrganizationChart",
      "OverlayBadge",
      "Paginator",
      "Panel",
      "PanelMenu",
      "Password",
      "PickList",
      "Popover",
      "ProgressBar",
      "ProgressSpinner",
      "RadioButton",
      "Rating",
      "Ripple",
      "ScrollPanel",
      "ScrollTop",
      "Scroller",
      "Select",
      "SelectButton",
      "Skeleton",
      "Slider",
      "SpeedDial",
      "SplitButton",
      "Splitter",
      "Stepper",
      "Steps",
      "StyleClass",
      "Table",
      "Tabs",
      "Tag",
      "Terminal",
      "Textarea",
      "TieredMenu",
      "Timeline",
      "Toast",
      "ToggleButton",
      "ToggleSwitch",
      "Toolbar",
      "Tooltip",
      "TriStateCheckbox",
    ]);
  });
});
