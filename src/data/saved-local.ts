import type { SavedYears, SavedYear } from "../domain/ports";
import type { Year } from "../domain/year"
import { parseSaved } from "./parse-saved";

const STORAGE_KEY = "saved-years";
const read = (): SavedYear[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (!raw) return [];

    const parsed = JSON.parse(raw);

  return parseSaved(parsed);
  } catch {
    return [];
  }
};
const write = (items: SavedYear[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
};
export const savedLocal: SavedYears = {
  list() {
    return read();
  },

  get(login: string) {
    return read().find(
      (item) => item.year.login.toLowerCase() === login.toLowerCase()
    );
  },

  save(year: Year) {
    const items = read().filter(
      (item) => item.year.login.toLowerCase() !== year.login.toLowerCase()
    );

    items.push({
      year,
      savedAt: new Date().toISOString(),
    });

    write(items);
  },

  remove(login: string) {
    const items = read().filter(
      (item) => item.year.login.toLowerCase() !== login.toLowerCase()
    );

    write(items);
  },
};