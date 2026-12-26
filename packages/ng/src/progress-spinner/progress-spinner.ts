import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  inject,
  input,
} from "@angular/core";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { progressSpinnerStyleModule } from "./progress-spinner-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `ProgressSpinner` component (see
 * `.vendor-extracted/ng/progressspinner/progressspinner.ts`). Confirmed
 * against real source (all 3 frameworks): extends the bare `BaseComponent`
 * tier (no CVA) — a purely visual, indeterminate SVG-circle spinner with a
 * configurable stroke width, fill, and animation duration. No
 * determinate/indeterminate mode distinction exists in real source (unlike
 * `ProgressBar`) — it is always an indeterminate busy indicator.
 *
 * `pt`, `ptOptions`, `unstyled` and `dt` come from `UBaseComponent` (ADR-077,
 * ADR-080, ADR-085). The `host`/`root` sections are bound through the `UBind`
 * host directive, and `spin` and `circle` bind their own sections via `uBind`.
 */
@Component({
  standalone: true,
  selector: "u-progress-spinner",
  template: `
    <svg
      [uBind]="ptm('spin')"
      [class]="cx('spin')"
      viewBox="25 25 50 50"
      [style.animation-duration]="animationDuration()"
    >
      <circle
        [uBind]="ptm('circle')"
        [class]="cx('circle')"
        cx="50"
        cy="50"
        r="20"
        [attr.fill]="fill()"
        [attr.stroke-width]="strokeWidth()"
        stroke-miterlimit="10"
      />
    </svg>
  `,
  imports: [UBind],
  hostDirectives: [UBind],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[attr.aria-label]": "ariaLabel()",
    role: "progressbar",
    "[attr.aria-busy]": "true",
    "[class]": "cx('root')",
  },
})
export class UProgressSpinner extends UBaseComponent implements AfterViewChecked {
  private readonly bindDirective = inject(UBind, { self: true });

  protected override readonly componentName = "progressspinner";
  protected override readonly styleModule = progressSpinnerStyleModule;

  /** Width of the circle stroke. */
  strokeWidth = input("2");
  /** Color for the background of the circle. */
  fill = input("none");
  /** Duration of the rotate animation. */
  animationDuration = input("2s");
  /** Accessible label for the current element. */
  ariaLabel = input<string>();

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
