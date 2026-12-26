# Messages — ticket #262 current-source verification

This record supplements the frozen Phase 4 report at `messages.md`, which remains unchanged. Classifications describe the React source after ticket #262. Angular and Vue stay `n/a`.

Upstream source: PrimeReact 10.9.9 `components/lib/messages/` (`Messages.js`, `MessagesBase.js`, `UIMessage.js`, `messages.d.ts`). Unit evidence: `packages/react/src/messages/messages.spec.tsx`. No browser, screen reader or axe run was made.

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
