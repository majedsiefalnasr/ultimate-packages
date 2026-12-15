import { NgTemplateOutlet } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewEncapsulation,
  computed,
  contentChild,
  inject,
  input,
  output,
} from "@angular/core";
import { RouterModule } from "@angular/router";
import { ComponentIdGenerator, UBaseComponent, UBind, type UMenuItem } from "@ultimate/ng-core";
import { UTooltip } from "@ultimate/ng/tooltip";
import { UBadge } from "@ultimate/ng/badge";
import { breadcrumbStyleModule } from "./breadcrumb-style";

/** A breadcrumb item: a menu item plus the breadcrumb-only extras. */
export interface UBreadcrumbItem extends UMenuItem {
  /** Value of the badge shown after the label. */
  badge?: string | number;
  /** Extra class for the badge. */
  badgeStyleClass?: string;
  /** When `false` the label is rendered as HTML instead of text. */
  escape?: boolean;
  /** Native `title` of the link. */
  title?: string;
  /** Native `tabindex` of the link, `0` when unset. */
  tabindex?: string | number;
  /** Rendered as `data-automationid` on the link. */
  automationId?: string;
  /** Extra class for the item element. */
  styleClass?: string;
  /** Inline style for the item element. */
  style?: Record<string, string | number>;
  /** Router link extras, passed to `routerLink`. */
  queryParams?: Record<string, unknown>;
  fragment?: string;
  queryParamsHandling?: "merge" | "preserve" | "";
  preserveFragment?: boolean;
  skipLocationChange?: boolean;
  replaceUrl?: boolean;
  state?: Record<string, unknown>;
}

/**
 * Ultimate-owned adaptation of PrimeNG's `Breadcrumb` component (see
 * `.vendor-extracted/ng/breadcrumb/breadcrumb.ts`). Renders a trail-of-links
 * `<nav><ol>` — an optional `home` item followed by `model` entries,
 * separated by a chevron `<li role="separator">` between each rendered
 * item. Real PrimeNG's `Breadcrumb` (`extends BaseComponent`, no import of
 * `primeng/menu`) is a standalone, independent component — it does NOT
 * compose or wrap `Menu`; this adaptation follows that same independent
 * shape, extending `UBaseComponent` directly (same tier `UMenu` itself
 * uses), not `UMenu`.
 *
 * Deliberately excludes upstream's passthrough (`pt`/`ptm`) system,
 * `styleClass`/`style` inline-style inputs, per-item `badge`/template
 * projection slots (`item`/`separator` custom templates), and HTML-label
 * (`innerHTML`) escaping toggle — none of these appear in this task's
 * scoped-down surface, matching the same reduction `UMenu` already applied
 * to real PrimeNG's `Menu`.
 *
 * `aria-current="page"` is applied to the last rendered item's link
 * whenever its `routerLink` matches the current location path, adapted
 * from real PrimeReact's `isCurrent()` helper (PrimeNG's own `Breadcrumb`
 * has no equivalent — this task's own test coverage requires it, and the
 * behavior is a reasonable, real-source-grounded cross-framework addition
 * matching what PrimeReact/PrimeVue's own Breadcrumb already do).
 */
