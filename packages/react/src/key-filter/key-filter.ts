import * as React from "react";
import { isAndroid } from "@ultimate/uix-utils/dom";

export type UKeyFilterPattern =
  "pint" | "int" | "pnum" | "money" | "num" | "hex" | "email" | "alpha" | "alphanum";

/** PrimeReact's masks: each one is tested against a single character. */
const DEFAULT_MASKS: Record<UKeyFilterPattern, RegExp> = {
  pint: /[\d]/,
  int: /[\d-]/,
  pnum: /[\d.]/,
  money: /[\d.\s,]/,
  num: /[\d\-.]/,
  hex: /[0-9a-f]/i,
  email: /[a-z0-9_.\-@]/i,
  alpha: /[a-z_]/i,
  alphanum: /[a-z0-9_]/i,
};

export interface UseKeyFilterOptions {
  pattern?: RegExp | UKeyFilterPattern;
  validateOnly?: boolean;
  when?: boolean;
  /** With `validateOnly`, called on every input with whether the whole value matches. */
  onValidate?: (valid: boolean, event: Event) => void;
}

/** One shared instance, so the listeners are not rebound on every render. */
const ANY_CHARACTER = /./;

function resolveRegex(pattern: RegExp | UKeyFilterPattern | undefined): RegExp {
  if (pattern instanceof RegExp) return pattern;
  if (pattern && pattern in DEFAULT_MASKS) return DEFAULT_MASKS[pattern];
  return ANY_CHARACTER;
}

/**
 * Ultimate-owned adaptation of PrimeReact's `KeyFilter` helpers as a hook that filters typed and
 * pasted characters on an `<input>` or `<textarea>`. It composes with `UInputText` and
 * `UInputTextarea` through their forwarded ref (ADR-086) instead of a `keyfilter` prop. Android does
 * not report usable key codes, so there `beforeinput` replaces `keypress`.
 */
export function useKeyFilter(
  inputRef: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
  { pattern, validateOnly = false, when = true, onValidate }: UseKeyFilterOptions
): void {
  const regex = resolveRegex(pattern);
  const onValidateRef = React.useRef(onValidate);
  React.useEffect(() => {
    onValidateRef.current = onValidate;
  });

  React.useEffect(() => {
    const el: HTMLElement | null = inputRef.current;
    if (!el || !when) return;
    const android = isAndroid();

    const filterKey = (event: Event, key: string | null) => {
      // Dead keys can arrive as two characters; longer strings are named keys such as "Enter".
      if (key === null || key.length > 2) return;
      if (!regex.test(key)) event.preventDefault();
    };

    const onKeyPress = (event: KeyboardEvent) => {
      if (validateOnly || android) return;
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      filterKey(event, event.key);
    };

    const onBeforeInput = (event: Event) => {
      if (validateOnly || !android) return;
      filterKey(event, (event as InputEvent).data);
    };

    const onPaste = (event: ClipboardEvent) => {
      const clipboardData = event.clipboardData;
      if (validateOnly || !clipboardData) return;
      for (const char of clipboardData.getData("text")) {
        if (!regex.test(char)) {
          event.preventDefault();
          return;
        }
      }
    };

    const onInput = (event: Event) => {
      if (!validateOnly) return;
      const { value } = event.target as HTMLInputElement | HTMLTextAreaElement;
      onValidateRef.current?.(!value || regex.test(value), event);
    };

    el.addEventListener("keypress", onKeyPress);
    el.addEventListener("beforeinput", onBeforeInput);
    el.addEventListener("paste", onPaste);
    el.addEventListener("input", onInput);
    return () => {
      el.removeEventListener("keypress", onKeyPress);
      el.removeEventListener("beforeinput", onBeforeInput);
      el.removeEventListener("paste", onPaste);
      el.removeEventListener("input", onInput);
    };
  }, [inputRef, regex, validateOnly, when]);
}
