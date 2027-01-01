import {
  Directive,
  EmbeddedViewRef,
  TemplateRef,
  ViewContainerRef,
  booleanAttribute,
  effect,
  inject,
  input,
  numberAttribute,
  untracked,
} from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { alignTooltip, setAttributes, type TooltipSide } from "@ultimate/uix-utils/dom";
import { ZIndex } from "@ultimate/uix-utils/zindex";
import { ComponentIdGenerator, UBaseComponent } from "@ultimate/ng-core";
import { tooltipStyleModule } from "./tooltip-style";

const SIDES: TooltipSide[] = ["top", "bottom", "left", "right"];

/**
 * Ultimate-owned adaptation of PrimeNG 21.1.9's `pTooltip` directive (real
 * source: `packages/primeng/src/tooltip/tooltip.ts`).
 *
 * The trigger event defaults to `"both"` (hover and focus), where PrimeNG
 * defaults to `"hover"` (ADR-119). The host's `aria-describedby` gets the
 * tooltip id while the tooltip is shown, which PrimeNG does not do.
 *
 * Pass-through uses the base `pt`/`ptOptions` inputs with the `root`, `arrow`
 * and `text` sections, instead of PrimeNG's `pTooltipPT`.
 *
 * `uTooltipEscape="false"` renders the string as raw HTML. Only use it with
 * content you trust.
 *
 * Not ported: `life`, `positionStyle`, `positionTop`/`positionLeft`,
 * `tooltipStyleClass`, the `tooltipOptions` object, touch events, and hiding on
 * window resize or scroll.
 */
@Directive({
  selector: "[uTooltip]",
  standalone: true,
  host: {
    "(mouseenter)": "activate('hover')",
    "(mouseleave)": "onMouseLeave($event)",
    "(click)": "deactivate('hover')",
    "(focus)": "activate('focus')",
    "(blur)": "deactivate('focus')",
  },
})
export class UTooltip extends UBaseComponent {
  protected override readonly componentName = "tooltip";
  protected override readonly styleModule = tooltipStyleModule;

  /** Content of the tooltip. */
  uTooltip = input<string | TemplateRef<unknown>>();
  /** Preferred side. Another side is used when this one leaves the viewport. */
  uTooltipPosition = input<TooltipSide>("top");
  /** Events that show the tooltip. */
  uTooltipEvent = input<"hover" | "focus" | "both">("both");
  /** Delay before showing, in milliseconds. */
  uTooltipShowDelay = input(0, { transform: numberAttribute });
  /** Delay before hiding, in milliseconds. */
  uTooltipHideDelay = input(0, { transform: numberAttribute });
  /** When false, a string is rendered as raw HTML. */
  uTooltipEscape = input(true, { transform: booleanAttribute });
  /** When false, the tooltip stays open while the pointer is over it. */
  uTooltipAutoHide = input(true, { transform: booleanAttribute });
  /** Hides the tooltip on the Escape key. */
  uTooltipHideOnEscape = input(true, { transform: booleanAttribute });
  /** Element the tooltip is appended to. `"target"` is the host element. */
  uTooltipAppendTo = input<"body" | "target" | HTMLElement>("body");
  /** `"auto"` stacks with the other overlays; a number sets `z-index` as is. */
  uTooltipZIndex = input<"auto" | number>("auto");
  /** Sizes the tooltip to its content. */
  uTooltipFitContent = input(true, { transform: booleanAttribute });
  /** Shows the tooltip only when the host's content is truncated. */
  uTooltipShowOnEllipsis = input(false, { transform: booleanAttribute });
  /** When present, it specifies that the tooltip should be disabled. */
  uTooltipDisabled = input(false, { transform: booleanAttribute });

  private readonly idGenerator = inject(ComponentIdGenerator);
  private readonly viewContainer = inject(ViewContainerRef);
  private container: HTMLElement | null = null;
  private contentView: EmbeddedViewRef<unknown> | null = null;
  private describedById: string | null = null;
  private unlistenEscape: (() => void) | null = null;
  private showTimer?: ReturnType<typeof setTimeout>;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private ownsZIndex = false;