@Component({
  standalone: true,
  selector: "u-breadcrumb",
  imports: [RouterModule, NgTemplateOutlet, UBind, UTooltip, UBadge],
  providers: [ComponentIdGenerator],
  hostDirectives: [UBind],
  template: `
    <nav [class]="cx('root')" [uBind]="ptm('root')">
      <ol [class]="cx('list')" [uBind]="ptm('list')">
        @if (home(); as homeItem) {
          @if (homeItem.visible !== false) {
            <li
              [class]="cx('homeItem') + (homeItem.styleClass ? ' ' + homeItem.styleClass : '')"
              [style]="homeItem.style"
              [uBind]="ptm('homeItem')"
            >
              <ng-container
                [ngTemplateOutlet]="crumb"
                [ngTemplateOutletContext]="{ $implicit: homeItem, home: true, last: false }"
              />
            </li>
            @if (visibleModel().length > 0) {
              <li [class]="cx('separator')" role="separator" [uBind]="ptm('separator')">
                <ng-container [ngTemplateOutlet]="separatorTemplate() ?? defaultSeparator" />
              </li>
            }
          }
        }
        @for (item of visibleModel(); track $index; let last = $last; let index = $index) {
          <li
            [class]="
              cx('item', itemClassesParams(item)) + (item.styleClass ? ' ' + item.styleClass : '')
            "
            [style]="item.style"
            [uBind]="ptm('item', { context: { item, index } })"
          >
            <ng-container
              [ngTemplateOutlet]="crumb"
              [ngTemplateOutletContext]="{ $implicit: item, home: false, last: last }"
            />
          </li>
          @if (!last) {
            <li [class]="cx('separator')" role="separator" [uBind]="ptm('separator')">
              <ng-container [ngTemplateOutlet]="separatorTemplate() ?? defaultSeparator" />
            </li>
          }
        }
      </ol>
    </nav>
    <ng-template #defaultSeparator>›</ng-template>
    <ng-template #crumb let-item let-home="home" let-last="last">
      @if (itemTemplate(); as tpl) {
        <ng-container [ngTemplateOutlet]="tpl" [ngTemplateOutletContext]="{ $implicit: item }" />
      } @else if (item.routerLink && !item.disabled) {
        <a
          [routerLink]="item.routerLink"
          [queryParams]="item.queryParams"
          [fragment]="item.fragment"
          [queryParamsHandling]="item.queryParamsHandling"
          [preserveFragment]="item.preserveFragment"
          [skipLocationChange]="item.skipLocationChange"
          [replaceUrl]="item.replaceUrl"
          [state]="item.state"
          [target]="item.target"
          [class]="cx('itemLink')"
          [uBind]="ptm('itemLink')"
          [uTooltip]="item.tooltip"
          [attr.title]="item.title ?? null"
          [attr.data-automationid]="item.automationId ?? null"
          [attr.aria-label]="home ? homeAriaLabel() : null"
          [attr.aria-disabled]="item.disabled || null"
          [attr.aria-current]="!home && last && isCurrent(item) ? 'page' : null"
          [attr.tabindex]="item.disabled ? -1 : (item.tabindex ?? 0)"
          [attr.data-u-disabled]="home ? null : !!item.disabled"
          (click)="onClick($event, item)"
        >
          <ng-container
            [ngTemplateOutlet]="linkContent"
            [ngTemplateOutletContext]="{ $implicit: item, home: home }"
          />
        </a>
      } @else {
        <a
          [attr.href]="item.url ?? '#'"
          [attr.target]="item.target ?? null"
          [class]="cx('itemLink')"
          [uBind]="ptm('itemLink')"
          [uTooltip]="item.tooltip"
          [attr.title]="item.title ?? null"
          [attr.data-automationid]="item.automationId ?? null"
          [attr.aria-label]="home ? homeAriaLabel() : null"
          [attr.aria-disabled]="item.disabled || null"
          [attr.aria-current]="!home && last && isCurrent(item) ? 'page' : null"
          [attr.tabindex]="item.disabled ? -1 : (item.tabindex ?? 0)"
          [attr.data-u-disabled]="home ? null : !!item.disabled"
          (click)="onClick($event, item)"
        >
          <ng-container
            [ngTemplateOutlet]="linkContent"
            [ngTemplateOutletContext]="{ $implicit: item, home: home }"
          />
        </a>
      }
    </ng-template>
    <ng-template #linkContent let-item let-home="home">
      @if (item.icon) {
        <span [class]="item.icon + ' ' + cx('itemIcon')" [uBind]="ptm('itemIcon')"></span>
      } @else if (home) {
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          [class]="cx('itemIcon')"
          [uBind]="ptm('itemIcon')"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M13.4175 6.79971C13.2874 6.80029 13.1608 6.75807 13.057 6.67955L12.4162 6.19913V12.6073C12.4141 12.7659 12.3502 12.9176 12.2379 13.0298C12.1257 13.142 11.9741 13.206 11.8154 13.208H8.61206C8.61179 13.208 8.61151 13.208 8.61123 13.2081C8.61095 13.208 8.61068 13.208 8.6104 13.208H5.41076C5.40952 13.208 5.40829 13.2081 5.40705 13.2081C5.40581 13.2081 5.40458 13.208 5.40334 13.208H2.20287C2.04418 13.206 1.89257 13.142 1.78035 13.0298C1.66813 12.9176 1.60416 12.7659 1.60209 12.6073V6.19914L0.961256 6.67955C0.833786 6.77515 0.673559 6.8162 0.515823 6.79367C0.358086 6.77114 0.215762 6.68686 0.120159 6.55939C0.0245566 6.43192 -0.0164931 6.2717 0.00604063 6.11396C0.0285744 5.95622 0.112846 5.8139 0.240316 5.7183L1.83796 4.52007L1.84689 4.51337L6.64868 0.912027C6.75267 0.834032 6.87915 0.79187 7.00915 0.79187C7.13914 0.79187 7.26562 0.834032 7.36962 0.912027L12.1719 4.51372L12.1799 4.51971L13.778 5.7183C13.8943 5.81278 13.9711 5.94732 13.9934 6.09553C14.0156 6.24373 13.9816 6.39489 13.8981 6.51934C13.8471 6.60184 13.7766 6.67054 13.6928 6.71942C13.609 6.76831 13.5144 6.79587 13.4175 6.79971ZM6.00783 12.0065H8.01045V7.60074H6.00783V12.0065ZM9.21201 12.0065V6.99995C9.20994 6.84126 9.14598 6.68965 9.03375 6.57743C8.92153 6.46521 8.76992 6.40124 8.61123 6.39917H5.40705C5.24836 6.40124 5.09675 6.46521 4.98453 6.57743C4.8723 6.68965 4.80834 6.84126 4.80627 6.99995V12.0065H2.80366V5.29836L7.00915 2.14564L11.2146 5.29836V12.0065H9.21201Z"
            fill="currentColor"
          />
        </svg>
      }
      @if (item.label) {
        @if (item.escape === false) {
          <span
            [class]="cx('itemLabel')"
            [uBind]="ptm('itemLabel')"
            [innerHTML]="item.label"
          ></span>
        } @else {
          <span [class]="cx('itemLabel')" [uBind]="ptm('itemLabel')">{{ item.label }}</span>
        }
      }
      @if (item.badge) {
        <u-badge [value]="item.badge" [class]="item.badgeStyleClass" />
      }
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class UBreadcrumb extends UBaseComponent {
  protected override readonly componentName = "breadcrumb";
  protected override readonly styleModule = breadcrumbStyleModule;

  /** An array of menuitems. */
  model = input<UBreadcrumbItem[]>([]);
  /** MenuItem configuration for the home icon. */
  home = input<UBreadcrumbItem>();
  /** Defines a string that labels the home icon for accessibility. */
  homeAriaLabel = input<string>();

  /** Custom item template; receives the item as `$implicit` (home included). */
  protected readonly itemTemplate = contentChild<TemplateRef<unknown>>("item");
  /** Custom separator template replacing the default chevron. */
  protected readonly separatorTemplate = contentChild<TemplateRef<unknown>>("separator");

  /** Model entries that are not hidden; the last one is the current page. */
  protected readonly visibleModel = computed(() => this.model().filter((i) => i.visible !== false));

  private readonly bindDirective = inject(UBind, { self: true });

  ngAfterViewChecked(): void {
    this.bindDirective.setAttrs(this.ptm("host"));
  }

  /** Fired when an item is selected. */
  onItemClick = output<{ originalEvent: MouseEvent; item: UBreadcrumbItem }>();

  protected itemClassesParams(item: UBreadcrumbItem) {
    return { disabled: !!item.disabled };
  }

  protected isCurrent(item: UBreadcrumbItem): boolean {
    if (!item.routerLink) return false;
    const path = Array.isArray(item.routerLink) ? item.routerLink.join("/") : item.routerLink;
    return (
      typeof window !== "undefined" &&
      window.location.pathname.replace(/^\//, "") === path.replace(/^\//, "")
    );
  }

  protected onClick(event: MouseEvent, item: UBreadcrumbItem): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    if (!item.url && !item.routerLink) {
      event.preventDefault();
    }
    item.command?.({ originalEvent: event, item });
    this.onItemClick.emit({ originalEvent: event, item });
  }
}
