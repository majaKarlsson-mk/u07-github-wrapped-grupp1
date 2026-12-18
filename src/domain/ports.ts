import type { Year } from "./year";

// Portarna: vad appen behöver från omvärlden. Bara typer, inget hur.
// En adapter i data/ är ett objekt som uppfyller en av typerna.

export type GitHubSource = {
  getYear(login: string): Promise<Year>;
};

// Skribenten får meningar med fakta som appen har räknat fram,
// och skriver en kort text om året utifrån dem.
export type Writer = {
  write(facts: string[]): Promise<string>;
};

// Porten för de sparade åren skriver ni själva.
export type SavedYear = {
  year: Year;
  savedAt: string;
}

export type SavedYears = {
  list(): SavedYear[];
  get(login: string): SavedYear | undefined;
  save(year: Year): void;
  remove(login: string): void;
}

// namn jämförs med toLowerCase(), cachen gäller i 1 timme och bara sparade år cachas.