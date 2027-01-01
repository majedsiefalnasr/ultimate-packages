/**
 * Ultimate-owned adaptation of PrimeReact's `DataScroller` style (real
 * source: `components/lib/datascroller/DataScrollerBase.js`), shaped to
 * match `useComponentBase`'s `styleModule: {css, classes}` contract. No
 * `@ultimate/uix-styles/datascroller` entry exists yet, so `css`/`classes`
 * are authored locally (same precedent as `tagStyleModule`).
 */
const css = /*css*/ `
.u-data-scroller { display: block; }
.u-data-scroller-content { overflow: auto; }
.u-data-scroller-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.u-data-scroller-empty-message { padding: 0.75rem; text-align: center; color: var(--u-data-scroller-empty-color, #6b7280); }
`;

const classes = {
  root: () => ["u-data-scroller u-component"],
  header: "u-data-scroller-header",
  content: "u-data-scroller-content",
  list: "u-data-scroller-list",
  item: "u-data-scroller-item",
  emptyMessage: "u-data-scroller-empty-message",
  footer: "u-data-scroller-footer",
};

/** `useComponentBase`-shaped style module for `UDataScroller`. */
export const dataScrollerStyleModule = { css, classes };
