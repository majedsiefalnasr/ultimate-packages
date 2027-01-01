import * as React from "react";
import { useComponentBase } from "@ultimate/react-core";
import { equals } from "@ultimate/uix-data";
import type { FilterMetadata, SelectionMode, SortMeta, SortMode } from "@ultimate/uix-data";
import { deepEquals } from "@ultimate/uix-utils/object";
import { UPaginator } from "../paginator/paginator";
import type { PaginatorPageChangeEvent } from "../paginator/paginator";
import { UScroller } from "../scroller/scroller";
import { tableStyleModule } from "./table-style";

export interface UTableColumn<T = unknown> {
  field: string;
  header: string;
  body?: (row: T, options: { field: string; rowIndex: number }) => React.ReactNode;
}

/**
 * Default empty-state message (Spec §5.6, GAP-046). Real PrimeNG's own
 * Table component (React's real-source reference stays PrimeReact, but this
 * text value is cross-framework, matching Angular Task 10's own sourcing)
 * has no hardcoded default text for its empty region — it renders purely
 * via a content-projected template with no built-in fallback string. The
 * closest verified real-Prime default text is the global locale's
 * `emptyMessage` translation key (confirmed via the pinned
 * `primeng-21.1.9.tar.gz` tarball, `packages/primeng/src/config/
 * primeng.ts`: `emptyMessage: 'No results found'`), which this constant
 * matches, kept identical across all 3 frameworks per the plan's
 * cross-framework consistency precedent.
 */
const DEFAULT_EMPTY_MESSAGE = "No results found";

export interface UTableSortEvent {
  sortField?: string;
  sortOrder?: 1 | 0 | -1;
  multiSortMeta?: SortMeta[];
}

export interface UTableProps<T> {
  value: T[];
  dataKey?: string;
  columns: UTableColumn<T>[];
  sortMode?: SortMode;
  sortField?: string;
  sortOrder?: 1 | 0 | -1;
  multiSortMeta?: SortMeta[];
  onSort?: (event: UTableSortEvent) => void;
  filters?: Record<
    string,
    FilterMetadata | { operator: "and" | "or"; constraints: FilterMetadata[] }
  >;
  /**
   * Accepted for interface-contract completeness (spec §4.2 lists `onFilter`
   * as part of PrimeReact's real DataTable surface) but not yet invoked.
   * `filters` is entirely parent-supplied and applied via `filteredValue`
   * (no filter-editing UI exists in this task's scope), and neither the
   * plan nor the spec defines a trigger point or payload for `onFilter` —
   * Angular's Table (spec §16's per-framework event-ownership survey) has
   * no analogous filter-emit output to mirror, and no later plan task
   * consumes this callback. Wiring an invented trigger (e.g. firing on
   * every `filteredValue` recompute) would guess behavior the brief does
   * not specify. NEEDS IMPLEMENTATION-TIME VERIFICATION: define the real
   * trigger/payload once a concrete consumer (e.g. a filter-editing UI
   * task) requires it.
   */
  onFilter?: (
    filters: Record<
      string,
      FilterMetadata | { operator: "and" | "or"; constraints: FilterMetadata[] }
    >
  ) => void;
  selectionMode?: SelectionMode;
  selection?: T | T[];
  onSelectionChange?: (selection: T | T[]) => void;
  compareSelectionBy?: "equals" | "deepEquals";
  selectionColumn?: boolean;
  paginator?: boolean;
  first?: number;
  rows?: number;
  totalRecords?: number;
  onPage?: (event: PaginatorPageChangeEvent) => void;
  virtualScrollerOptions?: { itemSize: number };
  lazy?: boolean;
  onLazyLoad?: (event: { first: number; last: number }) => void;
  editMode?: "cell" | "row";
  editingRows?: Record<string, boolean>;
  onRowEditChange?: (editingRows: Record<string, boolean>) => void;
  onRowEditInit?: (row: T) => void;
  onRowEditSave?: (row: T) => void;
  onRowEditCancel?: (row: T) => void;
  /**
   * Accepted for interface-contract completeness (spec §4.2 lists these as
   * part of PrimeReact's real DataTable cell-edit surface) but not yet
   * invoked — `editingMeta`'s full validator-wiring UI is
   * NEEDS IMPLEMENTATION-TIME VERIFICATION-deferred beyond this task's
   * row-edit-lifecycle scope, matching Angular Task 10's equivalent scope
   * decision for symmetry (see class doc comment).
   */
  cellEditValidator?: (event: { newValue: unknown; oldValue: unknown }) => boolean;
  onCellEditComplete?: (event: { newValue: unknown; oldValue: unknown }) => void;
  onCellEditCancel?: (event: { newValue: unknown; oldValue: unknown }) => void;
  expandedRowKeys?: Record<string, boolean>;
  onExpandedRowKeysChange?: (expandedRowKeys: Record<string, boolean>) => void;
  onRowExpand?: (event: { originalEvent: React.SyntheticEvent; data: T }) => void;
  onRowCollapse?: (event: { originalEvent: React.SyntheticEvent; data: T }) => void;
  rowGroupMode?: "subheader" | "rowspan";
  groupRowsBy?: string;
  loading?: boolean;
}

function resolveCell<T>(row: T, field: string): unknown {
  return (row as Record<string, unknown>)[field];
}

