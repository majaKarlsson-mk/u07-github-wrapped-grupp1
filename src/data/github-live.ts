import type { GitHubSource } from "../domain/ports.js";
import { parseYear } from "./parse-github.js";
import { isRecord } from "./guards.js";

export const githubLive: GitHubSource = {
  async getYear(login) {
    let response: Response;

    try {
      response = await fetch(`/api/github?login=${encodeURIComponent(login)}`);
    } catch {
      throw new Error(
        "Kunde inte kontakta servern. Kontrollera anslutningen och försök igen.",
      );
    }
    const data: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      if (isRecord(data) && typeof data.error === "string") {
        throw new Error(data.error);
      }

      throw new Error(`GitHub-funktionen svarade ${response.status}.`);
    }

    return parseYear(data);
  },
};
