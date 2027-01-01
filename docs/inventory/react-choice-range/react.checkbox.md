# React UCheckbox

ID: react.checkbox

Framework: react; availability: public

## Authored interpretation

Controlled native checkbox with true/false value mapping, a change event object, an invalid state, a custom icon and pass-through.

## Framework surface

UCheckbox is a React.forwardRef component whose ref exposes UCheckboxHandle {focus(), getElement(), getInput()}. UCheckboxProps extends the div HTML attributes without onChange, onFocus, onBlur and children, requires checked:unknown and adds trueValue (default true), falseValue (default false), onChange, onFocus, onBlur, disabled, readOnly, required, invalid, variant (outlined or filled; there is no global input style), name, value:unknown, id, inputId, inputRef:React.Ref<HTMLInputElement>, icon (UIconSource), tabIndex, autoFocus, className, unstyled, pt and ptOptions. aria-* props go on the native input and every other remaining prop goes on the root div. Refs: inputRef (function or object) is merged by setInputRef with internalInputRef, which the handle and the re-focus read; rootRef is the root div. State is fully controlled: isChecked = checked === trueValue, and handleChange returns without calling onChange when disabled, readOnly or onChange is absent; otherwise it emits UCheckboxChangeEvent {originalEvent, value, checked (the other of trueValue/falseValue), stopPropagation, preventDefault, target {type:"checkbox", name, id, value, checked}} and then focuses the input unless the handler called preventDefault. The value prop is only passed into the event, never to the DOM input. PrimeReact has no indeterminate state, so none is provided. Markup: a root div (id, cx root with checked, disabled, invalid and filled, plus className, data-p-highlight and data-p-disabled) containing a native input type=checkbox (id=inputId, name, checked, disabled, readOnly, required, tabIndex, autoFocus, aria-invalid when invalid, onChange, onFocus, onBlur and the forwarded aria-* props) and a box div (data-p-highlight, data-p-disabled) that holds, only when checked, the custom icon through renderIcon from @ultimate/react-core or the aria-hidden UCheckIcon. Each part is merged with its pass-through section (root, input, box, icon) through createPassThrough('checkbox') with the context {checked, disabled} and useMergeProps. The tooltip and tooltipOptions props are not provided (composition through UTooltip, ADR-106). checkboxStyleModule imports the shared @ultimate/uix-styles/checkbox module and defines classes root (u-checkbox u-component with u-checkbox-checked p-highlight, p-disabled, p-invalid and p-variant-filled), box, input and icon; there is no ClassesParams interface. componentName checkbox matches the Aura components registry key checkbox. CHECKBOX_METADATA in packages/component-metadata/src/records/checkbox.ts lists packages/react/src/checkbox/checkbox.tsx as the React source; checkbox.api.mdx is a generated documentation fixture and is excluded. Public runtime and types (UCheckbox, UCheckboxProps, UCheckboxChangeEvent, UCheckboxHandle) are named exports from both @ultimate/react and @ultimate/react/checkbox; the root barrel line and manifest subpath are both present. useComponentBase from @ultimate/react-core resolves cx classes and delegates style registration to useComponentStyle; those hooks are external foundation records, not duplicated here. The manifest advertises dist entry/type paths; this does not prove a built or published package.

## Public exports

@ultimate/react#UCheckbox
@ultimate/react/checkbox#UCheckbox
@ultimate/react#UCheckboxProps
@ultimate/react/checkbox#UCheckboxProps
@ultimate/react#UCheckboxChangeEvent
@ultimate/react/checkbox#UCheckboxChangeEvent
@ultimate/react#UCheckboxHandle
@ultimate/react/checkbox#UCheckboxHandle

## Owned source and evidence

packages/react/src/checkbox/index.ts
packages/react/src/checkbox/checkbox.tsx
packages/react/src/checkbox/checkbox-style.ts

```text
packages/react/src/checkbox/index.ts: export { UCheckbox } from
packages/react/src/checkbox/checkbox.tsx: export const UCheckbox = React.forwardRef<UCheckboxHandle, UCheckboxProps>(
packages/react/src/checkbox/checkbox.tsx: export interface UCheckboxChangeEvent
packages/react/src/checkbox/checkbox.tsx: const isChecked = checked === trueValue;
packages/react/src/checkbox/checkbox.tsx: export interface UCheckboxHandle {
packages/react/src/checkbox/checkbox.tsx: createPassThrough("checkbox", {
packages/react/src/checkbox/checkbox.tsx: renderIcon(icon, iconProps)
packages/react/src/checkbox/checkbox.tsx: internalInputRef.current?.focus();
packages/react/src/checkbox/checkbox.tsx: internalInputRef.current = node;
packages/react/src/checkbox/checkbox-style.ts: import { style as checkboxStyle } from "@ultimate/uix-styles/checkbox";
packages/react/src/checkbox/checkbox-style.ts: export const checkboxStyleModule
packages/react/src/checkbox/checkbox.tsx: "aria-invalid": invalid || undefined,
packages/component-metadata/src/records/checkbox.ts: export const CHECKBOX_METADATA
packages/themes/src/presets/aura/index.ts:     checkbox,
packages/react/src/index.ts: export * from "./checkbox";
packages/react/package.json: "./checkbox": {
.github/workflows/ci.yml: run: pnpm run test
packages/react/package.json: "test": "vitest run"
```

## Relationships

package.ultimate.react.checkbox → [react.checkbox](react.checkbox.md) (reconciled family alias)
package.ultimate.react-core.base (pending cross-batch)
package.ultimate.react-core.styling (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
package.ultimate.react-core.icons (pending cross-batch)
package.ultimate.uix-styles.checkbox (pending cross-batch)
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
