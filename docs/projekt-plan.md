Skrivet för: hela gruppen. Texten är tänkt att klistras in i en .md-fil och läggas som tickets i GitHub Projects.

---

# Plan: Året i kod (u07)

## Status för fas 0 (kontrollerad 17 dec)

| Ticket | Status |
|---|---|
| T0-1 Skelett för årsvyn | **Klar.** `renderYear` tar emot `sections`, `components.ts` och `stats.view.ts` finns, och `npm run check` visar inga fel. Pushad till `main` |
| T0-2 Porten för sparade år | **Nästan klar.** `SavedYear` och `SavedYears` finns i `ports.ts` och är committade, men **inte pushade** |
| T0-3 Uppsättning av repot | **Delvis klar.** Se listan nedan |

Kvar att göra innan delarna börjar:

- [ ] **Pusha T0-2.** Commiten `ac70e31` finns bara lokalt: `git push`
- [ ] **Slå på regeln för `main`.** Det finns en ruleset som heter `main` och kräver PR, men den står på `Disabled`. Settings → Rules → Rulesets → main → Enforcement status: **Active**. Därför har commits hittills kunnat gå direkt till `main` utan PR
- [ ] **Skapa etiketterna** `del-A`, `del-B`, `del-C`, `del-D`, `team`, `blockerad`. Ingen av dem finns än
- [ ] **Skapa ett issue per ticket.** Repot har inga issues än. Tavlan i Projects är inte kontrollerad
- [ ] **Skriv besluten i `ports.ts`** som kommentarer: namn jämförs med `toLowerCase()`, cachen gäller i 1 timme, bara sparade år cachas. Ersätt också raden `// Porten för de sparade åren skriver ni själva.`
- [ ] **Städa bort utkommenterad kod:** gamla `text` och `link` överst i `src/ui/render.ts`, det gamla anropet `// renderYear(app, year.login, total(...` och kommentaren `// HTML Array med funktioner ...` i `src/main.ts`
- [ ] **Lägg in platshållarna** i `sections` i `showYear`: `// C: statistiken`, `// A: kartan`, `// B: texten från skribenten`, `// D: spara-knappen`, med en tomrad mellan varje. De minskar risken för krockar när alla lägger till sina rader
- [ ] **Var och en:** egen `.env` och rätt `user.email` i git. Kontrollerat för en person, inte för resten av gruppen

Filen heter `src/ui/stats.view.ts`, med punkt, inte `stats-view.ts` som det står i beskrivningen av T0-1. Det fungerar, men andra filer i repot använder bindestreck (`github-fake.ts`). Bestäm er för en stil.

---

## Svar på frågorna om statistiken

| # | Statistik | Vad det betyder här | Var datan finns | Svar i det falska året |
|---|---|---|---|---|
| 1 | Aktiva dagar | Antal dagar med minst 1 bidrag | `year.days` | 10 (`activeDays` finns redan) |
| 2 | Mest använda språk | Summan av commits per språk, sorterad. Repon med `language: null` hoppas över | `year.repos` | TypeScript, 50 commits |
| 3 | Antal commits | Summan av `commits` i alla repon | `year.repos` | 91 |
| 4 | Längsta svit | Flest dagar i rad med minst 1 bidrag | `year.days` | 5 dagar (8–12 dec) |
| 5 | Bästa dag | Dagen med flest bidrag. Vid lika: den första | `year.days` | 9 december, 7 bidrag |
| 6 | Antal bidrag | Summan av `count` för alla dagar (`total` finns redan) | `year.days` | 34 |

**Bidrag och commits är inte samma sak.**
- Bidrag (contributions) är de gröna rutorna på GitHub. Där räknas commits, pull requests, issues, code reviews och nya repon. Siffran "790 contributions" på bilden är bidrag.
- Commits räknas bara från `repositories[].totalCount`, och GitHub-funktionen tar med högst 25 repon. Commits blir därför ofta lägre än bidrag.
- I det falska året är commits (91) fler än bidrag (34). Det är påhittad data som inte hänger ihop. Det är ingen bugg i er kod.

**Språk:** GitHub ger bara repots huvudspråk. Ett repo med 40 commits och huvudspråket TypeScript räknas som 40 TypeScript-commits. Skriv det som en begränsning i README:n.

**Kartan (heatmap):** varje dag i `year.days` blir en ruta. Rutorna ligger i kolumner om 7 dagar, en kolumn per vecka. Färgen beror på antalet bidrag, i 5 nivåer (0–4). Det mesta av kartan går att bygga med datan som redan finns.
- Funktionen hämtar kalenderåret 2026 (1 jan–31 dec). GitHubs profil visar i stället de senaste 365 dagarna.
- Titta på svaret från `/api/github` och kolla hur dagar efter idag ser ut.

---

## Så undviker vi krockar

