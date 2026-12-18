import type { GitHubSource } from "../domain/ports.js";
import { parseYear } from "./parse-github.js";

export const githubLive: GitHubSource = {
  async getYear(login) {
    
  },
};