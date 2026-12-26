import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  contentChild,
  inject,
  input,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import type { UBlockableUI } from "@ultimate/ng/block-ui";
import { cardStyleModule } from "./card-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `Card` component (see
 * `.vendor-extracted/ng/card/card.ts`). A flexible content-slot layout
 * container: an optional header, a `header`/`subheader` text pair, default
 * content, and an optional footer — matching real source's own
 * header/title/subtitle/content/footer structural shape.
 *
 * Every region can be supplied two ways: named `ng-content` slots
 * (`[card-header]`, `[card-footer]`, the default slot) or the PrimeNG
 * `<ng-template>` overrides `#header`, `#title`, `#subtitle`, `#content` and
 * `#footer`. A `#title` or `#subtitle` template replaces the `header` or
 * `subheader` string. The card implements `UBlockableUI`, so it can be the
 * `target` of a `UBlockUI`. An empty header or footer wrapper generates no box
 * (`display: contents` on `:empty`) so it adds no body gap.
 *
 * Deliberately excludes real source's `p-header`/`p-footer` facet selectors
 * (the `[card-header]`/`[card-footer]` slots replace them).
 */
@Component({
  standalone: true,
  selector: "u-card",
  imports: [UBind, NgTemplateOutlet],
  template: `
    <div [uBind]="ptm('header')" [class]="cx('header')">
      <ng-content select="[card-header]"></ng-content>
      @if (headerTemplate(); as template) {
        <ng-container [ngTemplateOutlet]="template"></ng-container>
      }
    </div>
    <div [uBind]="ptm('body')" [class]="cx('body')">
      @if (titleTemplate(); as template) {
        <div [uBind]="ptm('title')" [class]="cx('title')">
          <ng-container [ngTemplateOutlet]="template"></ng-container>
        </div>
      } @else if (header()) {
        <div [uBind]="ptm('title')" [class]="cx('title')">{{ header() }}</div>
      }
      @if (subtitleTemplate(); as template) {
        <div [uBind]="ptm('subtitle')" [class]="cx('subtitle')">
          <ng-container [ngTemplateOutlet]="template"></ng-container>
        </div>
      } @else if (subheader()) {
        <div [uBind]="ptm('subtitle')" [class]="cx('subtitle')">{{ subheader() }}</div>
      }
      <div [uBind]="ptm('content')" [class]="cx('content')">
        <ng-content></ng-content>
        @if (contentTemplate(); as template) {
          <ng-container [ngTemplateOutlet]="template"></ng-container>
        }
      </div>
      <div [uBind]="ptm('footer')" [class]="cx('footer')">
        <ng-content select="[card-footer]"></ng-content>
        @if (footerTemplate(); as template) {
          <ng-container [ngTemplateOutlet]="template"></ng-container>
        }
      </div>
    </div>
  `,
  // Not part of the ported style module (the upstream fidelity test pins that CSS): removes the box of an empty wrapper (not `display: none`: axe's region rule treats hidden nodes differently).
  styles: [".u-card-header:empty, .u-card-footer:empty { display: contents; }"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UCard }],
  host: {
    "[class]": "cx('root')",
  },
  hostDirectives: [UBind],
})
export class UCard extends UBaseComponent implements UBlockableUI {
  protected override readonly componentName = "card";
  protected override readonly styleModule = cardStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  /** Header of the card. */
  header = input<string>();
  /** Subheader of the card. */
  subheader = input<string>();

  protected readonly headerTemplate = contentChild<TemplateRef<unknown>>("header", {
    descendants: false,
  });
  protected readonly titleTemplate = contentChild<TemplateRef<unknown>>("title", {
    descendants: false,
  });
  protected readonly subtitleTemplate = contentChild<TemplateRef<unknown>>("subtitle", {
    descendants: false,
  });
  protected readonly contentTemplate = contentChild<TemplateRef<unknown>>("content", {
    descendants: false,
  });
  protected readonly footerTemplate = contentChild<TemplateRef<unknown>>("footer", {
    descendants: false,
  });

  /** The element a `UBlockUI` blocks when this card is its `target`. */
  getBlockableElement(): HTMLElement {
    return this.el.nativeElement as HTMLElement;
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
