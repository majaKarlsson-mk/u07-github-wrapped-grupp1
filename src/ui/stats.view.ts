import { text } from "./components";

// Statistiken på årssidan. Del C bygger ut den.
export function statsSection(total: number, activeDays: number): HTMLElement {
  const number = text("p", `${total} bidrag`);
  number.className = "number";

  const section = document.createElement("section");
  section.append(number, text("p", `${activeDays} aktiva dagar`));
  return section;
}