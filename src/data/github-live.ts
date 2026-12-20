import type { GitHubSource } from "../domain/ports.js";
import { parseYear } from "./parse-github.js";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export const githubLive: GitHubSource = {
  async getYear(login) {
    const response = await fetch(
      `/api/github?login=${encodeURIComponent(login)}`,
    );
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
