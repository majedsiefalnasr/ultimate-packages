# Tag styles

ID: uixstyles.tag

Framework: shared; availability: public

## Authored interpretation

Shared CSS for the tag component.

## Framework surface

See [authored signatures and interpretation](README.md). The module exports one named string constant, style, a CSS template (/*css*/) with embedded dt('...') design-token placeholders and no imports or runtime logic. It is available at the subpath @ultimate/uix-styles/tag only (it is not re-exported from the package root). Selectors: .u-tag, .u-tag-icon, .u-tag-rounded and one severity class each for success, info, warn, danger, secondary and contrast. Tokens use the tag.* namespace. It is consumed by the Angular, React and Vue tag style modules (ADR-108).

## Public exports

@ultimate/uix-styles/tag#style

## Owned source and evidence

packages/uix-styles/src/tag/index.ts

```text
packages/uix-styles/src/tag/index.ts: export const style = /*css*/ `
packages/uix-styles/src/tag/index.ts: .u-tag {
packages/uix-styles/src/tag/index.ts: dt('tag.primary.background')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implementation for Tag styles is present and is consumed by the Angular, React and Vue tag style modules; this record describes the current source without asserting framework parity."
  },
  {
    "state": "not-run",
    "behavior": "This inventory update ran no browser checks. The module has a unit test under packages/uix-styles/test (tag.test.ts) that checks the tag.* tokens and selectors; its presence is not a passing result."
  }
]
```