function renderCell<T>(row: T, col: UTableColumn<T>, rowIndex: number): React.ReactNode {
  return col.body
    ? col.body(row, { field: col.field, rowIndex })
    : String(resolveCell(row, col.field));
}

function compareValues(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

/**
 * Tests one row's field value against a single `FilterMetadata`. Every
 * `FilterMatchMode` value is dispatched except `custom`, which has no
 * executable registration path for React (Spec §3.4.2) and always resolves
 * to `false`.
 */
function matchesFilter<T>(row: T, field: string, filter: FilterMetadata): boolean {
  const rawCellValue = resolveCell(row, field);
  const rawFilterValue = filter.value;
  const cellValue = String(rawCellValue ?? "").toLowerCase();
  const filterValue = String(rawFilterValue ?? "").toLowerCase();

  switch (filter.matchMode) {
    case "contains":
      return cellValue.includes(filterValue);
    case "startsWith":
      return cellValue.startsWith(filterValue);
    case "notContains":
      // Real PrimeReact FilterService.js (matching PrimeNG's/PrimeVue's own
      // notContains): an absent/empty filter value passes through (matches
      // everything). String.prototype.includes("") is always true, so
      // without this guard `!cellValue.includes("")` would be false for
      // every row, hiding all of them instead of showing all of them.
      if (rawFilterValue === undefined || rawFilterValue === null || filterValue === "")
        return true;
      return !cellValue.includes(filterValue);
    case "endsWith":
      return cellValue.endsWith(filterValue);
    case "equals":
      return cellValue === filterValue;
    case "notEquals":
      // Real PrimeReact FilterService.js: absent (undefined/null) OR an
      // empty/whitespace-only string filter value => true (matches
      // everything) — the opposite outcome from Angular's/Vue's real source
      // for the identical condition.
      if (
        rawFilterValue === undefined ||
        rawFilterValue === null ||
        (typeof rawFilterValue === "string" && rawFilterValue.trim() === "")
      )
        return true;
      return cellValue !== filterValue;
    case "lt":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as number | Date) < (rawFilterValue as number | Date);
    case "lte":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as number | Date) <= (rawFilterValue as number | Date);
    case "gt":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as number | Date) > (rawFilterValue as number | Date);
    case "gte":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as number | Date) >= (rawFilterValue as number | Date);
    case "between": {
      const range = rawFilterValue as [unknown, unknown] | null | undefined;
      if (range == null || range[0] == null || range[1] == null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      const low = range[0] as number | Date;
      const high = range[1] as number | Date;
      return low <= (rawCellValue as number | Date) && (rawCellValue as number | Date) <= high;
    }
    case "in": {
      const options = rawFilterValue as unknown[] | null | undefined;
      if (options == null || options.length === 0) return true;
      return options.some((option) => equals(rawCellValue, option));
    }
    case "notIn": {
      const options = rawFilterValue as unknown[] | null | undefined;
      if (options == null || options.length === 0) return true;
      return !options.some((option) => equals(rawCellValue, option));
    }
    case "dateIs":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as Date).toDateString() === (rawFilterValue as Date).toDateString();
    case "dateIsNot":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as Date).toDateString() !== (rawFilterValue as Date).toDateString();
    case "dateBefore":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as Date).getTime() < (rawFilterValue as Date).getTime();
    case "dateAfter":
      if (rawFilterValue === undefined || rawFilterValue === null) return true;
      if (rawCellValue === undefined || rawCellValue === null) return false;
      return (rawCellValue as Date).getTime() > (rawFilterValue as Date).getTime();
    case "custom":
      // No executable registration path exists for React's UTable (Spec
      // §3.4.2) — 'custom' is a recognized but permanently inert mode name
      // here, matching no rows. This must never be changed to read from or
      // invoke an application-supplied function without a new specification
      // authorizing that surface.
      return false;
    default:
      return true;
  }
}

/**
 * Tests one row's field value against a `filters` entry, which is either a
 * single `FilterMetadata` (must match) or a `{operator, constraints}` group
 * (spec §9's React object-with-constraints-array shape): `constraints` are
 * combined with AND (every constraint must match) or OR (any constraint
 * matches) per `operator`.
 */
function matchesFilterEntry<T>(
  row: T,
  field: string,
  entry: FilterMetadata | { operator: "and" | "or"; constraints: FilterMetadata[] }
): boolean {
  if (!("constraints" in entry)) return matchesFilter(row, field, entry);

  return entry.operator === "or"
    ? entry.constraints.some((c) => matchesFilter(row, field, c))
    : entry.constraints.every((c) => matchesFilter(row, field, c));
}

