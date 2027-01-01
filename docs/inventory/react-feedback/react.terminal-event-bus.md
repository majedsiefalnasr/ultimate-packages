# Terminal event bus

ID: react.terminal-event-bus

Framework: react; availability: public

## Authored interpretation

Shares command, response and clear events with terminal instances.

## Framework surface

terminalEventBus is a public singleton created with EventBus(); UTerminalCommand has text: string and response?: string. EventBus provides on, off, emit and clear; bus.clear() removes listeners, whereas emit("clear") asks mounted terminals to clear their command logs. Responses apply to the latest command. The bus is shared across instances.

## Public exports

@ultimate/react#terminalEventBus
@ultimate/react/terminal#terminalEventBus
@ultimate/react#UTerminalCommand
@ultimate/react/terminal#UTerminalCommand

## Owned source and evidence

packages/react/src/terminal/terminal-event-bus.ts

```text
packages/react/src/terminal/terminal-event-bus.ts: terminalEventBus
packages/uix-utils/src/eventbus/index.ts: clear()
```

## Relationships

react.terminal
package.ultimate.uix-utils.eventbus (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The source exposes the singleton and command type."
  },
  {
    "state": "verified",
    "behavior": "The scoped React feedback run passed (12 files, 138 tests). This is the aggregate result for the scope.",
    "command": "pnpm --filter @ultimate/react exec vitest run src/progress-bar/ src/progress-spinner/ src/meter-group/ src/skeleton/ src/terminal/ src/inplace/ src/scroll-top/ src/deferred-content/ src/key-filter/ src/style-class/ src/ripple/",
    "revision": "f3918c3b79710309009e0d41bd13a1939765031d",
    "outcome": "passed",
    "output": "Vitest: Test Files 12 passed (12)\nTests 138 passed (138)",
    "limitations": "Local jsdom unit tests only; not browser, accessibility, visual, Storybook, publication or remote CI evidence.",
    "run": "docs/inventory/react-feedback/product-run.json"
  }
]
```
