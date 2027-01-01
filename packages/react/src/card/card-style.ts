/**
 * Ultimate-owned adaptation of PrimeReact's `CardBase` style (see
 * `.vendor-extracted/react/card/CardBase.js`), shaped to match
 * `useComponentBase`'s `styleModule: {css, classes}` contract. No
 * `@ultimate/uix-styles/card` entry exists yet, so `css`/`classes` are
 * authored locally (same precedent as `contextMenuStyleModule`). The css reads
 * the Aura `card` tokens (ADR-067) and adds PrimeReact's full-width header
 * image rule.
 */
const css = /*css*/ `
.u-card{background: dt('card.background');color: dt('card.color');box-shadow: dt('card.shadow');border-radius: dt('card.border.radius');display: flex;flex-direction: column;}
.u-card-body{padding: dt('card.body.padding');display: flex;flex-direction: column;gap: dt('card.body.gap');}
.u-card-title{font-size: dt('card.title.font.size');font-weight: dt('card.title.font.weight');}
.u-card-subtitle{color: dt('card.subtitle.color');}
.u-card-header img{width: 100%;}
`;

const classes = {
  root: () => ["u-card u-component"],
  header: "u-card-header",
  body: "u-card-body",
  title: "u-card-title",
  subtitle: "u-card-subtitle",
  content: "u-card-content",
  footer: "u-card-footer",
};

/** `useComponentBase`-shaped style module for `UCard`. */
export const cardStyleModule = { css, classes };
