import { githubFake } from "./data/github-fake";
import { githubLive } from "./data/github-live";
import { isValidLogin } from "./domain/login";
import type { GitHubSource } from "./domain/ports";
import { activeDays, total } from "./domain/stats";
import {
  renderError,
  renderForm,
  renderLoading,
  renderNotFound,
  renderYear,
} from "./ui/render";
import { navigate, startRouter, type Params } from "./ui/router";
import { statsSection } from "./ui/stats-view";
import { heatmap } from "./ui/heatmap";
import { weeks } from "./domain/calendar";

// renderYear(app, year.login, total(year.days), activeDays(year.days)); Tidigare kod fårn andreas
// HTML Array med funktioner som returnerar HTMLElement för att visa statsen

// main.ts är den enda filen som känner till alla delar.
// Här väljs adaptrarna, och här kopplas vägarna till vyerna.

// GitHub-adaptern väljs med ?live i adressen.
// Med ?live används riktig GitHub-data, annars används testdata.

// Samma princip kommer att användas för skribenten och de sparade åren.

const live = new URLSearchParams(location.search).has("live");
const github: GitHubSource = live ? githubLive : githubFake;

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
    const sections: HTMLElement[] = [
      // C: statistiken

      statsSection(total(year.days), activeDays(year.days)),

      // A: kartan

      heatmap(weeks(year.days),
        Math.max(0, ...year.days.map((day) => day.count)),
      ),

      // B: texten från skribenten

      // D: spara-knappen
    ];

    renderYear(app, year.login, sections);
  } catch (error) {
    renderError(
      app,
      error instanceof Error ? error.message : "Något gick fel.",
    );
  }
}

// --- Allt annat ---

function showNotFound(): void {
  renderNotFound(app);
}

// Vägarna. Routern kör vyn för den väg som matchar adressen.
// Två vägar finns. Den tredje, sidan med de sparade åren, lägger ni till.
startRouter(
  [
    { path: "/", view: showForm },
    { path: "/u/:login", view: showYear },
  ],
  showNotFound,
);