  private readonly closeWhenDisabled = effect(() => {
    if (!this.uTooltipDisabled()) return;
    untracked(() => {
      this.clearTimers();
      this.hide();
    });
  });

  protected activate(trigger: "hover" | "focus"): void {
    if (!this.listensTo(trigger)) {
      return;
    }
    this.clearTimers();
    const delay = this.uTooltipShowDelay();
    if (delay) {
      this.showTimer = setTimeout(() => this.show(), delay);
    } else {
      this.show();
    }
  }

  protected deactivate(trigger: "hover" | "focus"): void {
    if (!this.listensTo(trigger)) {
      return;
    }
    this.clearTimers();
    const delay = this.uTooltipHideDelay();
    if (delay) {
      this.hideTimer = setTimeout(() => this.hide(), delay);
    } else {
      this.hide();
    }
  }

  protected onMouseLeave(event: MouseEvent): void {
    if (!this.uTooltipAutoHide() && this.container?.contains(event.relatedTarget as Node | null)) {
      return;
    }
    this.deactivate("hover");
  }

  private listensTo(trigger: "hover" | "focus"): boolean {
    const event = this.uTooltipEvent();
    return event === "both" || event === trigger;
  }

  private clearTimers(): void {
    clearTimeout(this.showTimer);
    clearTimeout(this.hideTimer);
  }

  private show(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const content = this.uTooltip();
    if (!content || this.uTooltipDisabled()) {
      return;
    }
    const hostEl = this.el.nativeElement as HTMLElement;
    if (
      this.uTooltipShowOnEllipsis() &&
      hostEl.offsetWidth >= hostEl.scrollWidth &&
      hostEl.offsetHeight >= hostEl.scrollHeight
    ) {
      return;
    }

    this.hide();
    const { container, arrow } = this.create(content);
    this.container = container;

    const appendTo = this.uTooltipAppendTo();
    // The body append stays explicit: the themes reparenting guard (GAP-098) reads it.
    if (appendTo === "body") this.renderer.appendChild(this.document.body, container);
    else this.renderer.appendChild(appendTo === "target" ? hostEl : appendTo, container);

    alignTooltip(container, hostEl, this.uTooltipPosition(), {
      arrow,
      onSide: (side) => {
        if (this.$unstyled()) return;
        container.classList.remove(...SIDES.map((name) => `u-tooltip-${name}`));
        container.classList.add(`u-tooltip-${side}`);
      },
    });

    const zIndex = this.uTooltipZIndex();
    if (zIndex === "auto") {
      ZIndex.set("tooltip", container, 1100);
      this.ownsZIndex = true;
    } else {
      container.style.zIndex = String(zIndex);
    }

    if (this.uTooltipHideOnEscape()) {
      this.unlistenEscape = this.renderer.listen(this.document, "keydown.escape", () => {
        this.clearTimers();
        this.hide();
      });
    }
    this.attachDescribedBy(container.id);
  }

  private hide(): void {
    this.unlistenEscape?.();
    this.unlistenEscape = null;
    // Only clear what was registered: `clear` drops every entry with this value.
    if (this.container && this.ownsZIndex) {
      ZIndex.clear(this.container);
      this.ownsZIndex = false;
    }
    this.detachDescribedBy();
    this.remove();
  }

