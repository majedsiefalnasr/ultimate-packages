# CheckboxGroup styles

ID: uixstyles.checkboxgroup

Framework: shared; availability: public

## Authored interpretation

Shared CSS for the checkbox group container.

## Framework surface

See [authored signatures and interpretation](README.md). The module exports one named string constant, style, a CSS template (/*css*/) with no dt('...') design-token placeholders, no imports and no runtime logic. It is available at the subpath @ultimate/uix-styles/checkboxgroup only (it is not re-exported from the package root). Selector: .u-checkbox-group (display inline-flex). It is the @primeuix/styles 2.0.3 checkboxgroup module with .p-checkbox-group renamed to .u-checkbox-group (ADR-106). Only the Vue checkbox-group style module consumes it; PrimeNG and PrimeReact have no CheckboxGroup.

## Public exports

@ultimate/uix-styles/checkboxgroup#style

## Owned source and evidence

packages/uix-styles/src/checkboxgroup/index.ts

```text
packages/uix-styles/src/checkboxgroup/index.ts: export const style = /*css*/ `
packages/uix-styles/src/checkboxgroup/index.ts: .u-checkbox-group {
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for CheckboxGroup styles is present and is consumed by the Vue checkbox-group style module; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "This inventory update ran no browser checks. The module has unit tests under packages/uix-styles/test (checkboxgroup.test.ts and the scope guard) that check the selector and the absence of .p-checkbox; they do not render the CSS."
  }
]
```