1. **Ticket 0 görs först, tillsammans.** Där bestäms hur årsvyn byggs, så att varje del kan lägga till en egen sektion utan att ändra någon annans kod.
2. **Varje person har egna filer.** Delade filer är `main.ts`, `stats.ts`, `style.css` och `index.html`. I dem gör man små tillägg och skriver aldrig om andras rader.
3. **En gren och en PR per ticket.** Små PR:er. Någon annan granskar varje PR.
4. **Hämta `main` ofta:** `git switch main && git pull`, sedan `git switch din-gren && git merge main`.
5. **CSS:** varje del får ett eget avsnitt i `style.css` med en kommentar som rubrik, till exempel `/* --- Karta (A) --- */`.
6. **Kör `npm run check` före varje PR.**

**GitHub Projects:** använd kolumnerna Backlog, Redo, Pågår, Granskas och Klar. Skriv "Blockeras av #nr" i ett issue som väntar på ett annat. Etiketter: `del-A`, `del-B`, `del-C`, `del-D`, `team`, `blockerad`.

---

## Beroenden i korthet

```
T0-1 Skelett för årsvyn ──┬──> alla UI-tickets (A6, B1, C5, D3)
T0-2 Porten SavedYears ───┴──> D2, D3, D4
D2 localStorage + A3 välj adapter ──> D5 sparade år som cache
A1 parseYear ──> A2 githubLive ──> A3 välj adapter ──> A4 felsidor
A5 kalender (domän) ──> A6 karta (UI)
C1–C4 statistik ··> B2 fakta   (mjukt beroende: B2 kan börja med total och activeDays)
B1 falsk skribent ──> B4 statistik syns även vid fel
A2 + B3 ──> E1 Netlify fungerar fullt ut (publiceringen kan sättas upp redan dag 1)
Allt ──> E3 README, E5 tagg
```

**Hårda beroenden** (måste vara mergade först): T0-1, T0-2, A1 före A2, A2 före A3/A4, A5 före A6, B1 före B4, D2 och A3 före D5.
**Mjuka beroenden** (går att börja med en låtsasversion): B2 väntar på C1–C4, A6 kan testas med de 14 falska dagarna.

---

## Fas 0: tillsammans, dag 1

### T0-1 Skelett för årsvyn
**Blockerar:** alla UI-tickets. **Vem:** en skriver, alla tittar. **Tid:** ca 1 timme.
- Flytta `text` och `link` från `src/ui/render.ts` till `src/ui/components.ts` och exportera dem.
- Ändra `renderYear` till `renderYear(root, login, sections: HTMLElement[])`. Vyn ritar rubriken, varje sektion i ordning och länken "Ett år till".
- I `showYear` i `main.ts`: bygg listan `sections`. Skriv en kommentarsrad per del (`// C: statistik`, `// A: karta`, `// B: text`, `// D: spara-knapp`) där varje del sedan lägger sin rad.
- Flytta visningen av bidrag och aktiva dagar till en första sektion.
- **Klart när:** sidan visar samma sak som innan, `npm run check` ger inga fel och ändringen är mergad till `main`.

### T0-2 Porten för sparade år
**Blockerar:** D2–D5. **Vem:** D leder, alla godkänner.
- Gruppen har bestämt: **hela året sparas**, så att de sparade åren kan användas som cache (D5).
- Skriv typerna i `src/domain/ports.ts`:
  ```ts
  export type SavedYear = { year: Year; savedAt: string };
  export type SavedYears = {
    list(): SavedYear[];
    get(login: string): SavedYear | undefined;
    save(year: Year): void;
    remove(login: string): void;
  };
  ```
- Bestäm tre saker och skriv dem som kommentarer i porten: stora och små bokstäver i namn, hur länge cachen gäller, och om bara sparade år cachas. Se detaljerna i "Fas 0, steg för steg".
- **Klart när:** porten är mergad och alla är överens om de tre besluten.

### T0-3 Uppsättning av repot
**Blockerar:** inget.
- Slå på branch protection för `main` (kräv PR och 1 granskning).
- Skapa Projects-tavlan och lägg in alla tickets.
- Alla skapar en egen `.env` med `GITHUB_TOKEN` och `OPENROUTER_API_KEY`.
- **Klart när:** alla kan öppna `/api/github?login=eget-namn` lokalt.

---

## Del A: GitHub på riktigt + kartan

### A1 Kontrollera GitHubs svar
**Fil:** `src/data/parse-github.ts`. **Beroenden:** inga.
- `parseYear(data: unknown): Year`. Den kontrollerar `login`, `contributionDays` och `repositories` och översätter GitHubs namn till domänens (`contributionCount` blir `count`, `primaryLanguage` blir `language`, `totalCount` blir `commits`).
- Fel form ger `throw new Error("...")` med en text som går att visa för användaren.
- Börja med att bara kontrollera `login` och returnera tomma listor (steg 6 i kom-igang).
- **Klart när:** rätt svar ger ett `Year`, och fel svar (till exempel `{}`, `null` eller `count: "3"`) ger ett begripligt fel.

### A2 Den riktiga GitHub-adaptern
**Fil:** `src/data/github-live.ts`. **Beroenden:** A1.
- Uppfyller `GitHubSource`. Anropar `` `/api/github?login=${encodeURIComponent(login)}` ``.
- `response.json()` kan kasta ett fel. Fånga det.
- När `!response.ok`: läs `{ error }` som `unknown` och kasta felet med den texten.
- **Klart när:** ditt riktiga år visas, och fel från servern blir ett `Error` med begriplig text.

