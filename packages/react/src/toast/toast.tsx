import * as React from "react";
import {
  Portal,
  createPassThrough,
  useComponentBase,
  useMergeProps,
  useZIndex,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { createMotion, type MotionOptions } from "@ultimate/uix-motion";
import { toastStyleModule } from "./toast-style";

export interface UToastMessageOptions {
  severity?: "success" | "info" | "warn" | "error" | "secondary" | "contrast";
  summary?: string;
  detail?: string;
  /** Milliseconds before auto-dismissal; ignored when `sticky` is true. `0` falls back to `life || 3000` (PrimeReact parity). */
  life?: number;
  /** When true, the message never auto-dismisses. */
  sticky?: boolean;
  /** Whether the message shows a manual close button. Defaults to true. */
  closable?: boolean;
  /** Optional custom/headless message content or render function. */
  content?:
    | React.ReactNode
    | ((props: { message: UToastMessageOptions; close: () => void }) => React.ReactNode);
  [extra: string]: unknown;
}

interface ToastEntry extends UToastMessageOptions {
  /** Internal identity; kept apart from any caller-supplied `id`. */
  uid: number;
  raw: UToastMessageOptions;
  /** Set by `remove`/`clear`; the item then plays its leave motion. */
  leaving?: boolean;
}

let nextId = 0;

/** Imperative handle exposed via `ref` — matches PrimeReact's `show`/`remove`/`clear` shape. */
export interface UToastHandle {
  /** Queues one or more toast notifications — safe to call repeatedly for a stacked set of notifications. */
  show: (message: UToastMessageOptions | UToastMessageOptions[]) => void;
  /** Removes a specific queued/displayed message (by object reference or matching `id`). */
  remove: (message: UToastMessageOptions) => void;
  /** Clears every queued/displayed message. */
  clear: () => void;
}

export interface UToastProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "className"> {
  position?:
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top-center"
    | "bottom-center"
    | "center";
  life?: number;
  className?: string;
  /** Target element for portal rendering. Defaults to `"self"` (in-place fixed positioning). */
  appendTo?: HTMLElement | "self" | (() => HTMLElement) | undefined;
  /** Base zIndex value to use in layering. */
  baseZIndex?: number;
  /** Whether to automatically manage layering via `useZIndex`. */
  autoZIndex?: boolean;
  /** Renders the instance without Ultimate's classes and styles. */
  unstyled?: boolean;
  /** Pass-through attributes for internal DOM sections. */
  pt?: PassThrough;
  /** Pass-through merge configuration. */
  ptOptions?: PassThroughOptions;
  /** Options forwarded to `@ultimate/uix-motion` `createMotion`. */
  motionOptions?: MotionOptions;
}

interface ToastMessageItemProps {
  entry: ToastEntry;
  defaultLife: number;
  onRemove: (id: number) => void;
  cx: (key: string, params?: Record<string, unknown>) => string | undefined;
  ptm: (key?: string, params?: Record<string, unknown>) => Record<string, unknown>;
  mergeProps: ReturnType<typeof useMergeProps>;
  motionOptions?: MotionOptions;
}

function ToastMessageItem({
  entry,
  defaultLife,
  onRemove,
  cx,
  ptm,
  mergeProps,
  motionOptions,
}: ToastMessageItemProps): React.ReactElement {
  const itemRef = React.useRef<HTMLDivElement | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const durationRef = React.useRef<number>(0);
  const leavingRef = React.useRef<boolean>(false);
  const motionRef = React.useRef<ReturnType<typeof createMotion> | null>(null);
  // Refs keep consumer re-renders (new object and function identities) from
  // restarting the timer or the enter motion.
  const onRemoveRef = React.useRef(onRemove);
  onRemoveRef.current = onRemove;
  const motionOptionsRef = React.useRef<MotionOptions>({});
  motionOptionsRef.current = { ...ptm("motion"), ...motionOptions };

  const stopTimer = React.useCallback(() => {
    if (timerRef.current !== undefined) {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
  }, []);

  const getMotion = React.useCallback(() => {
    if (!motionRef.current && itemRef.current) {
      motionRef.current = createMotion(itemRef.current, {
        name: "u-toast-message",
        ...motionOptionsRef.current,
      });
    }
    return motionRef.current;
  }, []);

  const dismiss = React.useCallback(() => {
    if (leavingRef.current) return;
    stopTimer();
    const motion = getMotion();
    if (!motion) {
      onRemoveRef.current(entry.uid);
      return;
    }
    leavingRef.current = true;
    void motion.leave().then(() => onRemoveRef.current(entry.uid));
  }, [entry.uid, getMotion, stopTimer]);

  React.useEffect(() => {
    void getMotion()?.enter();
    return () => {
      motionRef.current?.cancel();
      motionRef.current = null;
    };
  }, [getMotion]);

  React.useEffect(() => {
    if (entry.sticky || leavingRef.current) return;
    // Match PrimeReact (`ToastMessage.js`): `life || 3000` so 0 falls back to default.
    durationRef.current = entry.life || defaultLife || 3000;
    timerRef.current = setTimeout(dismiss, durationRef.current);
    return stopTimer;
  }, [entry.sticky, entry.life, defaultLife, dismiss, stopTimer]);

  React.useEffect(() => {
    if (entry.leaving) dismiss();
  }, [entry.leaving, dismiss]);

  const handleMouseEnter = () => {
    stopTimer();
  };

  const handleMouseLeave = () => {
    // Match PrimeReact: leaving the message restarts its full life.
    if (entry.sticky || leavingRef.current || timerRef.current !== undefined) return;
    timerRef.current = setTimeout(dismiss, durationRef.current);
  };

  const context = { message: entry.raw };

  return (
    <div
      {...mergeProps(
        {
          ref: itemRef,
          className: cx("message", { severity: entry.severity }),
          role: "alert",
          "aria-live": "assertive",
          "aria-atomic": "true",
          onMouseEnter: handleMouseEnter,
          onMouseLeave: handleMouseLeave,
        },
        ptm("message", { context })
      )}
    >
      <div {...mergeProps({ className: cx("messageContent") }, ptm("messageContent", { context }))}>
        {entry.content ? (
          typeof entry.content === "function" ? (
            entry.content({ message: entry.raw, close: dismiss })
          ) : (
            entry.content
          )
        ) : (
          <div {...mergeProps({ className: cx("messageText") }, ptm("messageText", { context }))}>
            {entry.summary && (
              <div {...mergeProps({ className: cx("summary") }, ptm("summary", { context }))}>
                {entry.summary}
              </div>
            )}
            {entry.detail && (
              <div {...mergeProps({ className: cx("detail") }, ptm("detail", { context }))}>
                {entry.detail}
              </div>
            )}
          </div>
        )}
        {entry.closable !== false && (
          <button
            {...mergeProps(
              {
                type: "button",
                className: cx("closeButton"),
                "aria-label": "Close",
                onClick: dismiss,
              },
              ptm("closeButton", { context })
            )}
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Toast` component.
 * Exposes `show`/`remove`/`clear` via ref, supports custom/headless `content`,
 * pause-on-hover, `@ultimate/uix-motion` enter/leave transitions, `Portal`
 * (`appendTo`, default `"self"`) and `useZIndex` stacking, forwarded root
 * attributes, `pt`/`ptOptions`, `unstyled`, and Aura tokens via
 * `@ultimate/uix-styles/toast`.
 *
 * Group routing is intentionally absent per working-log ruling 2026-11-20
 * (PrimeReact runtime has no group routing; `N + reference defect`).
 */
export const UToast = React.forwardRef<UToastHandle, UToastProps>(function UToast(
  {
    position = "top-right",
    life = 3000,
    className,
    appendTo = "self",
    baseZIndex = 0,
    autoZIndex = true,
    unstyled,
    pt,
    ptOptions,
    motionOptions,
    ...rest
  },
  ref
) {
  const { cx } = useComponentBase({
    componentName: "toast",
    styleModule: toastStyleModule,
    unstyled,
  });
  const resolvedProps = {
    motionOptions,
    position,
    life,
    className,
    appendTo,
    baseZIndex,
    autoZIndex,
    unstyled,
    pt,
    ptOptions,
  };
  const { ptm } = createPassThrough("toast", { props: resolvedProps });
  const mergeProps = useMergeProps();
  const { set: setZIndex, clear: clearZIndex } = useZIndex();

  const [messages, setMessages] = React.useState<ToastEntry[]>([]);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const zIndexAppliedRef = React.useRef(false);
  const zIndexNodeRef = React.useRef<HTMLDivElement | null>(null);

  const removeById = React.useCallback((uid: number) => {
    setMessages((prev) => prev.filter((m) => m.uid !== uid));
  }, []);

  const push = React.useCallback((message: UToastMessageOptions) => {
    const uid = nextId++;
    const entry: ToastEntry = { ...message, uid, raw: message };
    setMessages((prev) => [...prev, entry]);
  }, []);

  const removeMessage = React.useCallback((message: UToastMessageOptions) => {
    setMessages((prev) => {
      // Exactly one message: the same object first, otherwise a matching caller `id`.
      let index = prev.findIndex((m) => !m.leaving && m.raw === message);
      if (index < 0 && message?.["id"] !== undefined) {
        index = prev.findIndex((m) => !m.leaving && m.raw["id"] === message["id"]);
      }
      return index < 0 ? prev : prev.map((m, i) => (i === index ? { ...m, leaving: true } : m));
    });
  }, []);

  React.useImperativeHandle(
    ref,
    () => ({
      show: (message) => {
        const list = Array.isArray(message) ? message : [message];
        list.forEach(push);
      },
      remove: removeMessage,
      clear: () => {
        setMessages((prev) => prev.map((m) => ({ ...m, leaving: true })));
      },
    }),
    [push, removeMessage]
  );

  React.useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    zIndexNodeRef.current = node;
    if (messages.length > 0 && autoZIndex) {
      if (!zIndexAppliedRef.current) {
        setZIndex("toast", node, baseZIndex || undefined);
        zIndexAppliedRef.current = true;
      }
    } else if (zIndexAppliedRef.current) {
      clearZIndex(node);
      zIndexAppliedRef.current = false;
    }
  }, [messages.length, autoZIndex, baseZIndex, setZIndex, clearZIndex]);

  React.useEffect(() => {
    return () => {
      // Read at cleanup time: a portalled root does not exist yet on mount.
      const node = zIndexNodeRef.current;
      if (node && zIndexAppliedRef.current) {
        clearZIndex(node);
        zIndexAppliedRef.current = false;
      }
    };
  }, [clearZIndex]);

  const rootProps = mergeProps(
    rest as Record<string, unknown>,
    {
      ref: rootRef,
      className: [cx("root", { position }), className].filter(Boolean).join(" ") || undefined,
    },
    ptm("root", { context: { position } })
  );

  const element = (
    <div {...rootProps}>
      {messages.map((entry) => (
        <ToastMessageItem
          key={entry.uid}
          entry={entry}
          defaultLife={life}
          onRemove={removeById}
          cx={cx}
          ptm={ptm}
          mergeProps={mergeProps}
          motionOptions={motionOptions}
        />
      ))}
    </div>
  );

  if (appendTo === "self") {
    return element;
  }

  return <Portal appendTo={appendTo} visible element={element} />;
});
