import { text } from "./components";

export function summary(): HTMLElement {
    const element = text("p", "Skriver sammanfattning...");
    element.className = "summary";
    return element;
}

export function setSummary(summaryEl: HTMLElement, content: string): void {
    summaryEl.textContent = content;
}