/**
 * `UTable`: controlled `value`/`columns` render — one `role="row"` per
 * `value` entry and one `role="columnheader"` per column — plus controlled
 * sorting (`sortMode`/`sortField`/`sortOrder`/`multiSortMeta`/`onSort`, all
 * optional per spec §16's React controlled/uncontrolled duality), filtering,
 * and selection. Matches Angular's Task 2/3 scaffold plus Task 4/5/6's
 * sort/filter/selection behavior, but built as dense per-task slices per
 * this package's group design.
 *
 * `applySort` clones its input (`[...input]`) before sorting so the
 * caller's `value` array is never mutated, matching Angular's `applySort`.
 * Clicking a header directly sets/replaces sort state rather than cycling
 * through asc/desc/none (deferred per the plan's Global Constraints):
 * single mode always emits `{ sortField: field, sortOrder: 1 }`; multi mode
 * emits a `multiSortMeta` array with that field's entry added or replaced
 * with `order: 1`. This component holds no sort state of its own — if
 * `onSort` is omitted, clicking a header has no visible effect, matching
 * the same "no uncontrolled fallback" pattern already verified for
 * `UPaginator`.
 *
 * `filteredValue` applies `filters` (filter-then-sort) via
 * `matchesFilterEntry`/`matchesFilter`: each `filters` entry is keyed by
 * field and is either a single `FilterMetadata` (must match) or a
 * `{operator, constraints}` group (spec §9's React
 * object-with-constraints-array shape, distinct from Angular's
 * array-of-alternatives shape) whose `constraints` combine with AND/OR per
 * `operator`. Only `contains` match mode is dispatched in this task's
 * scope — see `matchesFilter`'s dispatch comment for the deferred modes.
 *
 * Selection (`selectionMode`/`selection`/`onSelectionChange`/
 * `compareSelectionBy`) is controlled-only, matching sort's pattern: no
 * internal selection state, so clicking a row is inert unless both
 * `selectionMode` and `onSelectionChange` are supplied. `aria-selected` is
 * computed per row via `isRowEqual`, which dispatches on
 * `compareSelectionBy` between `uix-data`'s `equals` (default, `dataKey`-
 * based field identity) and `uix-utils`'s structural `deepEquals`.
 *
 * Pagination (`paginator`/`first`/`rows`/`totalRecords`/`onPage`) composes
 * the real, already-shipped `UPaginator` (fully controlled, no internal
 * state of its own — see its own doc comment) rather than a mock: when
 * `paginator` is true, `<UPaginator>` is rendered beneath the table and
 * `filteredValue` is sliced to `[first, first + rows)` for display, while
 * `onPage` simply forwards `UPaginator`'s `onPageChange` callback (Table
 * itself owns no page state, matching the sort/selection "no uncontrolled
 * fallback" pattern). Per real upstream evidence (PrimeReact's
 * `DataTable.js`: `props.paginator` checked independently of
 * `isVirtualScrollerDisabled()` at lines 190/283/1498/1768/1857),
 * `paginator` is not gated on virtualization state here either.
 *
 * Virtualization (`virtualScrollerOptions`/`lazy`/`onLazyLoad`) composes the
 * real, already-shipped `UScroller` (not a mock) via its real
 * `contentTemplate` render-prop mechanism: when `virtualScrollerOptions` is
 * set, the plain `<tbody>` map used otherwise is replaced by a `<UScroller>`
 * whose `contentTemplate` supplies Table's own `<table><tbody><tr><td>`
 * markup for just the windowed subset `UScroller` hands back, mirroring
 * Angular's Task 9 composition. `UScroller`'s `.u-scroller-content` wrapper
 * is `position: absolute` with a computed height but no per-row `top` of its
 * own — only its built-in fallback rendering self-positions each item — so
 * each `<tr>` here explicitly sets `top: getItemOptions(index).index *
 * itemSize` using the real absolute index, matching the technique
 * `UScroller`'s own built-in item rendering uses. Omitting this would render
 * all visible rows stacked at the top of the scroll container regardless of
 * actual scroll offset.
 *
 * Row editing (`editMode`/`editingRows`/`onRowEditChange` plus the
 * `onRowEditInit`/`onRowEditSave`/`onRowEditCancel`/`cellEditValidator`/
 * `onCellEditComplete`/`onCellEditCancel` lifecycle props, spec §4.2)
 * follows spec §11.2's controlled/uncontrolled duality exactly: when
 * `onRowEditChange` is supplied, `editingRows` is fully parent-owned (the
 * `editingRows` prop drives rendering and this component holds no state of
 * its own for it, matching the sort/selection/pagination "no uncontrolled
 * fallback unless the callback is present" pattern); when `onRowEditChange`
 * is omitted, an internal `useState` fallback takes over so the row-edit
 * affordance still works standalone. A `data-u-table-row-edit-init` button
 * rendered per row when `editMode === "row"` computes the next
 * `editingRows` key-map (keyed by `dataKey`-resolved row identity, matching
 * React's real `BodyRow.js:314-338`-derived rule already documented in spec
 * §11.2) and calls `onRowEditChange` if supplied, else the internal setter.
 * Cell-edit dirty-value tracking (`editingMeta`) is scaffolded as
 * always-internal `useState` keyed by `dataKey`-or-`rowIndex` per spec
 * §11.2, but its full validator-wiring UI is
 * NEEDS IMPLEMENTATION-TIME VERIFICATION-deferred beyond this task's
 * row-edit-lifecycle scope, matching Angular Task 10's equivalent scope
 * decision for symmetry.
 *
 * Row grouping (`rowGroupMode`/`groupRowsBy`, spec §13's confirmed
 * algorithm) reuses the existing sort machinery rather than a parallel
 * comparator: `groupRowsBy` is injected as a synthetic leading `SortMeta`
 * ahead of any existing `multiSortMeta`, so rows sharing the same group
 * value are always adjacent, then the grouped result is walked once
 * comparing each row's group value against the previous row's via
 * `uix-data`'s shared `equals` (2-arg form) to detect group boundaries.
 * Each boundary renders a `data-u-table-group-header` marker row ahead of
 * it in `subheader` mode, matching Angular's Task 10 `groupedRows` getter.
 * When `groupRowsBy` is unset, this degrades to `pagedValue` unchanged (no
 * boundaries ever detected), preserving every prior task's ungrouped
 * rendering.
 */
