# UTerminal

ID: react.terminal

Framework: react; availability: public

## Authored interpretation

Displays an interactive command terminal.

## Framework surface

UTerminal is forwardRef<HTMLDivElement, UTerminalProps>; UTerminalProps extends div HTML attributes and adds welcomeMessage, prompt="$", className, unstyled, pt (root, welcomeMessage, content, commands, prompt, command, response, container, commandText) and ptOptions. Enter submits nonempty input via terminalEventBus command, appends history and clears input; ArrowUp wraps history. Container clicks focus input; renders scroll to bottom. Responses update the latest existing command; clear event empties commands and history index. Listeners unregister on unmount. Responses have aria-live polite. terminalStyleModule is source-only; bus is separately inventoried. Styled using useComponentBase and the shared @ultimate/uix-styles/terminal CSS; props do not expose dt. Its style module imports @ultimate/uix-styles/terminal. Metadata: TERMINAL_METADATA.

## Public exports

@ultimate/react#UTerminal
@ultimate/react/terminal#UTerminal
@ultimate/react#UTerminalProps
@ultimate/react/terminal#UTerminalProps

## Owned source and evidence

packages/react/src/terminal/index.ts
packages/react/src/terminal/terminal-style.ts
packages/react/src/terminal/terminal.tsx

```text
packages/react/src/terminal/terminal.tsx: UTerminal
packages/react/src/terminal/index.ts: UTerminal
packages/react/src/terminal/terminal.spec.tsx: describe(
packages/react/src/terminal/terminal.tsx: export const UTerminal = React.forwardRef<HTMLDivElement, UTerminalProps>
packages/react/src/terminal/terminal.tsx: unstyled?: boolean;
```

## Relationships

package.ultimate.react-core.base (pending cross-batch)
package.ultimate.themes.presets (pending cross-batch)
react.terminal-event-bus
package.ultimate.uix-styles.terminal (pending cross-batch)
package.ultimate.component-metadata.records (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "Source implements the described surface."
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
  },
  {
    "state": "ci-enforced",
    "behavior": "The configured non-docs CI Test step invokes root pnpm run test, which recursively includes React vitest run, subject to conditions and prerequisites; no remote execution or branch protection is asserted.",
    "workflow": ".github/workflows/ci.yml"
  }
]
```
