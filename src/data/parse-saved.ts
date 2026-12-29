import type { SavedYear } from "../domain/ports";
import type { Day, Repo, Year } from "../domain/year";
import { isRecord } from "./guards";
import { isValidLogin } from "../domain/login";

const isDay = (value: unknown): value is Day => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.date === "string" &&
    typeof value.count === "number"
  );
};

const isRepo = (value: unknown): value is Repo => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === "string" &&
    (typeof value.language === "string" || value.language === null) &&
    typeof value.commits === "number"
  );
};

const isYear = (value: unknown): value is Year => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.login === "string" &&
    isValidLogin(value.login) &&
    Array.isArray(value.days) &&
    value.days.every(isDay) &&
    Array.isArray(value.repos) &&
    value.repos.every(isRepo)
  );
};

const isSavedYear = (value: unknown): value is SavedYear => {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isYear(value.year) &&
    typeof value.savedAt === "string" &&
    Number.isFinite(Date.parse(value.savedAt))
  );
};

export const parseSaved = (value: unknown): SavedYear[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter(isSavedYear);
};