### A3 Välj adapter i main.ts
**Beroenden:** A2.
- `?live` i adressen ger `githubLive`, annars `githubFake`. Mönstret står i kommentaren i `main.ts`.
- **Klart när:** `localhost:5173/?live#/u/ditt-namn` visar riktig data och utan `?live` visas det falska året.

### A4 Begripliga felsidor
**Beroenden:** A2.
- Ogiltigt namn, ett namn som inte finns (404), en okänd adress och ett nätverksfel ger var sin begriplig sida, aldrig en tom.
- **Klart när:** alla fyra fallen är testade för hand och visar en text och en länk tillbaka.

### A5 Kalendern i domänen
**Fil:** `src/domain/calendar.ts`. **Beroenden:** inga.
- `weeks(days: Day[]): (Day | null)[][]`. Den delar dagarna i veckor om 7 och fyller ut med `null` före årets första dag. 1 januari 2026 är en torsdag.
- Läs veckodagen med `new Date(day.date + "T00:00:00Z").getUTCDay()`. Annars kan tidszonen flytta dagen ett steg.
- `level(count: number, max: number): 0 | 1 | 2 | 3 | 4`. Exempel: `count === 0 ? 0 : Math.ceil((count / max) * 4)`.
- Bestäm om veckan börjar på måndag (svenskt) eller söndag (som GitHub).
- **Klart när:** de 14 falska dagarna ger 3 veckor (2 i full längd plus utfyllnad), och 9 dec ger nivå 4.

### A6 Kartan i vyn
**Fil:** `src/ui/heatmap.ts`. **Beroenden:** T0-1, A5.
- `heatmap(weeks): HTMLElement`. En CSS-grid med en ruta per dag och klassen `level-0` till `level-4`.
- Varje ruta får `title` och `aria-label`, till exempel "7 bidrag, 9 december".
- Etiketter för veckodagar (Mån, Ons, Fre). Etiketter för månader om tiden räcker. En förklaring från Mindre till Mer.
- Lägg in sektionen i `showYear`.
- **Klart när:** kartan syns med falsk data och med ett riktigt år via `?live`.

---

## Del B: Skribenten

### B1 Den falska skribenten och textrutan
**Filer:** `src/data/writer-fake.ts`, `src/ui/summary.ts`. **Beroenden:** T0-1.
- `writerFake` uppfyller `Writer` och svarar alltid med samma text.
- `summary(): HTMLElement` visar "Skriver en text …". Exportera också `setSummary(element, text)`. Använd `textContent`, aldrig `innerHTML`.
- **Klart när:** texten syns i årsvyn.

### B2 Fakta i domänen
**Fil:** `src/domain/facts.ts`. **Beroenden:** mjukt beroende på C1–C4.
- `facts(login, stats): string[]`, till exempel `"anna gjorde 34 bidrag under 2026."`
- Börja med `total` och `activeDays`. Lägg till svit, bästa dag, språk och commits när C har mergat sina funktioner.
- **Klart när:** alla sex siffrorna finns som meningar.

### B3 Den riktiga skribenten
**Fil:** `src/data/writer-live.ts`. **Beroenden:** inga (testa med fakta som är hårdkodade).
- `POST /api/summary` med `{ facts }`. Kontrollera att svaret har `text` som är en sträng. Annars: läs `error` och kasta.
- Testa sparsamt. Gratismodellen tillåter 50 anrop per dag för alla som delar nyckeln.
- **Klart när:** en riktig text kommer tillbaka och en 429 ger ett begripligt fel.

### B4 Statistiken syns även när modellen inte svarar
**Fil:** `main.ts`. **Beroenden:** B1.
- Rita hela årsvyn direkt. Hämta texten efteråt och fyll i den med `setSummary`.
- Om skribenten kastar ett fel: visa "Ingen text just nu". Sidan ska inte gå till felsidan.
- **Klart när:** en skribent som alltid kastar fel ändå visar all statistik.

### B5 Välj skribent i main.ts
**Beroenden:** B3.
- Till exempel `?ai` ger `writerLive`, annars `writerFake`.
- **Klart när:** båda går att köra.

---

## Del C: Statistiken

Alla funktioner i `src/domain/stats.ts` är rena funktioner, som `total`. Kontrollera svaren mot kommentaren i `github-fake.ts`.

### C1 `bestDay(days): Day | undefined`
**Beroenden:** inga. **Klart när:** svaret är `{ date: "2026-12-09", count: 7 }`. Ett tomt år ger `undefined`.

### C2 `longestStreak(days): number`
**Beroenden:** inga. **Klart när:** svaret är 5. Ett tomt år eller ett år med bara nollor ger 0.

### C3 `languages(repos): { language: string; commits: number }[]`
**Beroenden:** inga.
- Summera per språk, hoppa över `null` och sortera från flest commits. Det mest använda språket är `languages(repos)[0]`.
- **Klart när:** svaret är TypeScript 50, JavaScript 25, CSS 12.

### C4 `totalCommits(repos): number`
**Beroenden:** inga. **Klart när:** svaret är 91.

