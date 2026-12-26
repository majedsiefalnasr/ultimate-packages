import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  contentChild,
  inject,
  input,
  numberAttribute,
} from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { progressBarStyleModule } from "./progress-bar-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `ProgressBar` component (see
 * `.vendor-extracted/ng/progressbar/progressbar.ts`). Confirmed against
 * real source (all 3 frameworks): extends the bare `BaseComponent` tier
 * (no CVA) — a process-status indicator with `determinate` (numeric
 * `value` + optional label) and `indeterminate` (animated, no value) modes.
 *
 * As in PrimeNG, there is no default value, the default label text is hidden
 * without a value (or at 0), and a `#content` template replaces it. The
 * deprecated `styleClass` is not carried; `class`, `style` and attributes set
 * on the host apply to it.
 */
@Component({
  standalone: true,
  selector: "u-progress-bar",
  imports: [NgTemplateOutlet, UBind],
  template: `
    @if (mode() === "determinate") {
      <div
        [uBind]="ptm('value')"
        [class]="valueClass()"
        [style.width.%]="value()"
        [style.background]="color()"
      >
        @if (showValue() || content()) {
          <div [uBind]="ptm('label')" [class]="cx('label')">
            @if (content(); as template) {
              <ng-container
                [ngTemplateOutlet]="template"
                [ngTemplateOutletContext]="{ $implicit: value() }"
              />
            } @else if (value() !== null && value() !== undefined && value() !== 0) {
              {{ value() + unit() }}
            }
          </div>
        }
      </div>
    } @else {
      <div [uBind]="ptm('value')" [class]="valueClass()" [style.background]="color()"></div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    role: "progressbar",
    "[attr.aria-valuemin]": "0",
    "[attr.aria-valuemax]": "100",
    "[attr.aria-valuenow]": "value() ?? null",
    "[class]": "cx('root', { mode: mode() })",
  },
  hostDirectives: [UBind],
})
export class UProgressBar extends UBaseComponent {
  protected override readonly componentName = "progressbar";
  protected override readonly styleModule = progressBarStyleModule;

  /** Current value of the progress. */
  value = input<number | null | undefined, unknown>(undefined, {
    transform: (v) => (v === null ? null : v === undefined ? undefined : numberAttribute(v)),
  });
  /** Whether to display the progress bar value. */
  showValue = input(true, { transform: booleanAttribute });
  /** Unit sign appended to the value. */
  unit = input("%");
  /** Defines the mode of the progress. */
  mode = input<"determinate" | "indeterminate">("determinate");
  /** Background color of the filled part. */
  color = input<string>();
  /** Extra classes of the filled part. */
  valueStyleClass = input<string>();

  /** Custom label content; the value is the implicit context. */
  protected readonly content = contentChild<TemplateRef<{ $implicit: number | null | undefined }>>(
    "content",
    { descendants: false }
  );

  private readonly bindDirective = inject(UBind, { self: true });

  protected valueClass(): string | null {
    return [this.cx("value"), this.valueStyleClass()].filter(Boolean).join(" ") || null;
  }

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }
}
