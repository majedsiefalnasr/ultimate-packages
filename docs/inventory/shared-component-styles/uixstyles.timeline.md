# Timeline styles

ID: uixstyles.timeline

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for vertical and horizontal timelines in Angular, React and Vue (ADR-082).

## Framework surface

See [authored signatures and interpretation](README.md). The subpath @ultimate/uix-styles/timeline exports the named string constant style. Its CSS template uses dt('timeline.…') placeholders for the event height, marker, connector and content padding, and covers the left, right, top, bottom and alternate alignments in both layouts.

## Public exports

@ultimate/uix-styles/timeline#style

## Owned source and evidence

packages/uix-styles/src/timeline/index.ts

```text
packages/uix-styles/src/timeline/index.ts: export const style = /*css*/ `
packages/uix-styles/src/timeline/index.ts: dt('timeline.event.marker.size')
packages/uix-styles/src/timeline/index.ts: .u-timeline-bottom .u-timeline-event{flex-direction: column-reverse;}
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The Angular, React and Vue Timeline style modules import this shared style (#275)."
  }
]
```