### C5 Statistiken i vyn
**Fil:** `src/ui/stats.view.ts` (finns redan, från T0-1). **Beroenden:** T0-1 (klar). Siffror som saknas kan visas som platshållare tills C1–C4 är klara.
- Komponenten `statCard(label, value)` (se `vyer.md`) och en sektion med bidrag, aktiva dagar, commits, längsta svit, bästa dag och de tre mest använda språken.
- Datum på svenska: `new Date(date).toLocaleDateString("sv-SE", { day: "numeric", month: "long" })` ger "9 december".
- **Klart när:** alla sex siffrorna syns och stämmer med det falska året.

### C6 Kantfall
**Beroenden:** C1–C5.
- Ett år med 0 bidrag och inga repon ger "–" i stället för `undefined` eller `NaN`.
- **Klart när:** en falsk adapter med tomt år ger en hel sida.

---

## Del D: Sparade år

### D1 = T0-2 (porten, gjord i fas 0)

### D2 Adaptern för localStorage
**Filer:** `src/data/saved-local.ts`, `src/data/parse-saved.ts`. **Beroenden:** T0-2.
- `saved-local.ts` uppfyller `SavedYears`. Allt sparas under en nyckel, till exempel `localStorage.setItem("saved-years", JSON.stringify(list))`.
- `JSON.parse` inuti `try/catch`. Kastar den ett fel blir listan tom.
- `parse-saved.ts` kontrollerar det som lästs, som `unknown`:
  - det är en lista
  - varje post har `savedAt` som sträng och ett `year`
  - `year.login` klarar `isValidLogin`
  - `year.days` är en lista där varje dag har `date` som sträng och `count` som tal
  - `year.repos` är en lista där varje repo har `name` som sträng, `language` som sträng eller `null` och `commits` som tal
  - poster som inte klarar kontrollen slängs, resten behålls
- `parseYear` från A1 går inte att återanvända. Den läser GitHubs namn (`contributionCount`), här är det domänens namn (`count`).
- Namn jämförs med `toLowerCase()`, enligt beslutet i T0-2. `save` ersätter ett år som redan finns, så samma namn sparas aldrig två gånger.
- **Klart när:** skräp som skrivs in i DevTools (till exempel `"hej"`, `[1,2]`, `[{"year":{"login":"<img>"}}]` eller en dag med `"count":"3"`) ger en tom eller filtrerad lista, inte en krasch.

### D3 Spara-knappen
**Fil:** `src/ui/save-button.ts`. **Beroenden:** T0-1, T0-2.
- `saveButton(onSave: () => void): HTMLElement`. Visar "Sparat" efter ett klick.
- `main.ts` skickar med en funktion som anropar `saved.save(year)` med året som visas. Inget nytt anrop till GitHub behövs.
- **Klart när:** ett klick sparar och året finns kvar efter omladdning (kolla under Application → Local Storage i DevTools).

### D4 Sidan /sparade
**Filer:** `src/ui/saved-view.ts`, `main.ts`, `index.html`. **Beroenden:** T0-2. Kan börja med en hårdkodad lista innan D2 är klar.
- `renderSaved(root, list, onRemove)`. Varje rad är en länk till `#/u/namn` och har en knapp för att ta bort.
- Eftersom hela året är sparat kan raden visa siffror direkt, till exempel "maja · 412 bidrag · sparad 17 dec". Räkna med `total` från domänen i `main.ts`, inte i vyn.
- `showSaved` i `main.ts`, vägen `{ path: "/sparade", view: showSaved }` och länken `<a href="#/sparade">Sparade</a>` i `<nav>`.
- En tom lista ger texten "Inga sparade år än".
- **Klart när:** `/#/sparade` listar, länkar och tar bort.

### D5 Sparade år som cache
**Filer:** `src/domain/cached-github.ts`, `main.ts`. **Beroenden:** T0-2, D2, A3.
- En funktion som tar en `GitHubSource` och en `SavedYears` och returnerar en ny `GitHubSource`:
  ```ts
  export function cachedGitHub(source: GitHubSource, saved: SavedYears, maxAgeMs: number): GitHubSource
  ```
- `getYear(login)`:
  1. Finns året i `saved.get(login)` och är `savedAt` yngre än `maxAgeMs`: returnera det sparade året.
  2. Annars: hämta med `source.getYear(login)`.
  3. Var året sparat sedan tidigare: spara det nya med `saved.save(year)`, så att cachen blir färsk.
- För att jämföra tid: `Date.now() - Date.parse(savedAt) < maxAgeMs`.
- I `main.ts`: `const github = cachedGitHub(live ? githubLive : githubFake, saved, 60 * 60 * 1000);`
- **Varför den här formen:** `showYear` märker ingen skillnad, för den får fortfarande en `GitHubSource`. Cachen slås av genom att ändra en rad i `main.ts`. Funktionen importerar bara portar och inga adaptrar, så den får ligga i domänen.
- **Klart när:** ett sparat år visas utan något anrop till `/api/github` (kolla fliken Network i DevTools med `?live`), och ett sparat år som är äldre än 1 timme hämtas på nytt. Testa åldern genom att ändra `savedAt` i Local Storage i DevTools.

