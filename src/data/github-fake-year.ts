import type { Day } from "../domain/year.js";

// Befintliga testdagar med bidrag.
const existingDays: Day[] = [
  { date: "2026-12-01", count: 3 },
  { date: "2026-12-02", count: 0 },
  { date: "2026-12-03", count: 5 },
  { date: "2026-12-04", count: 2 },
  { date: "2026-12-05", count: 4 },
  { date: "2026-12-06", count: 0 },
  { date: "2026-12-07", count: 0 },
  { date: "2026-12-08", count: 1 },
  { date: "2026-12-09", count: 7 },
  { date: "2026-12-10", count: 2 },
  { date: "2026-12-11", count: 6 },
  { date: "2026-12-12", count: 3 },
  { date: "2026-12-13", count: 0 },
  { date: "2026-12-14", count: 1 },
];

export function createFakeYear(): Day[] {
  const days: Day[] = [];
  const date = new Date("2026-01-01T00:00:00Z");

  for (let i = 0; i < 365; i++) {
    const dateString = date.toISOString().slice(0, 10);

    const existingDay = existingDays.find(
      (day) => day.date === dateString,
    );

    days.push({
      date: dateString,
      count: existingDay ? existingDay.count : 0,
    });

    date.setUTCDate(date.getUTCDate() + 1);
  }

  return days;
}