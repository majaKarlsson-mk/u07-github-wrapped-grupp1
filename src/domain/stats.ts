import type { Day } from "./year";

// Statistiken räknas fram här, med rena funktioner:
// samma data in ger alltid samma svar ut.
//
// Startrepot räknar fram en enda sak: antalet bidrag. Resten skriver ni,
// till exempel den bästa dagen, den längsta sviten och det mest använda språket.

export function total(days: Day[]): number {
  return days.reduce((sum, day) => sum + day.count, 0);
}

export function activeDays(days: Day[]): number {
  return days.filter(day => day.count > 0).length;
}

export function bestDay(days: Day[]): Day | undefined {
  if (days.length === 0) return undefined;
  return days.reduce((max, current) => current.count > max.count ? current : max );
}