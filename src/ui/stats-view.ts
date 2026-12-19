import { text } from "./components";
import type { Day } from "../domain/year";

export type Stats = {
  total: number;
  activeDays: number;
  commits: number;
  longestStreak: number;
  bestDay: Day | undefined;
  languages: { language: string; commits: number }[];
}

export function statsSection(stats: Stats): HTMLElement {
  const bestDay = stats.bestDay ? 
  new Date(stats.bestDay.date).toLocaleDateString("sv-SE", {
    day: "numeric",
    month: "long",
  })
  : "-";

  const topLanguages = stats.languages.slice(0, 3).map(l => l.language).join(", ") || "-"

  const section = document.createElement("section");
  section.className = "stats"; // Sätt bentogrid css på denna klass

  section.append(
    statCard("Bidrag", String(stats.total)),
    statCard("Aktiva dagar", String(stats.activeDays)),
    statCard("Commits", String(stats.commits)),
    statCard("Längsta streak", String(stats.longestStreak)),
    statCard("Bästa dag", bestDay),
    statCard("Top 3 språk", topLanguages)
  );
  return section;
}

function statCard(label: string, value: string): HTMLElement {
  const card = document.createElement("div");
  card.className = "card";

  const statNumber = text("p", value);
  statNumber.className = "number";
  card.append(statNumber, text("p", label));
  return card;
}


// Spara alla stats i ett objekt ex const stats = {total: total(days) .... } ??
// Ska det då finnas i main?

// Skapa kort för varje stat? som ett bentogrid? 