import {
  Directive,
  ElementRef,
  inject,
  input,
  OnChanges,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  SimpleChanges,
} from "@angular/core";
import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import { getFocusableElements } from "@ultimate/uix-utils/dom";
import { registerHiddenAccessible } from "@ultimate/uix-styled";
import { ngCoreStyleSheetFor } from "../basecomponent/style-sheet";

const NON_SENTINEL_SELECTOR = ':not(.u-hidden-focusable):not([data-u-hidden-focusable="true"])';

/**
 * Traps `Tab`/`Shift+Tab` focus inside the host, wrapping at the first and last
 * focusable descendants. Focusable descendants are resolved with the shared
 * `@ultimate/uix-utils` helper; the hidden sentinels add outside-entry
 * redirection without duplicating that query.
 *
 * The sentinels and shared hidden-accessible style are browser-only. The
 * `uFocusTrapDisabled` input removes them and disables keyboard wrapping; it
 * is used by overlays such as `UDialog` when their modal trap is off.
 */
@Directive({
  selector: "[uFocusTrap]",
  standalone: true,
  host: {
    "(keydown.tab)": "onTab($event)",
    "(keydown.shift.tab)": "onShiftTab($event)",
  },
})
export class UFocusTrap implements OnInit, OnChanges, OnDestroy {
  private readonly el: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  /** Disables focus trapping when `true`. */
  uFocusTrapDisabled = input(false);

  private firstSentinel?: HTMLElement;
  private lastSentinel?: HTMLElement;

  ngOnInit(): void {
    this.createSentinels();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes["uFocusTrapDisabled"]) return;
    if (this.uFocusTrapDisabled()) this.removeSentinels();
    else this.createSentinels();
  }

  ngOnDestroy(): void {
    this.removeSentinels();
  }

  private getBoundaryElements(): { first: HTMLElement; last: HTMLElement } | undefined {
    const focusable = getFocusableElements(
      this.el.nativeElement,
      NON_SENTINEL_SELECTOR
    ) as HTMLElement[];
    if (focusable.length === 0) return undefined;
    return { first: focusable[0], last: focusable[focusable.length - 1] };
  }

  protected onTab(event: Event): void {
    if (this.uFocusTrapDisabled()) return;
    const boundary = this.getBoundaryElements();
    if (boundary && this.el.nativeElement.ownerDocument.activeElement === boundary.last) {
      event.preventDefault();
      boundary.first.focus();
    }
  }

  protected onShiftTab(event: Event): void {
    if (this.uFocusTrapDisabled()) return;
    const boundary = this.getBoundaryElements();
    if (boundary && this.el.nativeElement.ownerDocument.activeElement === boundary.first) {
      event.preventDefault();
      boundary.last.focus();
    }
  }

  private createSentinels(): void {
    if (
      !isPlatformBrowser(this.platformId) ||
      this.uFocusTrapDisabled() ||
      this.firstSentinel ||
      this.lastSentinel
    ) {
      return;
    }
    const host = this.el.nativeElement;
    registerHiddenAccessible(ngCoreStyleSheetFor(this.document));
    this.firstSentinel = this.createSentinel((event) => {
      const related = event.relatedTarget as HTMLElement | null;
      const target =
        related === this.lastSentinel || !host.contains(related)
          ? this.getBoundaryElements()?.first
          : this.getBoundaryElements()?.last;
      target?.focus();
    });
    this.lastSentinel = this.createSentinel((event) => {
      const related = event.relatedTarget as HTMLElement | null;
      const target =
        related === this.firstSentinel || !host.contains(related)
          ? this.getBoundaryElements()?.last
          : this.getBoundaryElements()?.first;
      target?.focus();
    });
    host.prepend(this.firstSentinel);
    host.append(this.lastSentinel);
  }

  private createSentinel(onFocus: (event: FocusEvent) => void): HTMLElement {
    const sentinel = this.el.nativeElement.ownerDocument.createElement("span");
    sentinel.className = "u-hidden-accessible u-hidden-focusable";
    sentinel.tabIndex = 0;
    sentinel.setAttribute("role", "presentation");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.setAttribute("data-u-hidden-accessible", "true");
    sentinel.setAttribute("data-u-hidden-focusable", "true");
    sentinel.addEventListener("focus", onFocus);
    return sentinel;
  }

  private removeSentinels(): void {
    this.firstSentinel?.remove();
    this.lastSentinel?.remove();
    this.firstSentinel = undefined;
    this.lastSentinel = undefined;
  }
}