---

## Gemensamma tickets (team)

### E1 Publicera på Netlify
**Beroenden:** inga för att sätta upp. A2 och B3 för att allt ska fungera.
- Koppla repot och lägg in `GITHUB_TOKEN` och `OPENROUTER_API_KEY` under Environment variables.
- Gör det tidigt, gärna dag 1. Då upptäcks problem i tid.
- **Klart när:** den publicerade sidan visar ett riktigt år med `?live`.

### E2 Inga nycklar i webbläsaren
- Kör `npm run build` och sök efter nycklarna i `dist/`: `grep -r "ghp_\|github_pat_\|sk-or-" dist/`
- **Klart när:** grep inte hittar något. Gör om kontrollen före taggen.

### E3 README
- Hur appen körs, plus ett arkitekturbeslut per person: vad ni valde, alternativet, varför och vem som försvarar det.
- Förslag på beslut: att hela året sparas och används som cache (D), `sections` i årsvyn (T0-1), hur svaret kontrolleras (A), att statistiken visas även om modellen faller (B), hur nivåerna i kartan räknas (A eller C).

### E4 Felsökningslogg
- Börja nu: skriv ner varje bugg som hittas med en brytpunkt i DevTools, och varje typfel ni har läst. Det behövs till presentationen.

### E5 Tagga repot
**Beroenden:** allt. Senast **lördag 2 januari kl. 23.59**.
```
git switch main && git pull
git tag v1.0
git push origin v1.0
```

### E6 Presentationen (4 januari)
- Visa appen, förklara arkitekturen, varje person försvarar sitt beslut och ni visar felsökningen.

---

## Fördelning med 4 personer

| Person | Tickets | Skriver i |
|---|---|---|
| 1, del A | A1–A6 | data (parse, live), domän (kalender), ui (karta, fel) |
| 2, del B | B1–B5, E1 | domän (fakta), data (falsk och riktig skribent), ui (text) |
| 3, del C | C1–C6 | domän (statistik), ui (statistiksektion) |
| 4, del D | D2–D5, E2 | domän (cache), data (localStorage), ui (knapp, sida) |
| Alla | E3–E6 | |

Alla skriver kod i `domain/`, `data/` och `ui/`. Alla utom C skriver en adapter. **C bör därför också ta en adapter**, till exempel en andra falsk GitHub-adapter med ett tomt år (används i C6) eller ett helt år (används till kartan). Då uppfylls README:ns krav om minst en adapter per person.

## Fördelning med 2 personer

| Person | Tickets | Tema |
|---|---|---|
| 1, "gränserna" | A1–A6, D2–D5, E1, E2 | Allt som kommer in och går ut: GitHub, localStorage, felsidor, kartan, Netlify |
| 2, "innehållet" | C1–C6, B1–B5 | Statistiken och texten om den |
| Båda | E3–E6 | |

Varför den här delningen fungerar:
- Det enda mjuka beroendet, att B2 (fakta) väntar på C1–C4, ligger hos samma person. Då blir det ingen väntan mellan er.
- Person 1:s arbete beror inte på något som person 2 gör.
- Båda skriver i domän, data och ui, och båda skriver adaptrar.

Ordning för person 1: A1, A2, A3, E1 (publicera tidigt), A5, A6, D2, D3, D4, D5, A4.
Ordning för person 2: C1–C4, C5, B1, B2, B4, B3, B5, C6.

---

## Förslag på tidsplan

| Datum | Mål |
|---|---|
| 17 dec | Fas 0 klar. Alla har ett första issue |
| 18–23 dec | Huvuddelen av A, B, C och D. E1 uppsatt |
| 28–30 dec | Ihopslagning, kantfall (A4, C6), README, felsökningslogg |
| 31 dec–2 jan | Bara buggfixar. E2, sedan E5 (tagg) |
| 4 jan | Presentation |

---

Jag har inte rört koden och inte committat något. Jag har inte kört appen eller anropat `/api/github`. Det är alltså inte kontrollerat hur GitHubs svar ser ut för dagar efter idag (17 dec). Titta på svaret innan ni bygger A5.


Skrivet för: hela gruppen, inklusive de som inte var med när planen gjordes. Texten är tänkt att klistras in i er .md-fil.

---

# Fas 0, steg för steg

Fas 0 är tre tickets som görs innan ni delar upp er. Gör dem i den här ordningen:

1. **T0-3 Uppsättning av repot.** Alla behöver komma åt repot och ha nycklarna innan något annat går.
2. **T0-1 Skelett för årsvyn** och **T0-2 Porten för sparade år.** De rör olika filer och kan göras samtidigt, av två par.

Varför ha en fas 0 alls: de här tre sakerna påverkar alla. Görs de av en person i taget i varsin gren blir det krockar och väntan. Gjorda tillsammans tar de en eftermiddag, och sedan kan alla jobba var för sig.

---

## T0-3 Uppsättning av repot

**Vem:** den som äger repot gör inställningarna. Alla gör stegen för `.env` och git på sin egen dator.
**Tid:** ca 30 minuter.

### Vad och hur

**1. Lägg till alla i repot.**
Settings → Collaborators → Add people. Alla tackar ja till inbjudan i mejlet.

