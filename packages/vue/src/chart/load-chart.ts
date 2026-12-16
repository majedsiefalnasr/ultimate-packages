/** Lazy loader for the optional `chart.js` peer; isolated so tests can control timing and failure. */
export function loadChart(): Promise<{ default?: unknown }> {
  return import("chart.js/auto");
}
