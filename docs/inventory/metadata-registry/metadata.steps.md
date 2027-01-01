# Steps metadata record

ID: metadata.steps

Framework: shared; availability: internal

## Authored interpretation

Describes the Angular, React and Vue Steps APIs in the Navigation category.

## Framework surface

STEPS_METADATA is a ComponentMetadata record in ALL_COMPONENTS. It describes the shared model and readonly props, activeIndex on Angular and React, activeStep on Vue, styleClass and style on Angular, className/unstyled/pt/ptOptions on React, the framework-specific selection events, and update:activeStep on Vue.

## Public exports

None; owned internal source.

## Owned source and evidence

packages/component-metadata/src/records/steps.ts

```text
packages/component-metadata/src/records/steps.ts: export const STEPS_METADATA: ComponentMetadata = {
packages/component-metadata/src/index.ts: import { STEPS_METADATA } from "./records/steps";
```

## Relationships

metadata.root
metadata.drift
package.ultimate.component-schema.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The registry includes Steps and provides source paths for all three frameworks."
  }
]
```
