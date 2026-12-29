import type { GitHubSource, SavedYears } from "./ports";

export function cachedGitHub(
  source: GitHubSource,
  saved: SavedYears,
  maxAgeMs: number,
): GitHubSource {
  return {
    async getYear(login: string) {
      const cached = saved.get(login);

      if (
        cached &&
        Date.now() - Date.parse(cached.savedAt) < maxAgeMs
      ) {
        return cached.year;
      }

      const year = await source.getYear(login);

      if (cached) {
        saved.save(year);
      }

      return year;
    },
  };
}