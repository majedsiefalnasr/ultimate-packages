import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  ViewChild,
  ViewEncapsulation,
  input,
  inject,
} from "@angular/core";
import { UBaseComponent, UBind, U_PARENT_INSTANCE } from "@ultimate/ng-core";
import { $dt, ThemeService } from "@ultimate/uix-styled";
import { imageCompareStyleModule } from "./image-compare-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `ImageCompare` component (see
 * `.vendor-extracted/ng/imagecompare/imagecompare.ts`). Compares two
 * images side by side with a slider: a `left` content-projection slot
 * renders the base image, a `right` slot renders the overlay image
 * clipped by a native `<input type="range">` slider — matching real
 * source's own left/right template-slot + range-input structural shape.
 *
 * RTL clipping is mirrored by this component's `:dir(rtl)` stylesheet rule;
 * it does not need PrimeNG's document-direction `MutationObserver`. Updating
 * the scoped reveal value on input lets the browser apply the current
 * direction, including a direction change after mount. Uses a `@ViewChild`
 * reference to the "right" wrapper instead of real source's
 * `event.target.previousElementSibling` DOM traversal, since Angular's
 * `ng-content` slot order isn't guaranteed to place the clipped image as the
 * slider's literal previous sibling.
 *
 * Real source relies entirely on PrimeNG's theme CSS for the absolute
 * positioning that makes the "right" image visually overlay the "left"
 * one — no such theme package exists here (ADR-004: no Prime runtime
 * dependency), so this port's own `imageCompareStyleModule` includes the
 * minimum layout CSS (`position: absolute` on the right-side wrapper)
 * needed for the compare effect to render correctly, authored locally
 * rather than a silent visual regression.
 */
@Component({
  standalone: true,
  selector: "u-image-compare",
  imports: [UBind],
  template: `
    <ng-content select="[left]"></ng-content>
    <span #right><ng-content select="[right]"></ng-content></span>
    <input
      type="range"
      min="0"
      max="100"
      value="50"
      [uBind]="ptm('slider')"
      [class]="cx('slider')"
      [attr.aria-label]="ariaLabel()"
      [attr.aria-labelledby]="ariaLabelledby()"
      (input)="onSlide($event)"
    />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [{ provide: U_PARENT_INSTANCE, useExisting: UImageCompare }],
  hostDirectives: [UBind],
  host: {
    "[class]": "cx('root')",
    "[attr.tabindex]": "tabindex()",
    "[attr.aria-labelledby]": "ariaLabelledby()",
    "[attr.aria-label]": "ariaLabel()",
  },
})
export class UImageCompare extends UBaseComponent {
  protected override readonly componentName = "imagecompare";
  protected override readonly styleModule = imageCompareStyleModule;

  private readonly bindDirective = inject(UBind, { self: true });

  /** Index of the element in tabbing order. */
  tabindex = input<number>();
  /** Defines a string value that labels an interactive element. */
  ariaLabelledby = input<string>();
  /** Identifier of the underlying input element. */
  ariaLabel = input<string>();

  @ViewChild("right", { static: true }) private rightRef!: ElementRef<HTMLElement>;
  private readonly destroyRef = inject(DestroyRef);
  private revealValue?: string;
  private revealProperty?: string;

  ngAfterViewInit(): void {
    const updateReveal = () => this.writeReveal();
    ThemeService.on("theme:change", updateReveal);
    this.destroyRef.onDestroy(() => ThemeService.off("theme:change", updateReveal));
  }

  private writeReveal(): void {
    if (this.revealValue === undefined) return;
    const style = this.rightRef.nativeElement.style;
    const property = $dt("imagecompare.scope.x").name;
    if (this.revealProperty && this.revealProperty !== property) {
      style.removeProperty(this.revealProperty);
    }
    style.setProperty(property, `${this.revealValue}%`);
    this.revealProperty = property;
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
    if (!this.$unstyled()) {
      this.rightRef.nativeElement.style.removeProperty("clip-path");
    }
  }

  protected onSlide(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const right = this.rightRef.nativeElement;
    this.revealValue = value;
    this.writeReveal();
    if (this.$unstyled()) {
      const rtl = right.closest("[dir]")?.getAttribute("dir")?.toLowerCase() === "rtl";
      const edge = 100 - Number(value);
      right.style.clipPath = rtl
        ? `polygon(${edge}% 0, 100% 0, 100% 100%, ${edge}% 100%)`
        : `polygon(0 0, ${value}% 0, ${value}% 100%, 0 100%)`;
    } else {
      right.style.removeProperty("clip-path");
    }
  }
}
