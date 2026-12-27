import * as React from "react";
import { createMotion, type MotionOptions } from "@ultimate/uix-motion";
import { classNames } from "@ultimate/uix-utils";
import { deepEquals, isNotEmpty } from "@ultimate/uix-utils/object";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  renderIcon,
  UCheckIcon,
  UTimesIcon,
  type PassThrough,
  type PassThroughOptions,
  type UIconSlotProps,
  type UIconSource,
} from "@ultimate/react-core";
import { UExclamationTriangleIcon, UInfoCircleIcon, UTimesCircleIcon } from "./messages-icons";
import { messagesStyleModule } from "./messages-style";

export type UMessagesSeverity = "success" | "info" | "warn" | "error" | "secondary" | "contrast";

export type UMessagesPassThroughSection =
  | Record<string, unknown>
  | string
  | string[]
  | ((options: UMessagesPassThroughMethodOptions) => Record<string, unknown> | string | string[]);

export interface UMessagesPassThroughMethodOptions {
  props?: UMessagesProps;
  state?: UMessagesState;
  hostName?: string;
  index?: number;
}

export interface UMessagesPassThroughOptions {
  root?: UMessagesPassThroughSection;
  wrapper?: UMessagesPassThroughSection;
  icon?: UMessagesPassThroughSection;
  summary?: UMessagesPassThroughSection;
  detail?: UMessagesPassThroughSection;
  button?: UMessagesPassThroughSection;
  buttonIcon?: UMessagesPassThroughSection;
  buttonicon?: UMessagesPassThroughSection;
  transition?: MotionOptions | ((options: UMessagesPassThroughMethodOptions) => MotionOptions);
}

export interface UMessagesMessage {
  /** Unique identifier for the message. */
  id?: string;
  /** Visual severity variant. */
  severity?: UMessagesSeverity;
  /** Summary heading displayed before detail. */
  summary?: React.ReactNode;
  /** Detail text or element displayed after summary. */
  detail?: React.ReactNode;
  /** Custom content replacing icon, summary, and detail. */
  content?: React.ReactNode;
  /** Whether the message shows a manual close button (default `true`). */
  closable?: boolean;
  /** Custom close button icon: a class string, an element, or a function of the icon props. */
  closeIcon?: UIconSource;
  /** Accessible label for the close button (default `"Close"`). */
  closeAriaLabel?: string;
  /** When true, the message does not auto-dismiss. */
  sticky?: boolean;
  /** Delay in milliseconds before auto-dismissal when not sticky (default `3000`). */
  life?: number;
  /** Icon replacing the default severity icon: a class string, an element, or a function. */
  icon?: UIconSource;
  /** Additional class name for the message root element. */
  className?: string;
  /** Inline style for the message root element. */
  style?: React.CSSProperties;
  /** Additional class name for the inner wrapper element. */
  contentClassName?: string;
  /** Inline style for the inner wrapper element. */
  contentStyle?: React.CSSProperties;
  /** Per-message pass-through overrides. */
  pt?: PassThrough<UMessagesPassThroughOptions>;
  /** Per-message pass-through options. */
  ptOptions?: PassThroughOptions;
  /** Renders the message instance without Ultimate's classes and styles. */
  unstyled?: boolean;
}

export interface UMessagesEntry {
  _pId: number;
  message: UMessagesMessage;
  leaving?: boolean;
}

export interface UMessagesState {
  messages: UMessagesEntry[];
}

export interface UMessagesHandle {
  /** Appends one or more messages to the collection. */
  show: (message: UMessagesMessage | UMessagesMessage[]) => void;
  /** Replaces all currently displayed messages. */
  replace: (message: UMessagesMessage | UMessagesMessage[]) => void;
  /** Removes one or more messages by internal `_pId`, `id`, or deep equality. */
  remove: (
    message: UMessagesMessage | UMessagesEntry | Array<UMessagesMessage | UMessagesEntry>
  ) => void;
  /** Removes all currently displayed messages. */
  clear: () => void;
  /** Returns the container `<div>` element. */
  getElement: () => HTMLDivElement | null;
}

