import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  TemplateRef,
  ViewEncapsulation,
  inject,
  input,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import type { UBlockableUI } from "@ultimate/ng/block-ui";
import { cn } from "@ultimate/uix-utils/classnames";
import { timelineStyleModule } from "./timeline-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `Timeline` component (see
 * `.vendor-extracted/ng/timeline/timeline.ts`). Confirmed against real
 * source: extends the bare `BaseComponent` tier (no CVA) — a display
 * component visualizing a series of chained events, never a form control.
 *
 * This port keeps real source's `value`/`align`/`layout` surface and its
 * three content-projection slots (opposite/marker/content), realized here
 * via three named `ng-template` `ContentChild` refs (`#opposite`,
 * `#marker`, `#content`) instead of real source's `PrimeTemplate`
 * type-scanning mechanism — same "framework-native, not verbatim"
 * adaptation precedent as every sibling component with template slots
 * (e.g. `UPanel`'s header/footer templates). Implements `UBlockableUI`
 * (`getBlockableElement()`) and forwards `pt`/`ptOptions`/`unstyled`/`dt`
 * through `UBaseComponent` and `UBind`.
 */
@Component({
  standalone: true,
  selector: "u-timeline",
  imports: [CommonModule, UBind],
  template: `
    @for (event of value(); track $index; let last = $last) {
      <div [uBind]="ptm('event')" [class]="cx('event')" [attr.data-p]="dataP">
        <div [uBind]="ptm('eventOpposite')" [class]="cx('eventOpposite')" [attr.data-p]="dataP">
          <ng-container
            *ngTemplateOutlet="oppositeTemplate ?? null; context: { $implicit: event }"
          ></ng-container>
        </div>
        <div [uBind]="ptm('eventSeparator')" [class]="cx('eventSeparator')" [attr.data-p]="dataP">
          @if (markerTemplate) {
            <ng-container
              *ngTemplateOutlet="markerTemplate; context: { $implicit: event }"
            ></ng-container>
          } @else {
            <div
              [uBind]="ptm('eventMarker')"
              [class]="cx('eventMarker')"
              [attr.data-p]="dataP"
            ></div>
          }
          @if (!last) {
            <div
              [uBind]="ptm('eventConnector')"
              [class]="cx('eventConnector')"
              [attr.data-p]="dataP"
            ></div>
          }
        </div>
        <div [uBind]="ptm('eventContent')" [class]="cx('eventContent')" [attr.data-p]="dataP">
          <ng-container
            *ngTemplateOutlet="contentTemplate ?? null; context: { $implicit: event }"
          ></ng-container>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UTimeline }],
  host: {
    "[class]": "cx('root', { layout: layout(), align: align() })",
    "[attr.data-p]": "dataP",
  },
  hostDirectives: [UBind],
})
export class UTimeline<T = unknown> extends UBaseComponent implements UBlockableUI {
  protected override readonly componentName = "timeline";
  protected override readonly styleModule = timelineStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  /** An array of events to display. */
  value = input<T[]>([]);
  /** Position of the timeline bar relative to the content. */
  align = input<"left" | "right" | "top" | "bottom" | "alternate">("left");
  /** Orientation of the timeline. */
  layout = input<"vertical" | "horizontal">("vertical");

  /** Custom content template, receiving the event as its implicit context. */
  @ContentChild("content") contentTemplate?: TemplateRef<{ $implicit: T }>;
  /** Custom opposite-side template, receiving the event as its implicit context. */
  @ContentChild("opposite") oppositeTemplate?: TemplateRef<{ $implicit: T }>;
  /** Custom marker template, receiving the event as its implicit context. */
  @ContentChild("marker") markerTemplate?: TemplateRef<{ $implicit: T }>;

  /** The element a `UBlockUI` blocks when this timeline is its `target`. */
  getBlockableElement(): HTMLElement {
    return (
      (this.el.nativeElement.children[0] as HTMLElement | undefined) ??
      (this.el.nativeElement as HTMLElement)
    );
  }

  get dataP(): string | undefined {
    return cn({
      [this.layout()]: this.layout(),
      [this.align()]: this.align(),
    });
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
