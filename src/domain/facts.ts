
import type { Stats } from "./stats";

export function facts(login: string, stats: Stats): string[] {
    const sentences =  [
        `${login} gjorde ${stats.total} bidrag under 2026.`,
        `${login} hade ${stats.activeDays} aktiva dagar och en längsta streak på ${stats.longestStreak} dagar.`,
        `${login} hade totalt ${stats.commits} commits.`,
    ];

    if (stats.languages.length > 0 ) {
        const top = stats.languages.slice(0, 3).map(l => l.language).join(", ");
        sentences.push(`${login}s mest anävnda språk var ${top}.`);
    }

    if (stats.bestDay) {
        sentences.push(`${login} gjorde flest bidrag den ${stats.bestDay.date}, med ${stats.bestDay.count} bidrag.`)
    }
    return sentences;
}