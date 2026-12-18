import type { Year, Day, Repo } from "../domain/year.js";

export function parseYear(data: unknown): Year {
  if (typeof data !== "object" || data === null) {
    throw new Error("GitHub svarade inte med ett år.");
  }
  if (!("login" in data) || typeof data.login !== "string") {
    throw new Error("GitHub svarade utan användarnamn.");
  }
  if (!("contributionDays" in data) || !Array.isArray(data.contributionDays)) {
    throw new Error("GitHub svarade med ogiltiga bidragsdagar.");
  }
    if (!("repositories" in data) || !Array.isArray(data.repositories)) {
    throw new Error("GitHub svarade med ogiltiga repositories.");
  }
  return {
    login: data.login,
    days: data.contributionDays.map(parseDay),
    repos: data.repositories.map(parseRepo),
  };
}

function parseDay(value: unknown): Day {
  if (typeof value !== "object" || value === null) {
    throw new Error("GitHub svarade med en ogiltig bidragsdag.");
  }
  if (!("date" in value) || typeof value.date !== "string") {
    throw new Error("GitHub svarade med en dag utan datum.");
  }
  if (
    !("contributionCount" in value) ||
    typeof value.contributionCount !== "number"
  ) {
    throw new Error("GitHub svarade med en dag utan antal bidrag.");
  }
  return {
    date: value.date,
    count: value.contributionCount,
  };
}

function parseRepo(value: unknown): Repo {
  if (typeof value !== "object" || value === null) {
    throw new Error("GitHub svarade med ett ogiltigt repo.");
  }
  if (!("name" in value) || typeof value.name !== "string") {
    throw new Error("GitHub svarade med en repo utan namn.");
  }
  if (
    !("primaryLanguage" in value) || (typeof value.primaryLanguage !== "string" &&  value.primaryLanguage !== null) ) {
    throw new Error("GitHub svarade med ett ogiltigt språk.");
  }
    if (!("totalCount" in value) || typeof value.totalCount !== "number") {
    throw new Error("GitHub svarade med ett repo utan antal commits.");
  }
    return {
    name: value.name,
    language: value.primaryLanguage,
    commits: value.totalCount,
  };
}

