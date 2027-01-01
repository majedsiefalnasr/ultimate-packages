# Vue UTerminal

ID: vue.terminal

Framework: vue; availability: public

## Authored interpretation

Displays terminal output and accepts command input.

## Framework surface

Props: welcomeMessage (string, default undefined), prompt (string, default "$"). Emits: none on the component; the event bus emits command(string) and receives response(string) and clear. Slots: none. Its style module imports @ultimate/uix-styles/terminal. Metadata: TERMINAL_METADATA. The input does not have an explicit accessible name unless supplied by PT. Module-level responses update the latest command in every mounted terminal with commands.

## Public exports

@ultimate/vue#UTerminal
@ultimate/vue#createBaseTerminal
@ultimate/vue#terminalEventBus
@ultimate/vue/terminal#UTerminal
@ultimate/vue/terminal#createBaseTerminal
@ultimate/vue/terminal#terminalEventBus

## Owned source and evidence

packages/vue/src/terminal/BaseTerminal.ts
packages/vue/src/terminal/Terminal.vue
packages/vue/src/terminal/index.ts
packages/vue/src/terminal/terminal-event-bus.ts
packages/vue/src/terminal/terminal-style.ts

```text
packages/vue/src/terminal/index.ts: export
```

## Relationships

package.ultimate.vue.terminal → [vue.terminal](vue.terminal.md) (reconciled family alias)
package.ultimate.vue-core.base (pending cross-batch)
package.ultimate.vue-core.styling (pending cross-batch)
package.ultimate.uix-styles.terminal (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)
package.ultimate.uix-utils.eventbus (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Scoped source and package entrypoint declarations inspected; runtime behavior is not inferred from another framework."
  },
  {
    "state": "verified",
    "behavior": "The existing scoped Vue unit suites passed using the default Vitest configuration.",
    "command": "pnpm --filter @ultimate/vue exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/ripple/ src/key-filter/ src/style-class/ src/animate-on-scroll/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest 2.1.9: 13 files passed, 141 tests passed.",
    "limitations": "Local jsdom unit tests only; no browser, visual, accessibility, publication or remote CI verification.",
    "run": "docs/inventory/vue-feedback/product-run.json"
  }
]
```
