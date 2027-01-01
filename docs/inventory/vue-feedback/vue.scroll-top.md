# Vue UScrollTop

ID: vue.scroll-top

Framework: vue; availability: public

## Authored interpretation

Provides a control to scroll the page to the top.

## Framework surface

Props: target (string, default "window"), threshold (number, default 400), behavior (string, default "smooth"), buttonAriaLabel (string, default "Scroll to top"). Emits: show, hide. Slots: none. Metadata: SCROLL_TOP_METADATA.

## Public exports

@ultimate/vue#UScrollTop
@ultimate/vue#createBaseScrollTop
@ultimate/vue/scroll-top#UScrollTop
@ultimate/vue/scroll-top#createBaseScrollTop

## Owned source and evidence

packages/vue/src/scroll-top/BaseScrollTop.ts
packages/vue/src/scroll-top/ScrollTop.vue
packages/vue/src/scroll-top/index.ts
packages/vue/src/scroll-top/scroll-top-style.ts

```text
packages/vue/src/scroll-top/index.ts: export
```

## Relationships

package.ultimate.vue.scroll-top → [vue.scroll-top](vue.scroll-top.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Scoped source and package entrypoint declarations inspected; runtime behavior is not inferred from another framework."
  },
  {
    "state": "verified",
    "behavior": "Scoped Vue unit suite passed with all assertions after building workspace prerequisites.",
    "command": "pnpm --filter @ultimate/vue exec vitest run --config ../../scripts/inventory/vue-disclosure-vitest.config.mjs src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/ripple/ src/key-filter/ src/style-class/ src/animate-on-scroll/ --maxWorkers=1 --minWorkers=1",
    "outcome": "passed",
    "revision": "fdd42818185ed77ae0c025f732310672581c1cea",
    "limitations": "Vitest 2.1.9 on Node v24.15.0. Local jsdom unit tests only. The inventory PostCSS override bypassed the host ancestor PostCSS config, so PostCSS processing, browser behavior, visual output, accessibility, publication and remote CI were not verified.",
    "run": "docs/inventory/vue-feedback/product-attempts.json",
    "output": "Vitest 2.1.9, Node v24.15.0: 12 files passed, 68 tests passed (progress-bar 5, progress-spinner 4, meter-group 5, skeleton 7, terminal 6, inplace 6, scroll-top 6, deferred-content 5, ripple 3, key-filter 8, style-class 7, animate-on-scroll 6)."
  },
  {
    "state": "failed",
    "behavior": "Initial unmodified scoped product test attempt stopped during PostCSS configuration loading before any product assertions.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/ripple/ src/key-filter/ src/style-class/ src/animate-on-scroll/ --maxWorkers=1 --minWorkers=1",
    "outcome": "failed",
    "revision": "fdd42818185ed77ae0c025f732310672581c1cea",
    "output": "Failed to load PostCSS config: Failed to load PostCSS config (searchPath: /Users/majedsiefalnasr/Documents/Work/Ultimate-Solutions-EGY/ultimate/.worktrees/docs-142-vue-feedback/packages/vue): [Error] Loading PostCSS Plugin failed: Cannot find module 'postcss-import'\nRequire stack:\n- /Users/majedsiefalnasr/postcss.config.mjs",
    "limitations": "Environment/configuration failure before assertions; no product behavior was tested by this attempt.",
    "run": "docs/inventory/vue-feedback/product-attempts.json"
  }
]
```