  private create(content: string | TemplateRef<unknown>): {
    container: HTMLElement;
    arrow: HTMLElement;
  } {
    const container = this.renderer.createElement("div") as HTMLElement;
    // Bound here, not in createSection: the themes reparenting guard (GAP-098)
    // reads this scope class on the body-appended container.
    if (this.cx("root")) this.renderer.setAttribute(container, "class", this.cx("root") ?? "");
    const rootClass = this.cx("root");
    const rootPt = this.ptm("root");
    if (rootPt) {
      setAttributes(
        container,
        rootClass ? { ...rootPt, class: [rootClass, rootPt["class"]] } : rootPt
      );
    }
    this.renderer.setAttribute(container, "id", this.idGenerator.next("u_tooltip"));
    this.renderer.setAttribute(container, "role", "tooltip");
    // The shared `.u-tooltip` rule is `display: none`; an inline display
    // outranks it (GAP-066). Set before the container is measured, and set
    // `position` inline so that unstyled tooltips can still be placed.
    const style = container.style;
    style.position ||= "absolute";
    style.display ||= "inline-block";
    if (this.uTooltipFitContent()) style.width ||= "fit-content";
    style.pointerEvents ||= this.uTooltipAutoHide() ? "none" : "unset";

    const dt = this.dt();
    if (dt && Object.keys(dt).length > 0) {
      this.renderer.setAttribute(container, this.$attrSelector, "");
    }

    if (!this.uTooltipAutoHide()) {
      this.renderer.listen(container, "mouseenter", () => this.clearTimers());
      this.renderer.listen(container, "mouseleave", (event: MouseEvent) => {
        const hostEl = this.el.nativeElement as HTMLElement;
        if (!hostEl.contains(event.relatedTarget as Node | null)) {
          this.deactivate("hover");
        }
      });
    }

    const arrow = this.createSection("arrow");
    this.renderer.appendChild(container, arrow);

    const text = this.createSection("text");
    if (content instanceof TemplateRef) {
      this.contentView = this.viewContainer.createEmbeddedView(content);
      this.contentView.detectChanges();
      for (const node of this.contentView.rootNodes) this.renderer.appendChild(text, node);
    } else if (this.uTooltipEscape()) {
      this.renderer.appendChild(text, this.renderer.createText(content));
    } else {
      text.innerHTML = content;
    }
    this.renderer.appendChild(container, text);

    return { container, arrow };
  }

  private createSection(section: "arrow" | "text"): HTMLElement {
    const element = this.renderer.createElement("div") as HTMLElement;
    setAttributes(element, { class: this.cx(section) });
    setAttributes(element, this.ptm(section));
    return element;
  }

  /**
   * Merges `tooltipId` into the host's existing `aria-describedby` token
   * list rather than overwriting it, so a consumer-provided
   * `aria-describedby` (e.g. describing form-field validation text)
   * survives alongside this tooltip's own id — matching
   * `packages/react/src/tooltip/tooltip.tsx`'s already-shipped behavior for
   * the same problem.
   */
  private attachDescribedBy(tooltipId: string): void {
    const hostEl = this.el.nativeElement as HTMLElement;
    const existing = hostEl.getAttribute("aria-describedby");
    const ids = existing ? existing.split(" ").filter(Boolean) : [];
    if (!ids.includes(tooltipId)) {
      this.renderer.setAttribute(hostEl, "aria-describedby", [...ids, tooltipId].join(" "));
    }
    this.describedById = tooltipId;
  }

  /**
   * Removes only this tooltip's own id from the host's `aria-describedby`
   * token list, preserving any other ids that were present before this
   * tooltip attached its own — and removes the attribute entirely once no
   * tokens remain, rather than leaving an empty string.
   */
  private detachDescribedBy(): void {
    if (!this.describedById) {
      return;
    }
    const hostEl = this.el.nativeElement as HTMLElement;
    const existing = hostEl.getAttribute("aria-describedby");
    const remaining = existing
      ? existing.split(" ").filter((tokenId) => tokenId && tokenId !== this.describedById)
      : [];
    if (remaining.length > 0) {
      this.renderer.setAttribute(hostEl, "aria-describedby", remaining.join(" "));
    } else {
      this.renderer.removeAttribute(hostEl, "aria-describedby");
    }
    this.describedById = null;
  }

  private remove(): void {
    this.contentView?.destroy();
    this.contentView = null;
    this.container?.remove();
    this.container = null;
  }

  ngOnDestroy(): void {
    // Also removes the host's aria-describedby token: a tooltip destroyed while
    // visible must not leave a reference to a removed element (GAP-006).
    this.clearTimers();
    this.hide();
  }
}
