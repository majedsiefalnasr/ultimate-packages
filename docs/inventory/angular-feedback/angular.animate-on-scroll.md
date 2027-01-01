# Angular UAnimateOnScroll

ID: angular.animate-on-scroll

Framework: angular; availability: public

## Authored interpretation

Applies caller-defined classes through intersection observers.

## Framework surface

UAnimateOnScroll; Selector [uAnimateOnScroll]; inputs enterClass?/leaveClass?:string, root:HTMLElement|null=null, rootMargin?:string, threshold:number=0.5 with numberAttribute, once:boolean=false with booleanAttribute. Browser-guards deferred observer setup; initially hides via opacity when enterClass is given. Observer uses threshold unless it is NaN, in which case it falls back to 0.5; zero is preserved. The initial intersecting callback can enter at any top position; subsequent entry/exit handling requires boundingClientRect.top>0. Repeated mode attaches a reset observer after animationend; its reset also checks top>0. Destroy unobserves observers and removes the animation listener but cancels the deferred setup timeout through DestroyRef. Observer state and renderer helpers belong here; no outputs, base component, local stylesheet or theme module. No dedicated Aura component key is registered. Consumer availability is the root and matching secondary manifest entry. Metadata: ANIMATE_ON_SCROLL_METADATA.

## Public exports

@ultimate/ng#UAnimateOnScroll
@ultimate/ng/animate-on-scroll#UAnimateOnScroll

## Owned source and evidence

packages/ng/src/animate-on-scroll/index.ts
packages/ng/src/animate-on-scroll/animate-on-scroll.ts

```text
packages/ng/src/animate-on-scroll/animate-on-scroll.ts: export class UAnimateOnScroll
packages/ng/src/animate-on-scroll/index.ts: UAnimateOnScroll
packages/ng/src/index.ts: export * from "@ultimate/ng/animate-on-scroll";
packages/component-metadata/src/index.ts: export const ALL_COMPONENTS: ComponentMetadata[] = [
packages/ng/src/animate-on-scroll/animate-on-scroll.spec.ts: UAnimateOnScroll
.github/workflows/ci.yml: pnpm run test
packages/ng/package.json: "./animate-on-scroll":
packages/themes/src/presets/aura/index.ts: components:
```

## Relationships

package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Applies caller-defined classes through intersection observers. Interface, local helpers, ownership and source observations are supported by cited source, not exhaustive behavioral verification."
  },
  {
    "state": "verified",
    "behavior": "The full Angular package spec suite, including this record’s specs where they exist, passed once at this revision.",
    "command": "pnpm --filter @ultimate/ng exec ng test --project=ng --watch=false",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Exit 0. Test Files 107 passed (107); Tests 1670 passed (1670). Angular warnings NG8113 and NG8102 and runtime NG0912 notices from test hosts were printed.",
    "run": "docs/inventory/angular-feedback/product-run.json",
    "limitations": "Node 24.15.0, full Angular package suite in one run, against already-built workspace packages/*/dist (not rebuilt in this run). Only the assertions in the spec files are verified; the authored surface is source inspection. No browser, visual or remote CI run."
  },
  {
    "state": "ci-enforced",
    "behavior": "Configuration only: the CI Test step runs root pnpm run test, which includes @ultimate/ng ng test, and the Inventory tests step runs node --test scripts/inventory/*.test.mjs. No remote run or branch protection was observed.",
    "workflow": ".github/workflows/ci.yml",
    "limitations": "The Test step is conditional on classification scope != docs and !cancelled(); the Inventory tests step on !cancelled() only."
  }
]
```
