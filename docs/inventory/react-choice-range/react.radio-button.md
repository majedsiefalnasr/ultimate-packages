# React URadioButton

ID: react.radio-button

Framework: react; availability: public

## Authored interpretation

Controlled native radio input with a ref handle, accessible names, focus and blur callbacks, pass-through and a change event that reports the negation of its checked prop.

## Framework surface

URadioButton is a React.forwardRef component whose ref is URadioButtonHandle {focus(), getElement(): HTMLDivElement | null, getInput(): HTMLInputElement | null}, exported as a type from index.ts. URadioButtonProps extends React.HTMLAttributes<HTMLDivElement> minus onChange, onFocus, onBlur and children, requires checked:boolean and adds value:unknown, onChange, onFocus and onBlur (React.FocusEvent<HTMLInputElement>), disabled, readOnly, required, invalid, variant (outlined or filled; there is no global input style), name, id, inputId, inputRef:React.Ref<HTMLInputElement>, tabIndex, autoFocus, className, unstyled, pt and ptOptions. useComponentBase({componentName: 'radiobutton', styleModule, unstyled}) supplies cx, and createPassThrough('radiobutton') supplies ptm for the root, input, box and icon sections with a {checked, disabled} context, merged through useMergeProps; ptOptions stays partial (ADR-080). The handle is created with useImperativeHandle; inputRef (function or object) is still merged by setInputRef, which stores the node in internalInputRef.current and forwards it. Props starting with aria- go on the native input and every other prop not destructured goes on the root div. Root: class from cx('root', {checked, disabled, invalid, filled}) plus className, id, data-p-checked and data-p-disabled. Input: type=radio, id=inputId, class cx('input'), name, checked, disabled, readOnly, required, tabIndex, autoFocus, aria-invalid when invalid, onChange, onFocus and onBlur; a box div with an icon div follows. There is no value attribute on the input. handleChange returns early when disabled, readOnly or no onChange is set; otherwise it calls onChange with {originalEvent, value, checked: nextChecked, target: {type 'radio', name, id, value, checked}} where nextChecked is !checked, and it never flips internal state, so the caller owns the state and radios sharing a name are grouped by that state (no registry, ADR-107). There is no binary option (checked is already a boolean) and no tooltip prop; compose with UTooltip (ADR-107). CSS: radioButtonStyleModule imports @ultimate/uix-styles/radiobutton and registers under the Aura radiobutton key; classes root u-radio-button u-component with u-radio-button-checked, p-disabled, p-invalid and p-variant-filled, and box, input and icon classes; there is no size prop. Root @ultimate/react re-exports URadioButton, URadioButtonProps, URadioButtonChangeEvent and URadioButtonHandle, also exposed via @ultimate/react/radio-button. Metadata: RADIO_BUTTON_METADATA.

## Public exports

@ultimate/react#URadioButton
@ultimate/react/radio-button#URadioButton
@ultimate/react#URadioButtonProps
@ultimate/react/radio-button#URadioButtonProps
@ultimate/react#URadioButtonChangeEvent
@ultimate/react/radio-button#URadioButtonChangeEvent
@ultimate/react#URadioButtonHandle
@ultimate/react/radio-button#URadioButtonHandle

## Owned source and evidence

packages/react/src/radio-button/index.ts
packages/react/src/radio-button/radio-button.tsx
packages/react/src/radio-button/radio-button-style.ts

```text
packages/react/src/radio-button/index.ts: export { URadioButton } from
packages/react/src/radio-button/radio-button.tsx: export interface URadioButtonChangeEvent
packages/react/src/radio-button/radio-button.tsx: const nextChecked = !checked;
packages/react/src/radio-button/radio-button.tsx: internalInputRef.current = node;
packages/react/src/radio-button/radio-button-style.ts: export const radioButtonStyleModule
packages/react/src/radio-button/index.ts: URadioButtonHandle,
packages/react/src/radio-button/radio-button.tsx: export const URadioButton = React.forwardRef<URadioButtonHandle, URadioButtonProps>(
packages/react/src/radio-button/radio-button.tsx: export interface URadioButtonHandle
packages/react/src/radio-button/radio-button.tsx: React.useImperativeHandle(ref, () => ({
packages/react/src/radio-button/radio-button.tsx: createPassThrough("radiobutton", {
packages/react/src/radio-button/radio-button.tsx: componentName: "radiobutton",
packages/themes/src/presets/aura/index.ts:     radiobutton:
packages/react/src/index.ts: export * from "./radio-button";
packages/react/package.json: "./radio-button": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.react.radio-button → [react.radio-button](react.radio-button.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.uix-styles.radiobutton (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Component, declared props and shared style module exist in source with a colocated spec; source inspection is not a passing test."
  },
  {
    "state": "verified",
    "behavior": "The scoped React choice-range run passed (11 files, 204 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/checkbox/ src/radio-button/ src/toggle-button/ src/input-switch/ src/select-button/ src/multi-state-checkbox/ src/tri-state-checkbox/ src/rating/ src/slider/ src/knob/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 11 passed (11)\nTests 204 passed (204)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-choice-range/product-run.json"
  },
  {
    "state": "ci-enforced",
    "behavior": "Configured non-docs CI Test step runs root pnpm run test, recursively invoking the @ultimate/react test script (vitest run). This is workflow configuration evidence only, not a successful CI execution or branch-protection claim. Scoped inventory Node tests are not included in test:scripts (provenance-only glob); inventory tests run in a separate ci.yml step (node --test scripts/inventory/*.test.mjs).",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "Conditional on classification scope != docs and !cancelled(); upstream steps/dependencies can prevent assertions. No remote CI observed."
  }
]
```
