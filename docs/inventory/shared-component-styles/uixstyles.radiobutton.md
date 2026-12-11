# RadioButton styles

ID: uixstyles.radiobutton

Framework: shared; availability: public

## Authored interpretation

Shared CSS for the radio button component.

## Framework surface

See [authored signatures and interpretation](README.md). The module exports one named string constant, style, a CSS template (/*css*/) with embedded dt('...') design-token placeholders and no imports or runtime logic. It is available at the subpath @ultimate/uix-styles/radiobutton only (it is not re-exported from the package root). Selectors: .u-radio-button, -input, -box, -icon, -checked and the size modifiers u-radio-button-sm and u-radio-button-lg; p-disabled, p-invalid and p-variant-filled are shared state classes. Tokens use the radiobutton.* namespace, including the sm, lg and icon.disabled tokens. It is consumed by the Angular, React and Vue radio-button style modules (ADR-107).

## Public exports

@ultimate/uix-styles/radiobutton#style

## Owned source and evidence

packages/uix-styles/src/radiobutton/index.ts

```text
packages/uix-styles/src/radiobutton/index.ts: export const style = /*css*/ `
packages/uix-styles/src/radiobutton/index.ts: .u-radio-button {
packages/uix-styles/src/radiobutton/index.ts: dt('radiobutton.sm.width')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for RadioButton styles is present and is consumed by the Angular, React and Vue radio-button style modules; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "This inventory update ran no browser checks. The module has a unit test under packages/uix-styles/test (radiobutton.test.ts) that checks the radiobutton.* tokens and selectors; its presence is not a passing result."
  }
]
```
