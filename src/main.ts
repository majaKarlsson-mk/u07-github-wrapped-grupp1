import { githubFake } from "./data/github-fake";
import { githubLive } from "./data/github-live";
import { writeFake } from "./data/writer-fake";
import { writerLive } from "./data/writer-live";
import { facts } from "./domain/facts";
import { isValidLogin } from "./domain/login";
import { renderSaved } from "./ui/saved-view";
import { cachedGitHub } from "./domain/cached-github";
import type { GitHubSource, Writer, SavedYears } from "./domain/ports";
import {
  activeDays,
  bestDay,
  languages,
  longestStreak,
  total,
  totalCommits,
} from "./domain/stats";
import type { Stats } from "./domain/stats";
import {
  renderError,
  renderForm,
  renderLoading,
  renderNotFound,
  renderYear,
} from "./ui/render";
import { navigate, startRouter, type Params } from "./ui/router";
import { statsSection } from "./ui/stats-view";
import { setSummary, summary } from "./ui/summary";
import { weeks } from "./domain/calendar";
import { heatmap } from "./ui/heatmap";
import { savedLocal } from "./data/saved-local";
import { saveButton } from "./ui/save-button";
import { githubFakeEmpty } from "./data/github-fake-empty";

// main.ts är den enda filen som känner till alla delar.
// Här väljs adaptrarna, och här kopplas vägarna till vyerna.

// Publicerat används riktig data och AI-text. Lokalt väljs de med ?live och ?ai.
const live = import.meta.env.PROD || new URLSearchParams(location.search).has("live");
const empty = new URLSearchParams(location.search).has("empty");

const saved: SavedYears = savedLocal;

// D5: Sparade år används som cache i en timme, BARA för riktig data.
const CACHE_MAX_AGE_MS = 60 * 60 * 1000;
const github: GitHubSource = 
  empty ? githubFakeEmpty
  : live ? cachedGitHub(githubLive, saved, CACHE_MAX_AGE_MS)
  : githubFake;

const ai = import.meta.env.PROD || new URLSearchParams(location.search).has("ai");
const writer: Writer = ai ? writerLive : writeFake;

function findApp(): HTMLElement {
  const element = document.querySelector<HTMLElement>("#app");
  if (!element) throw new Error("Hittar inte #app i index.html.");
  return element;
}

const app = findApp();

// --- Vägen "/": formuläret ---

function showForm(): void {
  renderForm(app, goToYear);
}

// Formuläret anropar den här när användaren har skrivit ett namn.
function goToYear(login: string): void {
  navigate(`/u/${encodeURIComponent(login)}`);
}

// --- Vägen "/u/:login": någons år ---

async function showYear(params: Params): Promise<void> {
  // Adressen är data utifrån. Ett ogiltigt namn ger "Sidan finns inte".
  const login = params.login;
  if (!isValidLogin(login)) return showNotFound();

  renderLoading(app, "Hämtar året …");

  try {
    const year = await github.getYear(login);

    const stats: Stats = {
      total: total(year.days),
      activeDays: activeDays(year.days),
      commits: totalCommits(year.repos),
      longestStreak: longestStreak(year.days),
      bestDay: bestDay(year.days),
      languages: languages(year.repos),
    };

    const summaryElement = summary();

    const sections: HTMLElement[] = [
      // C: statistiken
      statsSection(stats),

      // A: kartan
      heatmap(
        weeks(year.days),
        Math.max(0, ...year.days.map((day) => day.count)),
      ),

      // B: texten från skribenten
      summaryElement,

      // D: spara-knappen
      saveButton(() => saved.save(year)),
    ];

    renderYear(app, year.login, sections);

    try {
      setSummary(summaryElement, await writer.write(facts(year.login, stats)));
    } catch {
      setSummary(summaryElement, "Ingen text just nu");
    }
  } catch (error) {
    renderError(
      app,
      error instanceof Error ? error.message : "Något gick fel.",
    );
  }
}

// --- Vägen "/sparade": sparade år ---

function showSaved(): void {
  const list = saved.list().map((item) => ({
    login: item.year.login,
    total: total(item.year.days),
    savedAt: item.savedAt,
  }));

  renderSaved(app, list, (login) => {
    saved.remove(login);
    showSaved();
  });
}

// --- Allt annat ---

function showNotFound(): void {
  renderNotFound(app);
}

// Routern kör vyn för den väg som matchar adressen.
startRouter(
  [
    { path: "/", view: showForm },
    { path: "/u/:login", view: showYear },
    { path: "/sparade", view: showSaved },
  ],
  showNotFound,
);