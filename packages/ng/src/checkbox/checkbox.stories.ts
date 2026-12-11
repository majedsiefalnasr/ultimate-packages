import { FormsModule } from "@angular/forms";
import { moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import { UCheckbox } from "./checkbox";

/**
 * Accessibility info source: `packages/component-metadata/src/records/checkbox.ts`
 * (the `CHECKBOX_METADATA` record — one of the shared 8 `component-metadata`
 * records). State coverage below is sourced from
 * `packages/ng/src/checkbox/checkbox.spec.ts`'s existing test cases (binary
 * checked/unchecked, external label, disabled, indeterminate, variant, size
 * and icon).
 */
const meta: Meta<UCheckbox> = {
  title: "Ng/Checkbox",
  component: UCheckbox,
  decorators: [moduleMetadata({ imports: [UCheckbox] })],
};

export default meta;
type Story = StoryObj<UCheckbox>;

const LABELLED_ROW = "display: flex; align-items: center; gap: 0.5rem";

/** Default state — unchecked, no label. */
export const Default: Story = {
  args: {
    binary: true,
  },
};

/** Named by an external `<label for>` through `inputId`. */
export const WithLabel: Story = {
  render: () => ({
    template: `<div style="${LABELLED_ROW}"><u-checkbox inputId="terms" binary /><label for="terms">Accept terms</label></div>`,
  }),
};

/** Disabled state, per checkbox.spec.ts's "disables the native input" test. */
export const Disabled: Story = {
  render: () => ({
    template: `<div style="${LABELLED_ROW}"><u-checkbox inputId="terms" binary disabled /><label for="terms">Accept terms</label></div>`,
  }),
};

/** The mixed state, cleared by the first change. */
export const Indeterminate: Story = {
  args: {
    binary: true,
    indeterminate: true,
    ariaLabel: "Select all",
  },
};

/** Filled variant. */
export const Filled: Story = {
  args: {
    binary: true,
    variant: "filled",
    ariaLabel: "Filled",
  },
};

/** Small, default and large sizes. */
export const Sizes: Story = {
  render: () => ({
    template: `
      <u-checkbox binary size="small" ariaLabel="Small" />
      <u-checkbox binary ariaLabel="Default" />
      <u-checkbox binary size="large" ariaLabel="Large" />
    `,
  }),
};

/** One array value shared by several checkboxes. */
export const ArrayValue: Story = {
  render: () => ({
    props: { selected: ["cheese"] },
    template: `
      <div style="${LABELLED_ROW}">
        <u-checkbox inputId="cheese" value="cheese" [ngModel]="selected" (ngModelChange)="selected = $event" />
        <label for="cheese">Cheese</label>
        <u-checkbox inputId="olives" value="olives" [ngModel]="selected" (ngModelChange)="selected = $event" />
        <label for="olives">Olives</label>
      </div>
    `,
    moduleMetadata: { imports: [FormsModule] },
  }),
};

/** A custom checked icon through the `#icon` template. */
export const IconTemplate: Story = {
  render: () => ({
    template: `
      <u-checkbox binary ariaLabel="Favourite">
        <ng-template #icon let-checked="checked" let-class="class">
          <span [class]="class" aria-hidden="true">{{ checked ? "★" : "" }}</span>
        </ng-template>
      </u-checkbox>
    `,
  }),
};
