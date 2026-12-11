import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
} from "@angular/core";
import { UBaseComponent, UBind } from "@ultimate/ng-core";
import { tagStyleModule } from "./tag-style";

/**
 * Ultimate-owned adaptation of PrimeNG's `Tag` component (see
 * `.vendor-extracted/ng/tag/tag.ts`). Confirmed against real source:
 * extends the bare `BaseComponent` tier (no CVA) — a status/categorization
 * display component (severity-colored label with an optional icon), never
 * a form control.
 *
 * This port keeps real source's `severity`/`value`/`icon`/`rounded` surface
 * (via a projected-content `value` label, matching this port's own content
 * projection convention — real source both accepts a `value` @Input and
 * `<ng-content>`; this port uses `<ng-content>` as the primary content path,
 * same precedent as `UMessage`). Deliberately excludes real source's custom
 * icon `TemplateRef` override; a custom icon is projected with the `tagIcon`
 * attribute instead (row 04). Same "smaller surface than upstream" precedent
 * as every sibling component.
 */
@Component({
  standalone: true,
  selector: "u-tag",
  template: `
    @if (icon()) {
      <span [uBind]="ptm('icon')" [class]="iconClass()"></span>
    }
    <ng-content select="[tagIcon]"></ng-content>
    <span [uBind]="ptm('label')" [class]="cx('label')"
      ><ng-content>{{ value() }}</ng-content></span
    >
  `,
  imports: [UBind],
  hostDirectives: [UBind],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    "[class]": "cx('root', { severity: resolvedSeverity(), rounded: rounded() })",
  },
})
export class UTag extends UBaseComponent implements AfterViewChecked {
  private readonly bindDirective = inject(UBind, { self: true });

  protected override readonly componentName = "tag";
  protected override readonly styleModule = tagStyleModule;

  /** Severity type of the tag. */
  severity = input<"success" | "secondary" | "info" | "warn" | "warning" | "danger" | "contrast">();
  /** Value to display inside the tag (used when no content is projected). */
  value = input<string>();
  /** Icon to display next to the value. */
  icon = input<string>();
  /** Whether the corners of the tag are rounded. */
  rounded = input(false, { transform: booleanAttribute });

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptms(["host", "root"]));
  }

  /** `warning` is PrimeNG's name for the `warn` variant. */
  protected readonly resolvedSeverity = computed(() =>
    this.severity() === "warning" ? "warn" : this.severity()
  );

  /**
   * The icon's classes. `cx()` returns `undefined` for an unstyled instance,
   * so it is joined here instead of concatenated into a string in the template.
   */
  protected readonly iconClass = computed(() =>
    [this.cx("icon"), this.icon()].filter(Boolean).join(" ")
  );
}
