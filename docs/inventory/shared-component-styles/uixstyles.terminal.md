# Terminal styles

ID: uixstyles.terminal

Framework: shared; availability: public

## Authored interpretation

Shared structural CSS for Terminal.

## Framework surface

See [authored signatures and interpretation](README.md). Available at the subpath @ultimate/uix-styles/terminal only; exports the named string constant style with no imports or runtime logic. Covers .u-terminal, .u-terminal-prompt, .u-terminal-prompt-value, .u-terminal-prompt-label, .u-terminal-command-response, .u-terminal-welcome-message, and .u-terminal-command using 8 terminal.* dt('...') placeholders.

## Public exports

@ultimate/uix-styles/terminal#style

## Owned source and evidence

packages/uix-styles/src/terminal/index.ts

```text
packages/uix-styles/src/terminal/index.ts: export const style = /*css*/ `
packages/uix-styles/src/terminal/index.ts: .u-terminal
packages/uix-styles/src/terminal/index.ts: dt('terminal.height')
```

## Relationships

uixstyles.root
package.ultimate.uix-styled.root (pending cross-batch)

## Verification

```text
[
  {
    "state": "implemented",
    "behavior": "The style constant is implemented in source; product behavior was not tested."
  }
]
```