export interface UMessagesProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  /** Motion options passed to `@ultimate/uix-motion`'s `createMotion` for enter/leave transitions. */
  transitionOptions?: MotionOptions;
  /** Callback invoked when a message is removed (manual close, expiry, or imperative `remove`). */
  onRemove?: (message: UMessagesMessage) => void;
  /** Callback invoked when a message is clicked. */
  onClick?: (message: UMessagesMessage) => void;
  /** Pass-through attributes for component sections. */
  pt?: PassThrough<UMessagesPassThroughOptions>;
  /** Configuration options for pass-through merging (ADR-077). */
  ptOptions?: PassThroughOptions;
  /** Renders the instance without Ultimate's classes and styles (ADR-085). */
  unstyled?: boolean;
}

let messageIdx = 0;

const DEFAULT_ICON: Record<string, React.ReactElement> = {
  info: <UInfoCircleIcon />,
  success: <UCheckIcon />,
  warn: <UExclamationTriangleIcon />,
  error: <UTimesCircleIcon />,
};

interface UIMessageItemProps {
  entry: UMessagesEntry;
  index: number;
  hostName: string;
  transitionOptions?: MotionOptions;
  cx: (key: string, params?: Record<string, unknown>) => string | undefined;
  ptm: (key?: string, params?: Record<string, unknown>) => Record<string, unknown>;
  ptmo: (obj?: unknown, key?: string, params?: Record<string, unknown>) => Record<string, unknown>;
  onClick?: (message: UMessagesMessage) => void;
  onRequestClose: (entry: UMessagesEntry) => void;
  onExited: (pId: number) => void;
}

function isMessageEntry(value: UMessagesMessage | UMessagesEntry): value is UMessagesEntry {
  return (
    typeof value === "object" &&
    value !== null &&
    "_pId" in value &&
    "message" in value &&
    typeof (value as UMessagesEntry)._pId === "number"
  );
}

const UIMessageItem = React.memo(function UIMessageItem({
  entry,
  index,
  hostName,
  transitionOptions,
  cx: parentCx,
  ptm,
  ptmo,
  onClick,
  onRequestClose,
  onExited,
}: UIMessageItemProps) {
  const mergeProps = useMergeProps();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const motionRef = React.useRef<ReturnType<typeof createMotion> | null>(null);
  const onExitedRef = React.useRef(onExited);
  onExitedRef.current = onExited;
  const onRequestCloseRef = React.useRef(onRequestClose);
  onRequestCloseRef.current = onRequestClose;
  const transitionOptionsRef = React.useRef(transitionOptions);
  transitionOptionsRef.current = transitionOptions;
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const exitStartedRef = React.useRef(false);

  const msg = entry.message;
  const {
    severity,
    content,
    summary,
    detail,
    closable,
    life,
    sticky,
    className: msgClassName,
    style: msgStyle,
    contentClassName,
    contentStyle,
    icon: msgIcon,
    closeIcon: msgCloseIcon,
    closeAriaLabel = "Close",
    pt: msgPt,
    ptOptions: msgPtOptions,
    unstyled: msgUnstyled,
  } = msg;
  // The message's own pt merges with the message's own ptOptions.
  const messagePtmo = msgPtOptions
    ? createPassThrough("messages", { props: { ptOptions: msgPtOptions } }).ptmo
    : ptmo;

  const isMessageUnstyled = msgUnstyled === true;
  const cx = (key: string, params?: Record<string, unknown>) =>
    isMessageUnstyled ? undefined : parentCx(key, params);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    if (sticky || entry.leaving) {
      clearTimer();
      return;
    }
    const delay = life || 3000;
    timerRef.current = setTimeout(() => {
      onRequestCloseRef.current(entry);
    }, delay);
    return clearTimer;
  }, [clearTimer, entry, life, sticky]);

  React.useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const opts = transitionOptionsRef.current;
    // `createMotion` throws when both directions are off.
    if (opts?.enter === false && opts.leave === false) return;
    const motion = createMotion(element, {
      name: "u-message",
      ...opts,
      onAfterEnter: (event) => {
        opts?.onAfterEnter?.(event);
      },
      onAfterLeave: (event) => {
        opts?.onAfterLeave?.(event);
        onExitedRef.current(entry._pId);
      },
    });
    motionRef.current = motion;
    void motion.enter();

    return () => {
      motion.cancel();
      motionRef.current = null;
    };
  }, [entry._pId]);

  React.useEffect(() => {
    if (!entry.leaving || exitStartedRef.current) return;
    exitStartedRef.current = true;
    clearTimer();

    const opts = transitionOptionsRef.current;
    if (opts?.leave === false) {
      onExitedRef.current(entry._pId);
      return;
    }

    const motion = motionRef.current;
    if (!motion) {
      onExitedRef.current(entry._pId);
      return;
    }

    void motion.leave();
  }, [clearTimer, entry._pId, entry.leaving]);

  const params = { index };
  const parentParams = { ...params, hostName };

  const getPTOptions = (key: string) => ptm(key, parentParams);

  const handleClose = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    clearTimer();
    onRequestClose(entry);
  };

  const handleClick = () => {
    onClick?.(msg);
  };

  const iconProps = mergeProps(
    { className: cx("uimessage.icon"), "aria-hidden": true },
    getPTOptions("icon"),
    messagePtmo(msgPt, "icon", { ...params, hostName })
  );

  const iconSource = msgIcon ?? (severity ? DEFAULT_ICON[severity] : undefined);

  const summaryProps = mergeProps(
    { className: cx("uimessage.summary") },
    getPTOptions("summary"),
    messagePtmo(msgPt, "summary", { ...params, hostName })
  );

  const detailProps = mergeProps(
    { className: cx("uimessage.detail") },
    getPTOptions("detail"),
    messagePtmo(msgPt, "detail", { ...params, hostName })
  );

  const buttonIconProps = mergeProps(
    { className: cx("uimessage.buttonIcon"), "aria-hidden": true },
    getPTOptions("buttonIcon"),
    messagePtmo(msgPt, "buttonIcon", { ...params, hostName })
  );

  const buttonProps = mergeProps(
    {
      type: "button",
      className: cx("uimessage.button"),
      "aria-label": closeAriaLabel,
      onClick: handleClose,
    },
    getPTOptions("button"),
    messagePtmo(msgPt, "button", { ...params, hostName })
  );

  const wrapperProps = mergeProps(
    {
      className: classNames(contentClassName, cx("uimessage.wrapper")),
      style: contentStyle,
    },
    getPTOptions("wrapper"),
    messagePtmo(msgPt, "wrapper", { ...params, hostName })
  );

  const rootProps = mergeProps(
    {
      className: classNames(msgClassName, cx("uimessage.root", { severity })),
      style: msgStyle,
      role: "alert",
      "aria-live": "assertive",
      "aria-atomic": "true",
      "data-severity": severity,
      onClick: handleClick,
    },
    getPTOptions("root"),
    messagePtmo(msgPt, "root", { ...params, hostName })
  );

  return (
    <div ref={rootRef} {...rootProps}>
      <div {...wrapperProps}>
        {content ?? (
          <>
            {iconSource && renderIcon(iconSource, iconProps as UIconSlotProps)}
            <span {...summaryProps}>{summary}</span>
            <span {...detailProps}>{detail}</span>
          </>
        )}
        {closable !== false && (
          <button {...buttonProps}>
            {renderIcon(msgCloseIcon ?? <UTimesIcon />, buttonIconProps as UIconSlotProps)}
          </button>
        )}
      </div>
    </div>
  );
});