**2. Skydda `main`.**
Settings → Branches → Add branch protection rule (eller Rules → Rulesets).
- Branch name pattern: `main`
- Kryssa i **Require a pull request before merging**
- Kryssa i **Require approvals** och sätt värdet till `1`

Obs: om repot är privat och ägs av ett gratiskonto går den här inställningen inte att välja. Gör då repot publikt, eller kom överens om regeln utan skydd.

**3. Skapa tavlan i GitHub Projects.**
- Fliken Projects → New project → Board.
- Kolumner: `Backlog`, `Redo`, `Pågår`, `Granskas`, `Klar`.
- Koppla projektet till repot.
- Skapa etiketter under Issues → Labels: `del-A`, `del-B`, `del-C`, `del-D`, `team`, `blockerad`.
- Skapa ett issue per ticket. Klistra in ticketens text, sätt en etikett, välj en person och skriv `Blockeras av #nr` om ticketen väntar på en annan.

**4. Var och en: rätt namn i git.**
```
git config user.name
git config user.email
```
E-postadressen ska vara samma som på ert GitHub-konto. Rätta annars med `git config user.email "din@adress"`.

**5. Var och en: egna nycklar.**
```
cp .env.example .env
```
- **GitHub-token:** Settings → Developer settings → Personal access tokens → Fine-grained → Generate new token. Behåll standardvalen (läsrätt till publika repon). Låt den gå ut efter 30 dagar, så räcker den till redovisningen 4 januari. Klistra in den efter `GITHUB_TOKEN=`.
- **OpenRouter:** skapa ett gratiskonto och en API-nyckel. Lägg inte in några krediter. Klistra in nyckeln efter `OPENROUTER_API_KEY=`.
- Starta om `npm run dev`. `.env` läses bara när servern startar.

**6. Var och en: kontrollera.**
- `git status` ska **inte** visa `.env`. Syns den är `.gitignore` fel. Committa då ingenting och säg till gruppen.
- Öppna `http://localhost:5173/api/github?login=ditt-namn`. Du ska få JSON med `login`, `contributionDays` och `repositories`.

| Du får | Det betyder |
|---|---|
| `500` "GITHUB_TOKEN saknas" | `.env` saknas, har fel namn eller så startades inte servern om |
| `502` "GitHub svarade 401" | Token är fel eller har gått ut |
| `404` | Namnet finns inte på GitHub |

### Varför

- **Skyddad `main`:** uppgiften kräver att någon annan granskar varje PR. Skyddet gör regeln till en spärr i stället för ett löfte. Det hindrar också det som hände förut, när en commit gick direkt till `main` och det inte gick att göra någon PR.
- **Rätt namn i git:** för G på mål 7 ska "historiken visa att du själv har skrivit kod". Med fel e-post kopplas dina commits inte till ditt konto.
- **Egna nycklar:** en nyckel är ett lösenord. En delad nyckel har läckt. Varje OpenRouter-konto har också egna 50 gratisanrop per dag, så med egna nycklar räcker anropen längre.
- **Kontroll av `/api/github`:** då vet alla att funktionen fungerar innan någon skriver kod mot den. Går något fel senare är felet i er kod, inte i nyckeln.

**Klart när:** alla har öppnat `/api/github?login=eget-namn` och fått JSON, `git status` inte visar `.env` hos någon och tavlan har alla tickets.

---

## T0-1 Skelett för årsvyn

**Vem:** en person skriver och delar skärmen, de andra tittar och säger till.
**Gren:** `t0-1-skelett`
**Tid:** ca 1 timme.

### Problemet vi löser

Idag ser `renderYear` ut så här:

```ts
renderYear(root, login, total, activeDays)
```

Varje ny siffra eller del lägger till en parameter. Lägger fyra personer till var sin parameter samtidigt ändrar alla **samma rad** i `render.ts` och **samma rad** i `main.ts`. Då krockar varje PR med alla andra.

### Lösningen

`renderYear` tar emot en lista med färdiga element, `sections`. Varje del bygger sin egen sektion i en egen fil, och `main.ts` lägger den i listan. `renderYear` behöver aldrig ändras igen.

```
main.ts:  sections = [ statistik, karta, text, spara-knapp ]
                              │
renderYear:  rubrik + ...sections + länken "Ett år till"
```

### Hur, fil för fil

**1. Ny fil `src/ui/components.ts`.** Flytta hit `text` och `link` från `render.ts` och lägg till `export`:

```ts
// Små komponenter som alla vyer använder.
// Text sätts med textContent, aldrig med innerHTML.

export function text(tag: string, content: string): HTMLElement {
  const element = document.createElement(tag);
  element.textContent = content;
  return element;
}

export function link(content: string, href: string): HTMLAnchorElement {
  const element = document.createElement("a");
  element.textContent = content;
  element.href = href;
  return element;
}
```

Varför: alla delar ska bygga sina sektioner i egna filer och behöver `text` och `link`. Utan export kopierar alla in egna versioner.

**2. `src/ui/render.ts`.** Ta bort `text` och `link` och importera dem i stället. Byt ut `renderYear`:

```ts
import { link, text } from "./components";

// Årsvyn ritar rubriken och sektionerna den får, i ordning.
// Vyn vet inte vad sektionerna innehåller. Varje del bygger sin egen.
export function renderYear(root: HTMLElement, login: string, sections: HTMLElement[]): void {
  root.replaceChildren(text("h1", `${login}, året i kod`), ...sections, link("Ett år till", "#/"));
}
```

`...sections` sprider ut listan, så att varje element blir ett eget argument till `replaceChildren`.

**3. Ny fil `src/ui/stats-view.ts`.** Här hamnar siffrorna som visas idag. Del C bygger vidare på filen senare.

```ts
import { text } from "./components";

// Statistiken på årssidan. Del C bygger ut den.
export function statsSection(total: number, activeDays: number): HTMLElement {
  const number = text("p", `${total} bidrag`);
  number.className = "number";

  const section = document.createElement("section");
  section.append(number, text("p", `${activeDays} aktiva dagar`));
  return section;
}
```

**4. `src/main.ts`.** Importera `statsSection` och skriv om `try`-blocket i `showYear`:

```ts
import { statsSection } from "./ui/stats-view";
```

```ts
  try {
    const year = await github.getYear(login);

    // Varje del lägger sin sektion här, på sin egen rad.
    const sections: HTMLElement[] = [
      // C: statistiken
      statsSection(total(year.days), activeDays(year.days)),

      // A: kartan

      // B: texten från skribenten

      // D: spara-knappen
    ];

    renderYear(app, year.login, sections);
  } catch (error) {
```

Tomraderna mellan kommentarerna är med flit. Git ger en krock när två grenar ändrar rader som ligger direkt intill varandra. Med en tomrad emellan kan git oftare slå ihop två personers tillägg av sig själv.

**5. Kontrollera.**
```
npm run check
npm run dev
```
Sidan ska visa "34 bidrag" och "10 aktiva dagar", precis som innan.

**6. Committa, pusha och öppna en PR.**
```
git switch -c t0-1-skelett
git add src/
git commit -m "Låt årsvyn ta emot sektioner"
git push -u origin t0-1-skelett
```
Öppna PR:en på GitHub. Någon annan godkänner den, och ni slår ihop. Därefter hämtar alla:
```
git switch main
git pull
```

### Om det ändå blir en krock i `main.ts`

Den ser ut så här:
```
<<<<<<< HEAD
      heatmap(weeks(year.days)),
=======
      summaryElement,
>>>>>>> b1-falsk-skribent
```
Båda raderna ska vara kvar. Ta bort markörerna (`<<<<<<<`, `=======`, `>>>>>>>`) och behåll båda raderna, var och en under sin kommentar. Kör `npm run check` och committa.

### Varför just så här

- **En lista med element i stället för data:** `renderYear` behöver inte känna till typerna för statistik, karta eller text. Varje del äger sin egen UI-fil, och ingen behöver röra någon annans.
- **Elementen skapas i `main.ts`:** det följer regeln att bara `main.ts` känner till alla delar. `ui/` får siffror, aldrig adaptrar.
- **Det hjälper B4 senare:** texten från modellen kommer efter statistiken. Eftersom `main.ts` har kvar en referens till textelementet kan den fylla i texten när svaret har kommit, utan att rita om sidan.
- **Ett möjligt arkitekturbeslut till README:n:** "Årsvyn tar emot färdiga sektioner. Alternativet var en parameter per siffra. Vi valde sektioner för att fyra personer ska kunna lägga till delar utan att ändra samma rad."

**Klart när:** sidan visar samma sak som innan, `npm run check` inte visar några fel, PR:en är mergad och alla har kört `git pull`.

---

## T0-2 Porten för sparade år

**Vem:** person D skriver, alla diskuterar i 15 minuter först.
**Gren:** `t0-2-port-sparade`
**Tid:** ca 30 minuter.

### Vad en port är

En port är en **typ** som säger vad appen behöver, inte hur det görs. `GitHubSource` säger "ge mig ett år för ett namn". Den säger inget om `fetch`. Adaptern i `data/` står för hur.

För de sparade åren betyder det: porten säger "lista, hämta ett, spara, ta bort". Adaptern `saved-local.ts` gör det med `localStorage`.

### Beslutet: hela året sparas

Gruppen har valt att spara hela året, inte bara namnet. Jämförelsen som beslutet bygger på:

| | Bara namnet | Hela året (valt) |
|---|---|---|
| Kod att kontrollera från `localStorage` | Lite: en sträng och ett datum | Mycket: hela `Year`, med alla 365 dagarna |
| Datan på `/sparade` | Alltid färsk, hämtas när man klickar | Kan vara gammal |
| Kan visa siffror direkt i listan | Nej | Ja |
| Kan användas som cache | Nej | Ja |

Varför: gruppen vill träna på cache (D5). Det kostar mer kontroll i D2, och den kostnaden tar ni medvetet. Skriv beslutet och alternativet i README:n.

### Frågorna att diskutera, och vårt förslag

