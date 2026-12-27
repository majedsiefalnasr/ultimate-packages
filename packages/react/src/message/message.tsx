import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { messageStyleModule } from "./message-style";

export interface UMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "content"> {
  severity?: "success" | "info" | "warn" | "error" | "secondary" | "contrast";
  closable?: boolean;
  icon?: React.ReactNode;
  closeIcon?: React.ReactNode;
  life?: number;
  closeAriaLabel?: string;
  /** Optional text content; falls back to `children` when omitted. */
  text?: React.ReactNode;
  /** Replaces the standard icon and text layout (matches PrimeReact `Message`). */
  content?: React.ReactNode | ((props: UMessageProps) => React.ReactNode);
  onClose?: (event: { originalEvent: React.SyntheticEvent }) => void;
  children?: React.ReactNode;
  className?: string;
  /** Drops the component classes and styles (ADR-085). */
  unstyled?: boolean;
  /** Attributes for the elements by section: root, contentWrapper, content, icon, text, closeButton, closeIcon. */
  pt?: PassThrough;
  ptOptions?: PassThroughOptions;
}

const DEFAULT_ICON_CLASS: Record<string, string> = {
  info: "pi pi-info-circle",
  success: "pi pi-check",
  warn: "pi pi-exclamation-triangle",
  error: "pi pi-times-circle",
};

/**
 * Ultimate-owned adaptation of PrimeReact's `Message` component (real
 * source: `components/lib/message/Message.js`/`MessageBase.js`). Extends the
 * bare `ComponentBase` tier (no CVA) — a status/display component.
 *
 * Keeps Ultimate's optional `closable`/`life`/`closeIcon`/`onClose` additions
 * alongside PrimeReact's `content` override, `text`, `aria-atomic="true"`,
 * `pt`/`ptOptions` (ADR-077), `unstyled` (ADR-085), and Aura-backed shared
 * styles (`@ultimate/uix-styles/message`, ADR-067, ADR-082).
 */
export const UMessage = React.forwardRef<HTMLDivElement, UMessageProps>(
  function UMessage(props, ref) {
    const {
      severity = "info",
      closable = false,
      icon,
      closeIcon,
      life,
      closeAriaLabel = "Close",
      text,
      content,
      onClose,
      children,
      className,
      unstyled,
      pt,
      ptOptions,
      ...rest
    } = props;
    const { cx } = useComponentBase({
      componentName: "message",
      styleModule: messageStyleModule,
      unstyled,
    });
    // `pt` functions receive the props with the default severity applied.
    const passThroughProps = { ...props, severity, pt, ptOptions };
    const { ptm } = createPassThrough("message", { props: passThroughProps });
    const mergeProps = useMergeProps();
    const [visible, setVisible] = React.useState(true);

    React.useEffect(() => {
      if (!life) return;
      const timer = setTimeout(() => setVisible(false), life);
      return () => clearTimeout(timer);
    }, [life]);

    const close = (event: React.SyntheticEvent) => {
      setVisible(false);
      onClose?.({ originalEvent: event });
    };

    const resolvedIcon =
      icon ??
      (DEFAULT_ICON_CLASS[severity] ? (
        <i className={DEFAULT_ICON_CLASS[severity]} aria-hidden="true" />
      ) : null);

    if (!visible) return null;

    const hasCustomContent = Boolean(content);
    const customContent = hasCustomContent
      ? typeof content === "function"
        ? content({ ...props, severity })
        : content
      : undefined;
    const messageText = text ?? children;

    return (
      <div
        ref={ref}
        {...mergeProps(
          {
            className: [cx("root", { severity }), className].filter(Boolean).join(" "),
            role: "alert",
            "aria-live": "polite",
            "aria-atomic": "true",
            "data-severity": severity,
            "data-p": severity,
          },
          rest,
          ptm("root")
        )}
      >
        {hasCustomContent ? (
          customContent
        ) : (
          <div {...mergeProps({ className: cx("contentWrapper") }, ptm("contentWrapper"))}>
            <div {...mergeProps({ className: cx("content"), "data-p": severity }, ptm("content"))}>
              {resolvedIcon && (
                <span {...mergeProps({ className: cx("icon"), "data-p": severity }, ptm("icon"))}>
                  {resolvedIcon}
                </span>
              )}
              <span {...mergeProps({ className: cx("text"), "data-p": severity }, ptm("text"))}>
                {messageText}
              </span>
              {closable && (
                <button
                  type="button"
                  {...mergeProps(
                    {
                      className: cx("closeButton"),
                      "aria-label": closeAriaLabel,
                      "data-p": severity,
                      onClick: close,
                    },
                    ptm("closeButton")
                  )}
                >
                  <span
                    {...mergeProps(
                      { className: cx("closeIcon"), "data-p": severity, "aria-hidden": "true" },
                      ptm("closeIcon")
                    )}
                  >
                    {closeIcon ?? <>&times;</>}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);
