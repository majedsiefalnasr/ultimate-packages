import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { cardStyleModule } from "./card-style";

/** A node, or a function returning one that receives the card's props (PrimeReact's `getJSXElement`). */
export type UCardRegion = React.ReactNode | ((props: UCardProps) => React.ReactNode);

export interface UCardProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title" | "children"
> {
  header?: UCardRegion;
  title?: UCardRegion;
  subTitle?: UCardRegion;
  footer?: UCardRegion;
  children?: React.ReactNode;
  className?: string;
  /** Drops the component classes. */
  unstyled?: boolean;
  /** Attributes for the card's elements by section: root, header, body, title, subTitle, content, footer. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

const resolveRegion = (region: UCardRegion, props: UCardProps): React.ReactNode =>
  typeof region === "function" ? region(props) : region;

/**
 * Ultimate-owned adaptation of PrimeReact's `Card` component (real source:
 * `components/lib/card/Card.js`). A flexible content-slot layout container:
 * an optional `header` node, a `title`/`subTitle` pair, `children` as the
 * default content, and an optional `footer` node — matching real source's
 * own header/title/subTitle/content/footer structural shape and prop names
 * exactly. `header`, `title`, `subTitle` and `footer` also accept a render
 * function that receives the props. Remaining props (`id`, `style`, `aria-*`,
 * `data-*`, events) go to the root element.
 */
export const UCard = React.forwardRef<HTMLDivElement, UCardProps>(function UCard(props, ref) {
  const { header, title, subTitle, footer, children, className, unstyled, pt, ptOptions, ...rest } =
    props;
  const { cx } = useComponentBase({
    componentName: "card",
    styleModule: cardStyleModule,
    unstyled,
  });
  // `pt` and `ptOptions` are read from `props` by `createPassThrough`; they are split off only to keep them out of `rest`.
  void pt;
  void ptOptions;
  const { ptm } = createPassThrough("card", { props });
  const mergeProps = useMergeProps();

  const headerNode = header ? resolveRegion(header, props) : null;
  const titleNode = title ? resolveRegion(title, props) : null;
  const subTitleNode = subTitle ? resolveRegion(subTitle, props) : null;
  const footerNode = footer ? resolveRegion(footer, props) : null;

  return (
    <div
      ref={ref}
      {...mergeProps(
        { className: [cx("root"), className].filter(Boolean).join(" ") },
        rest,
        ptm("root")
      )}
    >
      {headerNode && (
        <div {...mergeProps({ className: cx("header") }, ptm("header"))}>{headerNode}</div>
      )}
      <div {...mergeProps({ className: cx("body") }, ptm("body"))}>
        {titleNode && (
          <div {...mergeProps({ className: cx("title") }, ptm("title"))}>{titleNode}</div>
        )}
        {subTitleNode && (
          <div {...mergeProps({ className: cx("subtitle") }, ptm("subTitle"))}>{subTitleNode}</div>
        )}
        {children && (
          <div {...mergeProps({ className: cx("content") }, ptm("content"))}>{children}</div>
        )}
        {footerNode && (
          <div {...mergeProps({ className: cx("footer") }, ptm("footer"))}>{footerNode}</div>
        )}
      </div>
    </div>
  );
});
