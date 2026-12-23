import type { SavedYear } from "../domain/ports";
import type { Day, Repo, Year } from "../domain/year";

const isDay = (value: unknown): value is Day => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const day = value as Day;

  return (
    typeof day.date === "string" &&
    typeof day.count === "number"
  );
};

const isRepo = (value: unknown): value is Repo => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const repo = value as Repo;

  return (
    typeof repo.name === "string" &&
    (typeof repo.language === "string" || repo.language === null) &&
    typeof repo.commits === "number"
  );
};
const isYear = (value: unknown): value is Year => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const year = value as Year;

  return (
    typeof year.login === "string" &&
    Array.isArray(year.days) &&
    year.days.every(isDay) &&
    Array.isArray(year.repos) &&
    year.repos.every(isRepo)
  );
};
const isSavedYear = (value: unknown): value is SavedYear => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const saved = value as SavedYear;

  return (
    isYear(saved.year) &&
    typeof saved.savedAt === "string" &&
    Number.isFinite(Date.parse(saved.savedAt))
  );
};
export const parseSaved = (value: unknown): SavedYear[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isSavedYear);
};