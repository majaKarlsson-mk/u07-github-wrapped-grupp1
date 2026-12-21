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


export function level(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (max === 0 || count === 0) {
    return 0;
  }
  const calculatedLevel = Math.ceil((count / max) * 4);

  if (calculatedLevel >= 4) {
    return 4;
  }
  if (calculatedLevel === 3) {
    return 3;
  }
  if (calculatedLevel === 2) {
    return 2;
  }
  return 1;
}
