/** Lazy import seam for the optional `chart.js` peer (default of `U_CHART_LOADER`). */
export function loadChart(): Promise<{ default?: unknown }> {
  return import("chart.js/auto");
}
