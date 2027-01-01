import * as React from "react";
import {
  createPassThrough,
  useComponentBase,
  useMergeProps,
  type PassThrough,
  type PassThroughOptions,
} from "@ultimate/react-core";
import { terminalEventBus, type UTerminalCommand } from "./terminal-event-bus";
import { terminalStyleModule } from "./terminal-style";

export interface UTerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  welcomeMessage?: string;
  prompt?: string;
  className?: string;
  /** Drops the component classes and skips style registration. */
  unstyled?: boolean;
  /** Attributes for the terminal's elements by section. */
  pt?: PassThrough;
  /** How `pt` sections and props are merged. */
  ptOptions?: PassThroughOptions;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `Terminal` component (real
 * source: `components/lib/terminal/Terminal.js`/`TerminalBase.js`).
 * Confirmed against real source: extends the bare `ComponentBase` tier (no
 * CVA) — a text-based command-input/output-log display, not a standard
 * form control. Real source's own command interpretation is fully
 * pluggable: `Terminal` only echoes submitted commands and any response
 * published on `TerminalService`; the actual command handler lives
 * entirely in consuming application code, subscribing to this port's own
 * `terminalEventBus`'s `"command"` event and calling
 * `terminalEventBus.emit("response", text)`.
 *
 * This port keeps real source's up-arrow command-history recall
 * (`ArrowUp` cycling through prior commands), Enter-to-submit behavior,
 * root attribute forwarding, `unstyled`, and `pt`/`ptOptions`.
 */
export const UTerminal = React.forwardRef<HTMLDivElement, UTerminalProps>(
  function UTerminal(props, ref) {
    const { welcomeMessage, prompt = "$", className, unstyled, pt, ptOptions, ...rest } = props;
    const { cx } = useComponentBase({
      componentName: "terminal",
      styleModule: terminalStyleModule,
      unstyled,
    });
    const { ptm } = createPassThrough("terminal", { props: { ...props, pt, ptOptions } });
    const mergeProps = useMergeProps();
    const [commandText, setCommandText] = React.useState("");
    const [commands, setCommands] = React.useState<UTerminalCommand[]>([]);
    const [historyIndex, setHistoryIndex] = React.useState(0);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const containerRef = React.useRef<HTMLDivElement | null>(null);

    const setContainerRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    React.useEffect(() => {
      const onResponse = (response: unknown) => {
        setCommands((prev) => {
          if (prev.length === 0) return prev;
          const next = [...prev];
          next[next.length - 1] = { ...next[next.length - 1], response: response as string };
          return next;
        });
      };
      const onClear = () => {
        setCommands([]);
        setHistoryIndex(0);
      };
      terminalEventBus.on("response", onResponse);
      terminalEventBus.on("clear", onClear);
      return () => {
        terminalEventBus.off("response", onResponse);
        terminalEventBus.off("clear", onClear);
      };
    }, []);

    React.useEffect(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    });

    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === "ArrowUp") {
        if (commands.length) {
          const prevIndex = historyIndex - 1 < 0 ? commands.length - 1 : historyIndex - 1;
          setHistoryIndex(prevIndex);
          setCommandText(commands[prevIndex].text);
        }
        return;
      }
      if (event.key === "Enter" && commandText) {
        const text = commandText;
        setCommands((prev) => [...prev, { text }]);
        setHistoryIndex((prev) => prev + 1);
        setCommandText("");
        terminalEventBus.emit("command", text);
      }
    };

    return (
      <div
        ref={setContainerRef}
        {...mergeProps(
          {
            className: [cx("root"), className].filter(Boolean).join(" "),
            onClick: () => inputRef.current?.focus(),
          },
          rest,
          ptm("root")
        )}
      >
        {welcomeMessage && (
          <div {...mergeProps({ className: cx("welcomeMessage") }, ptm("welcomeMessage"))}>
            {welcomeMessage}
          </div>
        )}
        <div {...mergeProps({ className: cx("commandList") }, ptm("content"))}>
          {commands.map((command, index) => (
            // matches real source's own text+index key
            <div
              key={`${command.text}_${index}`}
              {...mergeProps({ className: cx("command") }, ptm("commands"))}
            >
              <span {...mergeProps({ className: cx("promptLabel") }, ptm("prompt"))}>
                {prompt}&nbsp;
              </span>
              <span {...mergeProps({ className: cx("commandValue") }, ptm("command"))}>
                {command.text}
              </span>
              <div
                {...mergeProps(
                  { className: cx("commandResponse"), "aria-live": "polite" },
                  ptm("response")
                )}
              >
                {command.response}
              </div>
            </div>
          ))}
        </div>
        <div {...mergeProps({ className: cx("prompt") }, ptm("container"))}>
          <span {...mergeProps({ className: cx("promptLabel") }, ptm("prompt"))}>
            {prompt}&nbsp;
          </span>
          <input
            ref={inputRef}
            {...mergeProps(
              {
                type: "text",
                autoComplete: "off",
                className: cx("promptValue"),
                value: commandText,
                onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                  setCommandText(e.target.value),
                onKeyDown,
              },
              ptm("commandText")
            )}
          />
        </div>
      </div>
    );
  }
);
