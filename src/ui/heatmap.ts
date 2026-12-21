import type { Day } from "../domain/year.js";
import { level } from "../domain/calendar.js";
import { text } from "./components.js";

export function heatmap(weeks: (Day | null)[][], max: number): HTMLElement {
  const map = document.createElement("div");

  console.log("Antal veckor:", weeks.length);
  console.log("Antal dagar:", weeks.flat().length);

  map.className = "heatmap";
  map.setAttribute("role", "img");
  map.setAttribute("aria-label", "Bidrag per dag under året");

  weeks.forEach((week) => {
    week.forEach((day) => {
      const cell = document.createElement("span");

      if (day !== null) {
        const dayLevel = level(day.count, max);
        cell.className = `level-${dayLevel}`;
        const date = new Date(day.date + "T00:00:00Z");
        const formattedDate = date.toLocaleDateString("sv-SE", {
          day: "numeric",
          month: "long",
          timeZone: "UTC",
        });
        cell.title = `${day.count} bidrag, ${formattedDate}`;
        cell.setAttribute(
          "aria-label",
          `${day.count} bidrag, ${formattedDate}`,
        );
      }

      map.append(cell);
    });
  });
  const legend = document.createElement("div");
  legend.className = "heatmap-legend";
  legend.append(text("span", "Mindre"));
  for (let i = 0; i <= 4; i++) {
    const square = document.createElement("span");
    square.className = `level-${i}`;
    legend.append(square);
  }
  legend.append(text("span", "Mer"));

  const container = document.createElement("section");
  container.append(map, legend);

  return container;
}
