import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  UTimesIcon,
  renderIcon,
  useUpdateEffect,
  type UIconSource,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { inplaceStyleModule } from "./inplace-style";

export interface UInplaceHandle {
  getElement: () => HTMLDivElement | null;
}

export interface UInplaceProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "onToggle"
> {
  active?: boolean;
  disabled?: boolean;
  preventClick?: boolean;
  /** Shows a built-in close button in content mode. */
  closable?: boolean;
  /** Custom icon rendered inside the built-in close button. */
  closeIcon?: UIconSource;
  /** Accessible label for the built-in close button. Defaults to `"Close"`. */
  closeAriaLabel?: string;
  /** Tab index applied to the display trigger element. Defaults to `0`. */
  tabIndex?: number;
  /** Accessible label applied to the display trigger element. */
  ariaLabel?: string;
  onToggle?: (event: { originalEvent?: React.SyntheticEvent; value: boolean }) => void;
  onOpen?: (event?: React.SyntheticEvent) => void;
  onClose?: (event?: React.SyntheticEvent) => void;
  display: React.ReactNode;
  /** Render-prop for the edit content, given a `closeCallback`. */
  children: (closeCallback: (event?: React.SyntheticEvent) => void) => React.ReactNode;
  /** Renders without Ultimate's classes and styles. */
  unstyled?: boolean;
  /** Pass-through attributes per section: `root`, `display`, `content`, `closeButton`. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Inplace` component (real
 * source: `components/lib/inplace/Inplace.js`). Provides easy
 * editing/display at the same time: clicking the display content opens
 * the edit content — matching real source's own `active`/`disabled`/
 * `closable`/`closeIcon`/`closeAriaLabel`/`tabIndex`/`ariaLabel`/
 * `onOpen`/`onClose`/`onToggle` shape (uncontrolled by default, controlled
 * when `onToggle` is supplied) and exposing `getElement()` via ref.
 *
 * Deliberately excludes real source's separate `InplaceDisplay`/
 * `InplaceContent` marker components — this port uses a plain `display`
 * prop for the display slot and a `children` render-prop (given the
 * `closeCallback`) for the edit slot (ADR-112).
 */
export const UInplace = React.forwardRef<UInplaceHandle, UInplaceProps>(function UInplace(
  {
    active: activeProp = false,
    disabled = false,
    preventClick = false,
    closable = false,
    closeIcon,
    closeAriaLabel = "Close",
    tabIndex = 0,
    ariaLabel,
    onToggle,
    onOpen,
    onClose,
    display,
    children,
    className,
    unstyled,
    pt,
    ptOptions,
    ...rest
  },
  ref
): React.ReactElement {
  const rootRef = React.useRef<HTMLDivElement>(null);

  const { cx } = useComponentBase({
    componentName: "inplace",
    styleModule: inplaceStyleModule,
    unstyled,
  });
  const mergeProps = useMergeProps();

  const [activeState, setActiveState] = React.useState(activeProp);
  const active = onToggle ? activeProp : activeState;
  const ptProps = {
    active: activeProp,
    disabled,
    preventClick,
    closable,
    pt,
    ptOptions,
  };
  const { ptm } = createPassThrough("inplace", {
    props: ptProps,
    state: { active },
  });

  React.useImperativeHandle(
    ref,
    () => ({
      getElement: () => rootRef.current,
    }),
    []
  );

  // Sync external `active` changes after mount while uncontrolled, like PrimeReact.
  useUpdateEffect(() => {
    if (!onToggle) {
      setActiveState(activeProp);
      if (activeProp) onOpen?.();
      else onClose?.();
    }
  }, [activeProp]);

  const open = (event: React.SyntheticEvent) => {
    if (disabled) return;
    onOpen?.(event);
    if (onToggle) {
      onToggle({ originalEvent: event, value: true });
    } else {
      setActiveState(true);
    }
  };

  const close = (event?: React.SyntheticEvent) => {
    if (disabled) return;
    onClose?.(event);
    if (onToggle) {
      onToggle({ originalEvent: event, value: false });
    } else {
      setActiveState(false);
    }
  };

  const onDisplayClick = (event: React.MouseEvent) => {
    if (!preventClick) open(event);
  };

  const onDisplayKeyDown = (event: React.KeyboardEvent) => {
    if (event.code === "Enter" || event.code === "NumpadEnter" || event.code === "Space") {
      if (!preventClick) open(event);
      event.preventDefault();
    }
  };

  return (
    <div
      ref={rootRef}
      {...mergeProps(
        {
          className: [cx("root", { closable }), className].filter(Boolean).join(" "),
          "aria-live": "polite" as const,
        },
        rest,
        ptm("root")
      )}
    >
      {!active ? (
        <div
          {...mergeProps(
            {
              className: cx("display"),
              tabIndex,
              role: "button",
              "aria-label": ariaLabel,
              "data-p-disabled": disabled,
              onClick: onDisplayClick,
              onKeyDown: onDisplayKeyDown,
            },
            ptm("display")
          )}
        >
          {display}
        </div>
      ) : (
        <div {...mergeProps({ className: cx("content") }, ptm("content"))}>
          {children(close)}
          {closable && (
            <button
              type="button"
              {...mergeProps(
                {
                  className: cx("closeButton"),
                  "aria-label": closeAriaLabel,
                  disabled,
                  onClick: (event: React.MouseEvent<HTMLButtonElement>) => close(event),
                },
                ptm("closeButton")
              )}
            >
              {closeIcon ? (
                renderIcon(closeIcon, { "aria-hidden": true })
              ) : (
                <UTimesIcon aria-hidden="true" />
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
});