**1. Vad behöver appen kunna göra med listan?**
- Visa alla sparade år (sidan `/sparade`): `list()`
- Hämta ett sparat år för ett namn (cachen i D5): `get(login)`. Den returnerar `undefined` när namnet inte är sparat. Det är inget fel, utan det vanliga fallet.
- Spara året som visas (knappen): `save(year)`
- Ta bort ett år (knappen på `/sparade`): `remove(login)`

Fler metoder behövs inte. En metod som ingen anropar är kod som måste underhållas utan att göra nytta.

**2. Stora och små bokstäver.**
GitHub skiljer inte på `Maja` och `maja`. **Förslag:** `get`, `save` och `remove` jämför namn med `toLowerCase()`.

**3. Hur länge gäller cachen?**
Ett sparat år blir inaktuellt när personen gör nya commits.

| Alternativ | Fördel | Nackdel |
|---|---|---|
| A. Sparat år används alltid, och det finns en knapp "Uppdatera" | Enkelt och tydligt för användaren | Visar gamla siffror tills man trycker |
| B. Sparat år används om det är yngre än 1 timme, annars hämtas det på nytt | Automatiskt | Mer logik, och tiden är en gissning |

**Förslag: B, med 1 timme.** Det tränar mest på cache, och `savedAt` finns redan för det.

**4. Cachas bara sparade år, eller alla år man tittar på?**
**Förslag: bara sparade.** Det är vad uppgiften föreslår, och användaren bestämmer själv vad som lagras om andra personer. Uppgiften säger att ni bara ska spara år för personer som har sagt ja.

**5. Synkron eller med `Promise`?**
- `GitHubSource` och `Writer` returnerar `Promise`, eftersom de går över nätet.
- `localStorage` är synkron.
- **Förslag: synkron.** Det är enklare att använda i `main.ts`. Alternativet, `Promise` överallt, gör det lättare att byta till en server senare. Det är ett bra arkitekturbeslut att försvara i README:n, oavsett vad ni väljer.

### Hur

Lägg till sist i `src/domain/ports.ts`, och ta bort raden `// Porten för de sparade åren skriver ni själva.`:

```ts
// Ett sparat år: hela året från GitHub, och när det sparades.
// savedAt används för att avgöra om cachen är för gammal.
export type SavedYear = {
  year: Year;
  savedAt: string; // ISO-tid, till exempel "2026-12-17T14:03:00.000Z"
};

// De sparade åren. Används både av sidan /sparade och som cache.
// Inget om var de sparas. Adaptern i data/ bestämmer det.
// Namn jämförs utan hänsyn till stora och små bokstäver.
// Ett sparat år används som cache i högst 1 timme. Bara sparade år cachas.
export type SavedYears = {
  list(): SavedYear[];
  get(login: string): SavedYear | undefined;
  save(year: Year): void;
  remove(login: string): void;
};
```

`Year` är redan importerad överst i `ports.ts`, så ingen ny import behövs. `login` finns inte som eget fält i `SavedYear`, eftersom det redan står i `year.login`.

Varför `savedAt` är en sträng: `JSON.stringify` gör ett `Date` till en sträng, och `JSON.parse` gör inte om det till ett `Date` igen. Med en sträng från början ser datan likadan ut in som ut.

Kontrollera, committa och öppna en PR:
```
npm run check
git switch -c t0-2-port-sparade
git add src/domain/ports.ts
git commit -m "Lägg till porten för sparade år"
git push -u origin t0-2-port-sparade
```

### Varför porten görs först

Fyra tickets beror på formen:
- **D2** (adaptern) ska uppfylla typen.
- **D3** (knappen) anropar `save`.
- **D4** (sidan) anropar `list` och `remove`.
- **D5** (cachen) anropar `get` och `save`.

När typen finns kan D3, D4 och D5 byggas mot en hårdkodad lista innan adaptern är klar. TypeScript säger till om något inte stämmer. Det är samma idé som de falska adaptrarna: porten gör att delarna kan byggas var för sig.

### Storlek

Ett år är ungefär 15 kB som JSON (365 dagar och 25 repon). `localStorage` rymmer ungefär 5 MB, alltså flera hundra år. Det räcker.

**Klart när:** porten är mergad, `npm run check` inte visar några fel, och gruppen är överens om formen och besluten om bokstäver, cachens ålder och vad som cachas. Besluten står som kommentarer i `ports.ts`.

---

## Checklista för fas 0

- [ ] Alla är collaborators och har tackat ja
- [ ] `main` är skyddad (eller gruppen har kommit överens om regeln)
- [ ] Tavlan har alla tickets, med etiketter och personer
- [ ] Alla har rätt `user.email` i git
- [ ] Alla får JSON från `/api/github?login=eget-namn`
- [ ] `.env` syns inte i `git status` hos någon
- [ ] T0-1 är mergad och sidan visar 34 bidrag och 10 aktiva dagar
- [ ] T0-2 är mergad
- [ ] Alla har kört `git pull` på `main`

När listan är klar gör var och en `git switch -c <ticket>` för sin första ticket.

---

Jag har inte kört koden ovan. Kör `npm run check` efter T0-1 innan ni litar på den. Jag har inte heller kollat om ert repo är privat. Det avgör om skyddet för `main` går att slå på.