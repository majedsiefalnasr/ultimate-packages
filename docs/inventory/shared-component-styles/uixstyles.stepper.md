# Stepper styles

ID: uixstyles.stepper

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for horizontal and vertical steppers in Angular, React and Vue (ADR-082).

## Framework surface

See [authored signatures and interpretation](README.md). The subpath @ultimate/uix-styles/stepper exports the named string constant style. Its CSS template uses dt('stepper.…') placeholders for the header, focus ring, title, number, separators, panels and transition duration. The .u-step-list selector lays out horizontal headers. Vertical .u-step-item groups use a grid panel, content wrapper and a separator with an RTL offset. The final .u-step-panel[hidden] rule hides inactive panels even under the grid layout. React adds header position rules in its own style adapter.

## Public exports

@ultimate/uix-styles/stepper#style

## Owned source and evidence

packages/uix-styles/src/stepper/index.ts

```text
packages/uix-styles/src/stepper/index.ts: export const style = /*css*/ `
packages/uix-styles/src/stepper/index.ts: dt('stepper.step.header.focus.ring.width')
packages/uix-styles/src/stepper/index.ts: .u-step-item .u-step-panel{display: grid;
packages/uix-styles/src/stepper/index.ts: .u-step-panel[hidden]{display: none;}
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The Angular, React and Vue Stepper adapters import this shared style (#271)."
  },
  {
    "state": "not-run",
    "behavior": "This inventory refresh checked source and generated views only. It does not verify rendered styles."
  }
]
```
