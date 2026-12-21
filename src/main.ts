import { githubFake } from "./data/github-fake";
import { writeFake } from "./data/writer-fake";
import { isValidLogin } from "./domain/login";
import type { GitHubSource, Writer } from "./domain/ports";
import { activeDays, bestDay, languages, longestStreak, total, totalCommits } from "./domain/stats";
import { renderError, renderForm, renderLoading, renderNotFound, renderYear } from "./ui/render";
import { navigate, startRouter, type Params } from "./ui/router";
import { statsSection } from "./ui/stats-view";
import { setSummary, summary } from "./ui/summary";


// renderYear(app, year.login, total(year.days), activeDays(year.days)); Tidigare kod fårn andreas
// HTML Array med funktioner som returnerar HTMLElement för att visa statsen


// main.ts är den enda filen som känner till alla delar.
// Här väljs adaptrarna, och här kopplas vägarna till vyerna.

// Än så länge finns bara den falska adaptern. När ni har skrivit den riktiga
// väljer ni mellan dem här, till exempel med ?live i adressen:
//
//   const live = new URLSearchParams(location.search).has("live");
//   const github: GitHubSource = live ? githubLive : githubFake;
//
// Samma sak gäller skribenten och de sparade åren.
const github: GitHubSource = githubFake;
const writer: Writer = writeFake;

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
  // Skapa stats objektet här med stats funktionerna tex bestDay: bestDay(year.days). Använd det sen i sections istället för att skiska in alla funktioner
    const summaryElement = summary();

    const sections: HTMLElement[] = [
      // C: statistiken
      statsSection({
        total: total(year.days),
        activeDays: activeDays(year.days),
        commits: totalCommits(year.repos),
        longestStreak: longestStreak(year.days),
        bestDay: bestDay(year.days),
        languages: languages(year.repos),
      }),
      // A: kartan

      // B: texten från skribenten
      summaryElement,
      
      // D: spara-knappen
    ]
    
    renderYear(app, year.login, sections);
    setSummary(summaryElement, await writer.write(["maja gjorde 34 bidrag under 2026."]))
  } catch (error) {
    renderError(app, error instanceof Error ? error.message : "Något gick fel.");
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
