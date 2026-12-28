import type { Day } from "../domain/year.js";
import { level } from "../domain/calendar.js";
import { text } from "./components.js";

export function heatmap(weeks: (Day | null)[][], max: number): HTMLElement {
  const container = document.createElement("section");
  container.className = "heatmap-container";

  const layout = document.createElement("div");
  layout.className = "heatmap-layout";

  const weekdays = document.createElement("div");
  weekdays.className = "heatmap-weekdays";
  ["M", "O", "F"].forEach((day) => {
    weekdays.append(text("span", day));
  });

  const map = document.createElement("div");
  const scrollContainer = document.createElement("div");
  scrollContainer.className = "heatmap-scroll";

  map.className = "heatmap";
  map.setAttribute("role", "img");
  map.setAttribute("aria-label", "Bidrag per dag under året");

  scrollContainer.append(map);
  const months = document.createElement("div");
  months.className = "heatmap-months";
  scrollContainer.prepend(months);

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Maj",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Okt",
    "Nov",
    "Dec",
  ];

  weeks.forEach((week, weekIndex) => {
    week.forEach((day) => {
      if (day !== null && day.date.slice(8, 10) === "01") {
        const monthIndex = Number(day.date.slice(5, 7)) - 1;

        const label = text("span", monthNames[monthIndex]);
        label.style.gridColumn = String(weekIndex + 1);

        months.append(label);
      }
    });
  });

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

  layout.append(weekdays, scrollContainer);
  container.append(layout, legend);

  return container;
}
