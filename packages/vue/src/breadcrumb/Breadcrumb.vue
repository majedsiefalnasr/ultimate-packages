<template>
  <nav :class="cx('root')" v-bind="ptmi('root')">
    <ol :class="cx('list')" v-bind="ptm('list')">
      <template v-for="(entry, n) in entries" :key="n">
        <li v-if="n > 0" :class="cx('separator')" role="separator" v-bind="ptm('separator')">
          <slot name="separator">
            <span aria-hidden="true" :class="cx('separatorIcon')" v-bind="ptm('separatorIcon')"
              >›</span
            >
          </slot>
        </li>
        <li
          :class="[
            entry.isHome ? cx('homeItem') : cx('item', { disabled: isDisabled(entry.item) }),
            entry.item.class,
          ]"
          :style="entry.item.style"
          v-bind="entry.isHome ? ptm('homeItem') : ptm('item', itemContext(entry))"
        >
          <slot
            v-if="$slots.item"
            name="item"
            :item="entry.item"
            :label="labelOf(entry.item)"
            :props="{
              action: {
                class: cx('itemLink'),
                'aria-current': entry.current ? 'page' : undefined,
                onClick: (event) => onClick(event, entry.item),
              },
              icon: { class: [cx('itemIcon'), entry.item.icon] },
              label: { class: cx('itemLabel') },
            }"
          />
          <a
            v-else
            :href="hrefOf(entry.item)"
            :target="entry.item.target"
            :class="cx('itemLink')"
            :aria-label="entry.isHome ? homeAriaLabel : undefined"
            :aria-disabled="isDisabled(entry.item) || undefined"
            :aria-current="entry.current ? 'page' : undefined"
            :tabindex="isDisabled(entry.item) ? -1 : 0"
            :data-u-disabled="entry.isHome ? undefined : isDisabled(entry.item)"
            v-bind="ptm('itemLink', itemContext(entry))"
            @click="onClick($event, entry.item)"
          >
            <slot
              v-if="$slots.itemicon"
              name="itemicon"
              :item="entry.item"
              :class="cx('itemIcon')"
            />
            <span
              v-else-if="entry.item.icon"
              :class="[cx('itemIcon'), entry.item.icon]"
              v-bind="ptm('itemIcon', itemContext(entry))"
            />
            <span
              v-if="entry.item.label"
              :class="cx('itemLabel')"
              v-bind="ptm('itemLabel', itemContext(entry))"
              >{{ labelOf(entry.item) }}</span
            >
          </a>
        </li>
      </template>
    </ol>
  </nav>
</template>

<script>
// Ultimate-owned adaptation of PrimeVue's `Breadcrumb`/`BreadcrumbItem`
// components (see `.vendor-extracted/vue/breadcrumb/Breadcrumb.vue`,
// `BreadcrumbItem.vue`). Renders a trail-of-links `<nav><ol>` — an
// optional `home` item followed by `model` entries, separated by a
// chevron `<li role="separator">` between each rendered item.
//
// Real PrimeVue's `Breadcrumb` (`extends BaseComponent`, no import of
// `primevue/menu`) is a standalone, independent component — it does NOT
// compose or wrap `Menu`; this adaptation follows that same independent
// shape, extending `createBaseComponent` directly (same tier `UMenu`
// itself uses via `createBaseMenu`), not `createBaseMenu`.
//
// Real upstream decomposes into `Breadcrumb.vue` (root) + a separate
// `BreadcrumbItem.vue` sub-component. This adaptation inlines item
// rendering into a single file instead, matching the decomposition-shape
// choice Ultimate's own Angular and React `UBreadcrumb` siblings already
// made for this same capability (both single-file, no separate item
// sub-component) — consistent cross-framework for this capability.
//
// Phase 4 gap closure (#249): `pt`/`ptOptions`/`unstyled`/`dt` come from the
// vue-core base; the `separator`, `item` and `itemicon` slots follow
// PrimeVue's; the home link takes `target`; `to` (or `routerLink`) resolves
// the href (named routes through `$router.resolve`) and navigates through
// `$router.push` when a router is installed;
// labels may be functions; hidden items no longer leave a trailing separator.
//
// `aria-current="page"` is applied to the last visible model item's link
// whenever its `to`/`routerLink`/`url` equals the current location path,
// adapted from real upstream's `isCurrentUrl()` (`BreadcrumbItem.vue`),
// which also compares `to` and `url` against `window.location.pathname`.
import { createBaseBreadcrumb } from "./BaseBreadcrumb";

export default {
  name: "UBreadcrumb",
  extends: createBaseBreadcrumb(),
  inheritAttrs: false,
  emits: ["item-select"],
  computed: {
    visibleModel() {
      return this.model.filter((item) => this.isVisible(item));
    },
    entries() {
      const list = [];
      if (this.home && this.isVisible(this.home)) {
        list.push({ item: this.home, isHome: true, index: -1, current: this.isCurrent(this.home) });
      }
      this.visibleModel.forEach((item, index) => {
        list.push({ item, isHome: false, index, current: this.isCurrent(item) });
      });
      return list;
    },
  },
  methods: {
    itemContext(entry) {
      return { context: { item: entry.item, index: entry.index } };
    },
    labelOf(item) {
      return typeof item.label === "function" ? item.label() : item.label;
    },
    hrefTargetOf(item) {
      const to = item.to ?? item.routerLink;
      if (typeof to !== "object" || to === null) return to;
      // A named-route object has no `path`; only the router can turn it into one.
      if (to.path) return to.path;
      try {
        return this.$router?.resolve(to).href;
      } catch {
        // Unknown route name or missing param: this runs during render, so fall back to "#".
        return undefined;
      }
    },
    hrefOf(item) {
      return item.url || this.hrefTargetOf(item) || "#";
    },
    isVisible(item) {
      return typeof item.visible === "function" ? item.visible() : item.visible !== false;
    },
    isDisabled(item) {
      return typeof item.disabled === "function" ? item.disabled() : !!item.disabled;
    },
    isCurrent(item) {
      if (typeof window === "undefined") return false;
      const path = window.location.pathname;
      return (
        (!!item.url && item.url === path) ||
        (!!this.hrefTargetOf(item) && this.hrefTargetOf(item) === path)
      );
    },
    onClick(event, item) {
      if (this.isDisabled(item)) {
        event.preventDefault();
        return;
      }
      const target = this.hrefTargetOf(item);
      if (!item.url && target && this.$router) {
        event.preventDefault();
        this.$router.push(item.to ?? item.routerLink);
      } else if (!item.url && !target) {
        event.preventDefault();
      }
      if (item.command) item.command({ originalEvent: event, item });
      this.$emit("item-select", { originalEvent: event, item });
    },
  },
};
</script>