/**
 * In-flow multi-notice container with an imperative ref API (`show`, `replace`,
 * `remove`, `clear`, `getElement`), matching PrimeReact 10.9.9 `Messages`.
 *
 * Uses `@ultimate/uix-motion`'s `createMotion` for enter/exit transitions instead
 * of `react-transition-group`. Exposes `buttonIcon` (typed) with case-insensitive
 * matching via `@ultimate/react-core`'s `createPassThrough`.
 */
export const UMessages = React.memo(
  React.forwardRef<UMessagesHandle, UMessagesProps>(function UMessages(props, ref) {
    const {
      id,
      className,
      style,
      transitionOptions,
      onRemove,
      onClick,
      pt,
      ptOptions,
      unstyled,
      ...rest
    } = props;

    const mergeProps = useMergeProps();
    const { cx } = useComponentBase({
      componentName: "messages",
      styleModule: messagesStyleModule,
      unstyled,
      additionalPresetKeys: ["message"],
    });
    const [messagesState, setMessagesState] = React.useState<UMessagesEntry[]>([]);
    const messagesRef = React.useRef<UMessagesEntry[]>(messagesState);
    messagesRef.current = messagesState;
    const elementRef = React.useRef<HTMLDivElement | null>(null);
    const onRemoveRef = React.useRef(onRemove);
    onRemoveRef.current = onRemove;
    const removedIdsRef = React.useRef(new Set<number>());

    const state: UMessagesState = { messages: messagesState };
    const metaData = { props: { ...props, pt, ptOptions }, state };
    const { ptm, ptmo } = createPassThrough("messages", metaData);

    const assignIdentifiers = React.useCallback(
      (
        currentState: UMessagesEntry[],
        messageInfo: UMessagesMessage | UMessagesMessage[],
        copy: boolean
      ): UMessagesEntry[] => {
        if (!messageInfo) return copy ? currentState : [];
        const list = Array.isArray(messageInfo) ? messageInfo : [messageInfo];
        const nextEntries = list.map((message) => ({
          _pId: messageIdx++,
          message,
          leaving: false,
        }));
        return copy ? [...currentState, ...nextEntries] : nextEntries;
      },
      []
    );

    const handleExited = React.useCallback((pId: number) => {
      removedIdsRef.current.delete(pId);
      setMessagesState((prev) => prev.filter((entry) => entry._pId !== pId));
    }, []);

    const requestRemoveById = React.useCallback((targets: UMessagesEntry[]) => {
      if (targets.length === 0) return;
      const targetIds = new Set(targets.map((t) => t._pId));

      setMessagesState((prev) =>
        prev.map((entry) => (targetIds.has(entry._pId) ? { ...entry, leaving: true } : entry))
      );

      for (const target of targets) {
        if (!removedIdsRef.current.has(target._pId)) {
          removedIdsRef.current.add(target._pId);
          onRemoveRef.current?.(target.message);
        }
      }
    }, []);

    const show = React.useCallback(
      (messageInfo: UMessagesMessage | UMessagesMessage[]) => {
        if (!messageInfo) return;
        setMessagesState((prev) => assignIdentifiers(prev, messageInfo, true));
      },
      [assignIdentifiers]
    );

    const replace = React.useCallback(
      (messageInfo: UMessagesMessage | UMessagesMessage[]) => {
        removedIdsRef.current.clear();
        setMessagesState((prev) => assignIdentifiers(prev, messageInfo, false));
      },
      [assignIdentifiers]
    );

    const remove = React.useCallback(
      (
        messageInfo: UMessagesMessage | UMessagesEntry | Array<UMessagesMessage | UMessagesEntry>
      ) => {
        if (!messageInfo) return;
        const targets = Array.isArray(messageInfo) ? messageInfo : [messageInfo];
        const current = messagesRef.current;
        const matched: UMessagesEntry[] = [];

        for (const entry of current) {
          const isMatch = targets.some((target) => {
            // As in PrimeReact, an entry names one message by its `_pId`.
            if (isMessageEntry(target)) {
              return entry._pId === target._pId;
            }
            if (isNotEmpty(target.id) && isNotEmpty(entry.message.id)) {
              return entry.message.id === target.id;
            }
            return deepEquals(entry.message, target);
          });
          if (isMatch) {
            matched.push(entry);
          }
        }

        if (matched.length > 0) {
          requestRemoveById(matched);
        } else {
          for (const target of targets) {
            onRemoveRef.current?.(isMessageEntry(target) ? target.message : target);
          }
        }
      },
      [requestRemoveById]
    );

    const clear = React.useCallback(() => {
      setMessagesState((prev) => {
        if (prev.length === 0) return prev;
        return prev.map((entry) => (entry.leaving ? entry : { ...entry, leaving: true }));
      });
    }, []);

    const handleRequestClose = React.useCallback(
      (entry: UMessagesEntry) => {
        requestRemoveById([entry]);
      },
      [requestRemoveById]
    );

    React.useImperativeHandle(
      ref,
      () => ({
        show,
        replace,
        remove,
        clear,
        getElement: () => elementRef.current,
      }),
      [show, replace, remove, clear]
    );

    const rootProps = mergeProps(
      {
        id,
        className: classNames(cx("root"), className),
        style,
      },
      rest as Record<string, unknown>,
      ptm("root")
    );

    const transitionPt = ptm("transition") as MotionOptions | undefined;
    const resolvedTransitionOptions: MotionOptions | undefined =
      transitionOptions || transitionPt ? { ...transitionPt, ...transitionOptions } : undefined;

    return (
      <div ref={elementRef} {...rootProps}>
        {messagesState.map((entry, index) => (
          <UIMessageItem
            key={entry._pId}
            entry={entry}
            index={index}
            hostName="messages"
            transitionOptions={resolvedTransitionOptions}
            cx={cx}
            ptm={ptm}
            ptmo={ptmo}
            onClick={onClick}
            onRequestClose={handleRequestClose}
            onExited={handleExited}
          />
        ))}
      </div>
    );
  })
);

UMessages.displayName = "UMessages";