export function UTable<T>({
  value,
  dataKey,
  columns,
  sortMode = "single",
  sortField,
  sortOrder = 0,
  multiSortMeta = [],
  onSort,
  filters = {},
  selectionMode,
  selection,
  onSelectionChange,
  compareSelectionBy = "equals",
  selectionColumn = false,
  paginator = false,
  first = 0,
  rows = 0,
  totalRecords = 0,
  onPage,
  virtualScrollerOptions,
  lazy,
  onLazyLoad,
  editMode,
  editingRows,
  onRowEditChange,
  onRowEditInit,
  onRowEditSave,
  onRowEditCancel,
  expandedRowKeys,
  onExpandedRowKeysChange,
  onRowExpand,
  onRowCollapse,
  rowGroupMode,
  groupRowsBy,
  loading = false,
}: UTableProps<T>) {
  const { cx } = useComponentBase({ componentName: "table", styleModule: tableStyleModule });

  const [internalEditingRows, setInternalEditingRows] = React.useState<Record<string, boolean>>(
    editingRows ?? {}
  );
  const resolvedEditingRows = onRowEditChange ? (editingRows ?? {}) : internalEditingRows;

  /**
   * Row-expansion key-map state (GAP-044, Spec §5.4), matching the
   * controlled/uncontrolled duality already established for `editingRows`/
   * `onRowEditChange`: when `onExpandedRowKeysChange` is supplied, the map
   * is fully parent-owned via the `expandedRowKeys` prop; otherwise an
   * internal `useState` fallback takes over so the toggle still works
   * standalone.
   */
  const [internalExpandedRowKeys, setInternalExpandedRowKeys] = React.useState<
    Record<string, boolean>
  >({});
  const resolvedExpandedRowKeys = onExpandedRowKeysChange
    ? (expandedRowKeys ?? {})
    : (expandedRowKeys ?? internalExpandedRowKeys);

  /**
   * Always-internal cell-edit dirty-value tracking (spec §11.2), keyed by
   * `dataKey`-or-`rowIndex` then by field (GAP-043, Spec §5.3): the cell
   * editor's `<input>` binds to this draft store, never to `value` directly,
   * so keystrokes never mutate the source array until `saveRowEdit` commits
   * them. This is the exact scaffold Task 16 left for this purpose — no
   * parallel draft-tracking store was introduced.
   */
  const [editingMeta, setEditingMeta] = React.useState<Record<string, Record<string, unknown>>>({});

  /**
   * Row-level committed-value overrides (GAP-043, Spec §5.3): `value` is a
   * plain, parent-owned prop with no corresponding "next value" callback on
   * this component's declared surface (`onRowEditSave` reports the row that
   * was saved, per spec §4.2's real-PrimeReact-matching signature, but does
   * not hand back a whole replacement array), so a save commits by
   * recording a fresh row object (immutable update) here, keyed by
   * `dataKey`-or-`rowIndex` identity. `resolveEditRowKey`'s callers layer
   * this over `value` for rendering, sorting, filtering, selection, and
   * grouping alike — no parallel rendering path, and `value` itself is
   * never mutated.
   */
  const [committedRows, setCommittedRows] = React.useState<Record<string, T>>({});

  /**
   * `value` with any `committedRows` overrides (GAP-043, Spec §5.3) layered
   * on top, by `dataKey`-resolved identity. Every downstream derived view
   * (`sortedValue`/`filteredValue`/`pagedValue`/`groupedRows`) is built from
   * this instead of `value` directly, so a saved edit is visible everywhere
   * `value` would have been read, with no parallel rendering path — and
   * `value` itself is never mutated.
   */
  const effectiveValue = React.useMemo(() => {
    if (!dataKey || Object.keys(committedRows).length === 0) return value;
    return value.map((row) => {
      const override = committedRows[String(resolveCell(row, dataKey))];
      return override ?? row;
    });
  }, [value, dataKey, committedRows]);

  const applySort = React.useCallback(
    (input: T[]): T[] => {
      const rows = [...input];

      if (sortMode === "multiple") {
        if (multiSortMeta.length === 0) return rows;
        return rows.sort((a, b) => {
          for (const { field, order } of multiSortMeta) {
            const result = compareValues(resolveCell(a, field), resolveCell(b, field));
            if (result !== 0) return result * order;
          }
          return 0;
        });
      }

      if (!sortField || sortOrder === 0) return rows;
      return rows.sort(
        (a, b) => compareValues(resolveCell(a, sortField), resolveCell(b, sortField)) * sortOrder
      );
    },
    [sortMode, sortField, sortOrder, multiSortMeta]
  );

  const sortedValue = React.useMemo(() => applySort(effectiveValue), [effectiveValue, applySort]);

  const filteredValue = React.useMemo(() => {
    const fields = Object.keys(filters);
    if (fields.length === 0) return sortedValue;

    return applySort(
      effectiveValue.filter((row) =>
        fields.every((field) => matchesFilterEntry(row, field, filters[field]))
      )
    );
  }, [effectiveValue, filters, applySort, sortedValue]);

  const isRowEqual = React.useCallback(
    (a: T, b: T): boolean =>
      compareSelectionBy === "deepEquals" ? deepEquals(a, b) : equals(a, b, dataKey),
    [compareSelectionBy, dataKey]
  );

  const isSelected = React.useCallback(
    (row: T): boolean => {
      if (selection == null) return false;
      if (Array.isArray(selection)) return selection.some((s) => isRowEqual(s, row));
      return isRowEqual(selection, row);
    },
    [selection, isRowEqual]
  );

  const handleRowClick = (row: T) => {
    if (!selectionMode || !onSelectionChange) return;

    if (selectionMode === "single") {
      onSelectionChange(row);
      return;
    }

    const current = Array.isArray(selection) ? selection : [];
    const index = current.findIndex((s) => isRowEqual(s, row));
    const next = index === -1 ? [...current, row] : current.filter((_, i) => i !== index);
    onSelectionChange(next);
  };

  /**
   * Selection-column checkbox/radio click handler (GAP-042, Spec §5.2):
   * stops propagation so the enclosing row's own `onClick={() =>
   * handleRowClick(row)}` doesn't also fire and double-toggle the same row,
   * then delegates to the same `handleRowClick` toggle logic rather than
   * duplicating it.
   */
  const handleSelectionInputClick = (event: React.MouseEvent, row: T) => {
    event.stopPropagation();
    handleRowClick(row);
  };

  /**
   * Header select-all checkbox state (GAP-042, Spec §5.2): checked only when
   * there is at least one row and every row is currently selected — an empty
   * `value` is never considered "all selected".
   */
  const allSelected = value.length > 0 && value.every((row) => isSelected(row));

  /**
   * Header select-all checkbox click handler (GAP-042, Spec §5.2): selects
   * every row if not all are already selected, otherwise deselects all
   * (clears the selection).
   *
   * Minor finding 5 (fix-loop integration review): emits from
   * `effectiveValue` (the post-edit merged rows), not raw `value` — matching
   * `handleRowClick`'s own already-correct behavior. With
   * `compareSelectionBy="deepEquals"`, emitting the stale raw `value` row
   * object here would make an edited-then-select-all'd row compare unequal
   * to the currently-rendered (merged) row and show as unselected.
   */
  const handleToggleAllSelection = () => {
    if (!onSelectionChange) return;
    onSelectionChange(allSelected ? [] : [...effectiveValue]);
  };

  /**
   * Total header/body cell count (Minor finding 3, fix-loop integration
   * review): `columns.length` plus one for each of the selection,
   * expansion-toggle, and edit-actions columns that are actually rendered.
   * Used consistently everywhere a `colSpan` is set (loading row, empty row,
   * subheader-group row, row-expansion placeholder row) so none of them
   * under-counts once those extra columns are present — previously all four
   * used the bare `columns.length`, ignoring the extra columns entirely.
   */
  const totalColumnCount =
    columns.length +
    (selectionColumn && selectionMode ? 1 : 0) +
    (dataKey ? 1 : 0) +
    (editMode === "row" ? 1 : 0);

  const ariaSortFor = (field: string): "ascending" | "descending" | undefined => {
    if (sortMode === "multiple") {
      const entry = multiSortMeta.find((m) => m.field === field);
      if (!entry || entry.order === 0) return undefined;
      return entry.order === 1 ? "ascending" : "descending";
    }
    if (sortField !== field || sortOrder === 0) return undefined;
    return sortOrder === 1 ? "ascending" : "descending";
  };

  /**
   * Keyboard-equivalent path for row navigation (spec §15's confirmed
   * ArrowDown/ArrowUp/Home/End baseline), matching Angular's Task 7
   * `onRowKeyDown` vocabulary — the mechanism differs (DOM traversal via
   * `currentTarget`/`parentElement` here vs. Angular's `@HostListener`),
   * the vocabulary does not. Only moves `.focus()` between `tbody
   * [role="row"]` elements — never the header row, since this handler is
   * bound per data row.
   *
   * Also handles keyboard selection (GAP-047, Spec §5.7): Space/Enter
   * toggle the focused row's selection by reusing the same
   * `handleRowClick` toggle logic the row-click handler and
   * selection-column controls already share (no duplicated toggle logic),
   * and Ctrl+A/Cmd+A selects every row when `selectionMode` is exactly
   * `"multiple"` (emitting `effectiveValue` — see Minor finding 5 below).
   * When `selectionMode` is not `"multiple"` (including unset), Ctrl+A does
   * nothing and does not call `preventDefault()` — the browser's native
   * "select all text" behavior is only swallowed when Ctrl+A actually did
   * something (Review Focus item 3).
   *
   * Important finding 2 (fix-loop integration review): the Space/Enter/
   * Ctrl+A branches only apply when the keydown genuinely originated from
   * the row element itself (`event.target === event.currentTarget`) — not
   * when it bubbled up from a child control (the cell-editor `<input>`, or
   * the expand/edit/save/cancel buttons). Without this guard, typing a space
   * in the editor input got swallowed into a row-selection toggle instead of
   * appearing in the input, Ctrl+A selected all rows instead of the input's
   * text, and Space/Enter on a focused button got hijacked instead of
   * activating the button. Arrow/Home/End navigation below is unaffected —
   * it already only moves focus among sibling rows and only actually acts
   * when the focused row element is found in the row list, so a bubbled
   * event from a child control that isn't itself a `[role="row"]` is
   * already a no-op there.
   */
  const handleRowKeyDown = (event: React.KeyboardEvent<HTMLTableRowElement>, row: T) => {
    if (event.target !== event.currentTarget) {
      if ((event.ctrlKey || event.metaKey) && event.code === "KeyA") return;
      if (event.code === "Space" || event.code === "Enter") return;
    }

    if ((event.ctrlKey || event.metaKey) && event.code === "KeyA") {
      if (selectionMode === "multiple" && onSelectionChange) {
        event.preventDefault();
        onSelectionChange([...effectiveValue]);
      }
      return;
    }

    if (event.code === "Space" || event.code === "Enter") {
      if (selectionMode) {
        event.preventDefault();
        handleRowClick(row);
      }
      return;
    }

    const rowElement = event.currentTarget;
    const rowGroup = rowElement.parentElement;
    if (!rowGroup) return;

    const rows = Array.from(rowGroup.querySelectorAll<HTMLElement>(':scope > [role="row"]'));
    const index = rows.indexOf(rowElement);
    if (index === -1) return;

    let target: HTMLElement | undefined;
    switch (event.key) {
      case "ArrowDown":
        target = rows[index + 1];
        break;
      case "ArrowUp":
        target = rows[index - 1];
        break;
      case "Home":
        target = rows[0];
        break;
      case "End":
        target = rows[rows.length - 1];
        break;
      default:
        return;
    }

    if (target) {
      event.preventDefault();
      target.focus();
    }
  };

  const pagedValue = React.useMemo(
    () => (paginator ? filteredValue.slice(first, first + rows) : filteredValue),
    [paginator, filteredValue, first, rows]
  );

  /**
   * Row-grouping view (spec §13's confirmed algorithm, matching Angular
   * Task 10's `groupedRows` getter): reuses the existing multi-field sort
   * comparator (`compareValues`, the same one `applySort` uses) rather than
   * a parallel comparator — `groupRowsBy` is injected as a synthetic
   * leading `SortMeta` ahead of any existing `multiSortMeta`, so rows
   * sharing the same group value are always adjacent in the result, then
   * the rows are walked once comparing each row's group value against the
   * previous row's via `uix-data`'s shared `equals` (2-arg form) to detect
   * group boundaries. When `groupRowsBy` is unset, this degrades to
   * `pagedValue` unchanged (no boundaries ever detected).
   *
   * `groupSize` (GAP-045) is the count of consecutive rows, starting at this
   * entry, that share this row's `groupRowsBy` value — meaningful only on an
   * `isGroupHeader: true` entry. Computed via the same boundary detection as
   * `isGroupHeader` (a forward scan from each header to the next), so
   * `"rowspan"` mode's `rowSpan` attribute reuses the identical group
   * boundaries `"subheader"` mode already renders — no parallel grouping
   * algorithm.
   */
  const groupedRows = React.useMemo((): { row: T; isGroupHeader: boolean; groupSize: number }[] => {
    if (!groupRowsBy) return pagedValue.map((row) => ({ row, isGroupHeader: false, groupSize: 1 }));

    const meta: SortMeta[] = [{ field: groupRowsBy, order: 1 }, ...multiSortMeta];
    const rows = [...pagedValue].sort((a, b) => {
      for (const { field, order } of meta) {
        const result = compareValues(resolveCell(a, field), resolveCell(b, field));
        if (result !== 0) return result * order;
      }
      return 0;
    });

    const withHeaders = rows.map((row, index) => {
      const previous = rows[index - 1];
      const isGroupHeader =
        index === 0 || !equals(resolveCell(row, groupRowsBy), resolveCell(previous, groupRowsBy));
      return { row, isGroupHeader, groupSize: 1 };
    });

    let currentHeaderIndex = -1;
    withHeaders.forEach((entry, index) => {
      if (entry.isGroupHeader) {
        currentHeaderIndex = index;
      } else if (currentHeaderIndex !== -1) {
        withHeaders[currentHeaderIndex].groupSize++;
      }
    });

    return withHeaders;
  }, [groupRowsBy, pagedValue, multiSortMeta]);

  /**
   * Row-editing lifecycle entry point (spec §11.2's key-map idiom, matching
   * Angular Task 10's `initRowEdit`): marks `row`'s `dataKey`-resolved
   * identity as editing by adding it to `resolvedEditingRows` and calling
   * `onRowEditChange` if supplied, else falling back to the internal
   * `useState` setter (spec §11.2's controlled/uncontrolled duality).
   */
  const initRowEdit = (row: T) => {
    const key = String(resolveCell(row, dataKey ?? ""));
    const next = { ...resolvedEditingRows, [key]: true };
    onRowEditInit?.(row);
    if (onRowEditChange) {
      onRowEditChange(next);
    } else {
      setInternalEditingRows(next);
    }
  };

  /**
   * Reads a field's current draft value for `row` from `editingMeta`,
   * falling back to the live (`effectiveValue`-resolved) cell value the
   * first time the row enters edit mode, before any keystroke has populated
   * `editingMeta` (GAP-043, Spec §5.3).
   */
  const draftValue = (row: T, field: string): unknown => {
    const key = String(resolveCell(row, dataKey ?? ""));
    const rowDraft = editingMeta[key];
    return rowDraft && field in rowDraft ? rowDraft[field] : resolveCell(row, field);
  };

  /**
   * Updates one field's draft value for `row` in `editingMeta` from the
   * cell editor `<input>`'s `onChange`, without touching `value`/
   * `effectiveValue` at all (Spec §5.3's "edits must not mutate the source
   * data until explicitly saved" contract).
   */
  const handleDraftChange = (row: T, field: string, next: string) => {
    const key = String(resolveCell(row, dataKey ?? ""));
    setEditingMeta((current) => ({ ...current, [key]: { ...current[key], [field]: next } }));
  };

  /**
   * Commits `row`'s accumulated `editingMeta` draft into `committedRows` as
   * a new row object (immutable update, matching this codebase's
   * established immutable-update convention), calls `onRowEditSave` with
   * the committed row (spec §4.2's real-PrimeReact-matching signature), and
   * exits edit mode the same way `initRowEdit` entered it (controlled via
   * `onRowEditChange` when supplied, else the internal `useState` setter).
   */
  const saveRowEdit = (row: T) => {
    const key = String(resolveCell(row, dataKey ?? ""));
    const draft = editingMeta[key];
    let committedRow = row;
    if (draft) {
      committedRow = { ...(committedRows[key] ?? row), ...draft } as T;
      setCommittedRows((current) => ({ ...current, [key]: committedRow }));
    }
    onRowEditSave?.(committedRow);
    exitRowEdit(row);
  };

  /**
   * Discards `row`'s `editingMeta` draft (no mutation to `value`/
   * `committedRows` at all), calls `onRowEditCancel` with the original row,
   * and exits edit mode the same way `saveRowEdit` does.
   */
  const cancelRowEdit = (row: T) => {
    onRowEditCancel?.(row);
    exitRowEdit(row);
  };

  const exitRowEdit = (row: T) => {
    const key = String(resolveCell(row, dataKey ?? ""));
    setEditingMeta((current) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- destructured only to omit the row's key
      const { [key]: _discardedDraft, ...rest } = current;
      return rest;
    });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- destructured only to omit the row's key
    const { [key]: _wasEditing, ...remainingKeys } = resolvedEditingRows;
    if (onRowEditChange) {
      onRowEditChange(remainingKeys);
    } else {
      setInternalEditingRows(remainingKeys);
    }
  };

  /**
   * Row-expansion toggle (GAP-044, Spec §5.4), reusing the same key-map
   * read/write pattern already established by `initRowEdit`/
   * `editingRows`: the row's `dataKey`-resolved identity is flipped in a
   * shallow-copied map (spread, so a duplicate `dataKey` value across two
   * rows is last-write-wins — no new uniqueness validation, matching
   * Angular Task 13's own precedent), the merged map is handed to
   * `onExpandedRowKeysChange` if supplied (else the internal `useState`
   * fallback), and `onRowExpand`/`onRowCollapse` fire according to the
   * row's new state.
   */
  const toggleRowExpansion = (event: React.SyntheticEvent, row: T) => {
    const key = String(resolveCell(row, dataKey ?? ""));
    const wasExpanded = !!resolvedExpandedRowKeys[key];
    const next = { ...resolvedExpandedRowKeys, [key]: !wasExpanded };

    if (onExpandedRowKeysChange) {
      onExpandedRowKeysChange(next);
    } else {
      setInternalExpandedRowKeys(next);
    }

    if (wasExpanded) {
      onRowCollapse?.({ originalEvent: event, data: row });
    } else {
      onRowExpand?.({ originalEvent: event, data: row });
    }
  };

  const handleSort = (field: string) => {
    if (!onSort) return;

    if (sortMode === "multiple") {
      const meta = [...multiSortMeta];
      const index = meta.findIndex((m) => m.field === field);
      if (index === -1) {
        meta.push({ field, order: 1 });
      } else {
        meta[index] = { field, order: 1 };
      }
      onSort({ multiSortMeta: meta });
      return;
    }

    onSort({ sortField: field, sortOrder: 1 });
  };

  return (
    <div className={cx("root") as string} role="table">
      <table className={cx("table") as string}>
        <thead className={cx("thead") as string} role="rowgroup">
          <tr role="row">
            {selectionColumn && selectionMode && (
              <th>
                {selectionMode === "multiple" && (
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={handleToggleAllSelection}
                  />
                )}
              </th>
            )}
            {/* Minor finding 3 (fix-loop integration review): the
                expansion-toggle and edit-actions columns each render a <td>
                per body row but had no matching header <th> at all, leaving
                the header row's cell count short of the body rows' — added
                empty <th> cells here so counts match, mirroring the
                selection column's own already-correct <th>. */}
            {dataKey && <th />}
            {columns.map((col) => (
              <th
                key={col.field}
                role="columnheader"
                aria-sort={ariaSortFor(col.field)}
                onClick={() => handleSort(col.field)}
              >
                {col.header}
              </th>
            ))}
            {editMode === "row" && <th />}
          </tr>
        </thead>
        {!virtualScrollerOptions && loading && (
          <tbody className={cx("tbody") as string} role="rowgroup">
            <tr>
              <td data-u-table-loading colSpan={totalColumnCount} />
            </tr>
          </tbody>
        )}
        {!virtualScrollerOptions && !loading && value.length === 0 && (
          <tbody className={cx("tbody") as string} role="rowgroup">
            <tr>
              <td colSpan={totalColumnCount}>{DEFAULT_EMPTY_MESSAGE}</td>
            </tr>
          </tbody>
        )}
        {!virtualScrollerOptions && !loading && value.length > 0 && (
          <tbody className={cx("tbody") as string} role="rowgroup">
            {groupedRows.map(({ row, isGroupHeader, groupSize }, index) => (
              <React.Fragment key={index}>
                {rowGroupMode === "subheader" && isGroupHeader && (
                  <tr data-u-table-group-header className={cx("rowGroupHeader") as string}>
                    <td colSpan={totalColumnCount}>
                      {String(resolveCell(row, groupRowsBy ?? ""))}
                    </td>
                  </tr>
                )}
                <tr
                  className={cx("row") as string}
                  role="row"
                  tabIndex={0}
                  aria-selected={isSelected(row)}
                  onClick={() => handleRowClick(row)}
                  onKeyDown={(event) => handleRowKeyDown(event, row)}
                >
                  {selectionColumn && selectionMode && (
                    <td>
                      <input
                        type={selectionMode === "multiple" ? "checkbox" : "radio"}
                        checked={isSelected(row)}
                        onChange={() => {}}
                        onClick={(event) => handleSelectionInputClick(event, row)}
                      />
                    </td>
                  )}
                  {dataKey && (
                    <td>
                      <button
                        type="button"
                        data-u-table-row-toggle
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleRowExpansion(event, row);
                        }}
                      >
                        {resolvedExpandedRowKeys[String(resolveCell(row, dataKey))] ? "-" : "+"}
                      </button>
                    </td>
                  )}
                  {columns.map((col) => {
                    if (rowGroupMode === "rowspan" && groupRowsBy && col.field === groupRowsBy) {
                      return (
                        isGroupHeader && (
                          <td key={col.field} data-u-table-group-cell rowSpan={groupSize}>
                            {renderCell(row, col, index)}
                          </td>
                        )
                      );
                    }
                    if (resolvedEditingRows[String(resolveCell(row, dataKey ?? ""))]) {
                      return (
                        <td key={col.field} data-u-table-cell-editor>
                          <input
                            value={draftValue(row, col.field) as string}
                            onChange={(event) =>
                              handleDraftChange(row, col.field, event.target.value)
                            }
                            onClick={(event) => event.stopPropagation()}
                          />
                        </td>
                      );
                    }
                    return <td key={col.field}>{renderCell(row, col, index)}</td>;
                  })}
                  {editMode === "row" &&
                    (resolvedEditingRows[String(resolveCell(row, dataKey ?? ""))] ? (
                      <td>
                        <button
                          type="button"
                          data-u-table-row-edit-save
                          onClick={(event) => {
                            event.stopPropagation();
                            saveRowEdit(row);
                          }}
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          data-u-table-row-edit-cancel
                          onClick={(event) => {
                            event.stopPropagation();
                            cancelRowEdit(row);
                          }}
                        >
                          Cancel
                        </button>
                      </td>
                    ) : (
                      <td>
                        <button
                          type="button"
                          data-u-table-row-edit-init
                          onClick={(event) => {
                            event.stopPropagation();
                            initRowEdit(row);
                          }}
                        >
                          Edit
                        </button>
                      </td>
                    ))}
                </tr>
                {dataKey && resolvedExpandedRowKeys[String(resolveCell(row, dataKey))] && (
                  <tr data-u-table-row-expansion>
                    <td colSpan={totalColumnCount} />
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        )}
      </table>
      {virtualScrollerOptions && (
        <UScroller
          items={filteredValue}
          itemSize={virtualScrollerOptions.itemSize}
          lazy={lazy}
          onLazyLoad={onLazyLoad}
          contentTemplate={({ items: visible, getItemOptions, itemSize }) => (
            <table data-u-table-virtual-body className={cx("table") as string}>
              <tbody className={cx("tbody") as string} role="rowgroup">
                {visible.map(({ index, value }) => (
                  <tr
                    key={index}
                    className={cx("row") as string}
                    role="row"
                    tabIndex={0}
                    aria-selected={isSelected(value as T)}
                    onClick={() => handleRowClick(value as T)}
                    // Known limitation: handleRowKeyDown walks :scope > [role="row"]
                    // within this tbody, which under virtualization only contains the
                    // currently-rendered window, not the full logical dataset — so
                    // ArrowDown/ArrowUp/Home/End stop at the edges of what's mounted,
                    // not the edges of the full `value` dataset. This is intentional
                    // (a row outside the window isn't in the DOM to focus), not a bug.
                    onKeyDown={(event) => handleRowKeyDown(event, value as T)}
                    style={{
                      position: "absolute",
                      top:
                        getItemOptions(index).index *
                        (Array.isArray(itemSize) ? (itemSize[0] ?? 0) : itemSize),
                      width: "100%",
                    }}
                  >
                    {columns.map((col) => (
                      <td key={col.field}>{renderCell(value as T, col, index)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        />
      )}
      {paginator && (
        <UPaginator
          first={first}
          rows={rows}
          totalRecords={totalRecords}
          onPageChange={(event) => onPage?.(event)}
        />
      )}
    </div>
  );
}
