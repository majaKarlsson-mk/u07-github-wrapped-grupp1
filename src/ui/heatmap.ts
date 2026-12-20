import type { Day } from "../domain/year.js";

export function heatmap(
  weeks: (Day | null)[][],
  max: number,
): HTMLElement {
    