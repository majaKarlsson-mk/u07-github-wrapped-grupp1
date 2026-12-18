import type { Year } from "../domain/year.js";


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

return {
  login: data.login,
  days: [],
  repos: []
};
}