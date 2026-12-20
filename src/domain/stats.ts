import type { Day, Repo } from "./year";

// Ta bort denna typ i stats-view.ts och behåll bara denna.
export type Stats = {
  total: number;
  activeDays: number;
  commits: number;
  longestStreak: number;
  bestDay: Day | undefined;
  languages: { language: string; commits: number }[];
}

// Statistiken räknas fram här, med rena funktioner:
// samma data in ger alltid samma svar ut.
//
// Startrepot räknar fram en enda sak: antalet bidrag. Resten skriver ni,
// till exempel den bästa dagen, den längsta sviten och det mest använda språket.

export function total(days: Day[]): number {
  return days.reduce((sum, day) => sum + day.count, 0);
}

export function activeDays(days: Day[]): number {
  return days.filter(day => day.count > 0).length;
}

export function longestStreak(days: Day[]): number {
  let longest: number = 0;
  let current: number = 0;

  for (const day of days) {
    current = day.count > 0 ? current + 1 : 0;
    longest = Math.max(longest, current);
  }
  return longest;
};

export function languages(repos: Repo[]): { language: string; commits: number }[] {
  const totals = repos.reduce<Record<string, number>>((acc, repo) => {
    const language = repo.language;
    if (!language) return acc;

    acc[language] = (acc[language] ?? 0) + repo.commits;
    return acc;
  }, {});

  return Object.entries(totals)
    .map(([language, commits]) => ({ language, commits }))
    .sort((a, b) => b.commits - a.commits);
}

// Dubbelkolla hur många repos man får ifrån apiet (kan finnas maxgräns på 25) isåfall kanske visa det i ui.
export function totalCommits(repos: Repo[]): number {
  return repos.reduce((sum, repo) => sum + repo.commits, 0);
}

export function bestDay(days: Day[]): Day | undefined {
  if (days.length === 0) return undefined;
  return days.reduce((max, current) => current.count > max.count ? current : max );
}