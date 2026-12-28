import type { GitHubSource } from "../domain/ports";
import { createFakeYear } from "./github-fake-year";

export const githubFakeEmpty: GitHubSource = {
    async getYear(login: string) {
        return { login, 
            days: createFakeYear().map(day => ({ ...day, count: 0 })),
            repos: [] };
    },
};

