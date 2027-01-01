# Messages — ticket #262 current-source verification

This record supplements the frozen Phase 4 report at `messages.md`, which remains unchanged. Classifications describe the React source after ticket #262. Angular and Vue stay `n/a`.

Upstream source: PrimeReact 10.9.9 `components/lib/messages/` (`Messages.js`, `MessagesBase.js`, `UIMessage.js`, `messages.d.ts`). Unit evidence: `packages/react/src/messages/messages.spec.tsx`. Browser check: see the section below. No screen reader run was made.

## Current classifications (React)

| Row                                    | Current classification | Evidence                                                                                                                  |
| -------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| 1 — in-flow collection                 | **complete**           | `UMessages` renders a list of messages in flow.                                                                           |
| 2 — imperative API                     | **complete**           | `show`, `replace`, `remove`, `clear`, `getElement`. `remove` of an entry matches its `_pId` only, as `Messages.js` does.  |
| 3 — severity, summary, detail, content | **complete**           | Six severities and per-message `content`. `summary` and `detail` spans always render, as in `UIMessage.js`.               |
| 5 — dismiss and close                  | **complete**           | `closable` defaults to true; `onRemove(message)`.                                                                         |
| 6 — auto-dismiss and sticky            | **complete**           | `life \|\| 3000` unless `sticky`.                                                                                         |
| 7 — alert and close accessibility      | **complete**           | `role="alert"`, assertive, atomic, labelled native button.                                                                |
| 8 — transition and options             | **complete**           | `createMotion` (ADR-028) replaces `react-transition-group`; `transitionOptions` and `pt.transition` (object or function). |
| 9 — `pt`                               | **complete**           | Container and per-message `pt`.                                                                                           |
| 10 — `ptOptions`                       | **partial**            | Container and per-message `ptOptions` are read. ADR-080 keeps the row `partial` until a global `pt` source exists.        |
| 11 — `unstyled`                        | **complete**           | ADR-085; also per message.                                                                                                |
| 13 — container props and callbacks     | **complete**           | `id`, `className`, `style`, rest attributes, `onClick(message)`, `onRemove(message)`.                                     |

Row 4 (custom and severity icons) was historically `complete` for `UMessage`. `UMessages` draws SVG default icons and accepts a class string, an element or a function for `icon` and `closeIcon`. Row 12 (per-instance `dt`) stays `n/a`.

## Deliberate differences from PrimeReact

- `closeAriaLabel` and `data-severity` follow Ultimate's `UMessage`.
- `onClick` receives the message, as `messages.d.ts` types it; `UIMessage.js` passes its internal wrapper.

## Browser check

Chromium, Storybook stories `React/Messages`, light and dark colour schemes, with axe on the story root. Keyboard activation of a close button removed one message. The one non-contrast finding (`svg-img-alt` on the success icon) is fixed.

axe still reports `color-contrast` on severity text. The light values come from the Aura `message` tokens (for example success `#16a34a` on `#f1fdf5`, 3.15:1), which this ticket does not change. The dark-scheme numbers are computed against a white Storybook canvas and are not reliable.
