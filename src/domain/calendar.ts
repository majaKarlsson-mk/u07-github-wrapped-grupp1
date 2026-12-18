import type { Day } from "./year.js";

// Veckan börjar på måndag, enligt svensk standard.

export function weeks(days: Day[]): (Day | null)[][] {
  if (days.length === 0) {
    return [];
  }
  const weekday = new Date(days[0].date + "T00:00:00Z").getUTCDay();

  const offset = (weekday + 6) % 7;

  const paddedDays: (Day | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...days,
  ];

  const result: (Day | null)[][] = [];

  for (let i = 0; i < paddedDays.length; i += 7) {
    result.push(paddedDays.slice(i, i + 7));
  }
  return result;
}
