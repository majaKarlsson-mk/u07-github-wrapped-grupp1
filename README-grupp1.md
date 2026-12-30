# Året i kod

## Om projektet

Året i kod är en webbapplikation som hämtar och presenterar statistik från ett GitHub-konto. Användaren kan välja ett GitHub-användarnamn och få en sammanställning av kontots aktivitet under året.

Appen presenterar bland annat antal bidrag, längsta sammanhängande svit, bästa dag och mest använda programmeringsspråk. En text genereras också med hjälp av en AI-modell och baseras på årets statistik.

Det går att spara ett år och senare se sina sparade år.

## Funktioner

- Visa GitHub-statistik för ett valt användarnamn.
- Visa antal bidrag, längsta svit, bästa dag och mest använda språk.
- Generera en personlig text baserad på statistiken.
- Spara år och visa tidigare sparade år.
- Hantera ogiltiga användarnamn, användare som inte finns och okända adresser.
- Visa statistiken även om AI-modellen inte kan generera någon text.
- Växla mellan fejkad och riktig GitHub-data.

## Tekniker och verktyg

Projektet använder:

- **TypeScript** – programmeringsspråk med statisk typkontroll.
- **Vite** – utvecklingsserver och byggverktyg.
- **Node.js och npm** – används för att köra utvecklingsverktyg och hantera paket.
- **ESLint** – kontrollerar kodens kvalitet.
- **GitHub GraphQL API** – används för att hämta GitHub-statistik.
- **OpenRouter** – används för att kommunicera med AI-modellen.
- **localStorage** – används för att spara användarens sparade år i webbläsaren.

Projektet använder inget JavaScript-ramverk eller bibliotek i webbläsaren. Appen och dess router är skrivna i TypeScript.


## Fejkad och riktig data

Projektet har tre olika adaptrar för att hämta GitHub-data:

- `githubFake` – använder fejkad data med bidrag och repositories.
- `githubFakeEmpty` – använder fejkad data utan några bidrag.
- `githubLive` – hämtar riktig data från GitHub via vår Netlify Function.

Vi skapade `githubFakeEmpty` för att kunna testa hur appen hanterar ett GitHub-år helt utan bidrag. Det gör att vi kan kontrollera att heatmapen, statistiken och övriga delar av gränssnittet fungerar även när det saknas aktivitet. Detta väljs genom att lägga till URL-parametern ?empty i adressen.

Detta gör det möjligt att testa olika scenarier utan att behöva hitta ett riktigt GitHub-konto som saknar bidrag.

Lokalt använder appen `githubFake` som standard. Det gör att vi kan utveckla och testa appen utan att behöva göra riktiga API-anrop. Den publicerade appen använder alltid riktig GitHub-data och AI-genererad text, om man inte lägger till `?empty`. Då är GitHub-datan fejkad.

För att använda riktig GitHub-data lokalt lägger man till URL-parametern `?live` före routerns hash.

När du startar projektet visas den lokala adressen i terminalen. Vite använder normalt port 5173, men kan välja en annan port om den redan används.

Använd den adress som visas i din egen terminal. Byt ut portnumret i exemplen nedan om du får en annan port.

**Fejkad data:**

```text
http://localhost:PORT/#/u/USERNAME
```

**Fejkad data för ett år utan bidrag:**
```text
http://localhost:PORT/?empty#/u/USERNAME
```

**Riktig GitHub-data:**

```text
http://localhost:PORT/?live#/u/USERNAME
```

Byt ut PORT mot portnumret som visas i terminalen och `USERNAME` mot det GitHub-användarnamn som ska visas.

På så sätt kan vi testa appen med både fejkad och riktig data utan att behöva ändra koden.

**AI-genererad text:**

Lokalt kommer texten om året från en "fejkad skribent" som standard. Lägg till `?ai` för att få en text med AI-modellen:

```text
http://localhost:PORT/?ai#/u/USERNAME
```

**Riktig GitHub-data och AI-genererad text:**

```text
http://localhost:PORT/?live&ai#/u/USERNAME
```

## Routes

Applikationen använder hash-baserad routing och har tre huvudsakliga routes:

- `/#/` – Visar formuläret där användaren kan ange ett GitHub-användarnamn.
- `/#/u/:login` – Visar användarens årssammanfattning med statistik, aktivitetskalender och genererad text. `:login` ersätts med användarens GitHub-användarnamn.
- `/#/sparade` – Visar alla år som användaren har sparat. Här kan användaren även ta bort sparade år.

Sparade år lagras i webbläsarens `localStorage` och finns kvar även efter att sidan laddas om.


## Projektstruktur

Projektet är uppdelat i tre huvudsakliga lager: `domain`, `data` och `ui`. Dessutom finns serverless-funktionerna i `netlify/functions`.

```text
u07-github-wrapped/
├── docs/
│   ├── felsokning.md
│   ├── funktionerna.md
│   ├── kom-igang.md
│   ├── projekt-plan.md
│   ├── routern.md
│   ├── uppgift.md
│   └── vyer.md
├── netlify/
│   └── functions/
│       ├── github.ts
│       └── summary.ts
├── src/
│   ├── data/
│   │   ├── github-fake-empty.ts
│   │   ├── github-fake-year.ts
│   │   ├── github-fake.ts
│   │   ├── github-live.ts
│   │   ├── guards.ts
│   │   ├── parse-github.ts
│   │   ├── parse-saved.ts
│   │   ├── saved-local.ts
│   │   ├── writer-fake.ts
│   │   └── writer-live.ts
│   ├── domain/
│   │   ├── cached-github.ts
│   │   ├── calendar.ts
│   │   ├── facts.ts
│   │   ├── login.ts
│   │   ├── ports.ts
│   │   ├── stats.ts
│   │   └── year.ts
│   ├── ui/
│   │   ├── components.ts
│   │   ├── heatmap.ts
│   │   ├── render.ts
│   │   ├── router.ts
│   │   ├── save-button.ts
│   │   ├── saved-view.ts
│   │   ├── stats-view.ts
│   │   └── summary.ts
│   ├── main.ts
│   └── style.css
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── netlify.toml
├── package-lock.json
├── package.json
├── README-grupp1.md
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Begränsningar

Det finns några begränsningar i hur statistiken hämtas och presenteras:

- **Programmeringsspråk:** Språkstatistiken baseras på varje repositories huvudsakliga programmeringsspråk enligt GitHub, inte på en sammanräkning av alla filer i repot.
- **Antal repositories:** Commit-statistiken hämtas från högst 25 repositories.
- **Kalenderår:** Applikationen visar statistik för kalenderåret 2026.


## Köra projektet lokalt

### Förutsättningar

Du behöver ha Node.js och npm installerat på datorn.

### Installera projektet

Klona repot från GitHub och öppna projektmappen i VS Code.

Installera projektets beroenden:

```bash
npm install
```

### Miljövariabler

Kopiera filen `.env.example` och döp kopian till `.env`.

Fyll i dina egna API-nycklar:

```env
GITHUB_TOKEN=
OPENROUTER_API_KEY=
```

- `GITHUB_TOKEN` används för att hämta data från GitHub.
- `OPENROUTER_API_KEY` används för att kommunicera med AI-modellen.

API-nycklarna ska inte checkas in i Git eller exponeras i webbläsaren. Därför används inga `VITE_`-prefix på dessa variabler.

### Starta appen

```bash
npm run dev
```

Kommandot startar Vites utvecklingsserver. Vårt eget Vite-plugin hanterar API-anrop till `/api/github` och `/api/summary` och skickar dem vidare till motsvarande funktioner i `netlify/functions`.

På så sätt kan vi använda samma funktionskod både under lokal utveckling och vid publicering på Netlify.

Miljövariablerna läses från `.env` och används av funktionerna på serversidan.

Öppna sedan adressen som visas i terminalen, oftast `http://localhost:5173`.


## Kontrollera och bygga projektet

### Kontrollera koden

Kör:

```bash
npm run check
```

Kommandot kontrollerar TypeScript och ESLint.

### Kontrollera enbart ESLint

```bash
npm run lint
```

### Bygga projektet

```bash
npm run build
```

Kommandot kontrollerar TypeScript och bygger sedan appen med Vite.

Den färdiga versionen skapas i mappen `dist`.

## Publicering

Appen publiceras på Netlify.

Netlify bygger projektet med:

```bash
npm run build
```

Den färdiga appen publiceras från mappen `dist`, som skapas när bygget är klart.

API-nycklarna läggs in som Environment Variables i Netlifys projektinställningar. De ska inte lagras i GitHub eller finnas med i den byggda klientkoden.

API-anrop till `/api/github` och `/api/summary` skickas vidare till respektive Netlify Function enligt konfigurationen i `netlify.toml`.

**Publicerad app:** https://github-wrapped-grupp1.netlify.app/

# Arkitektur och designbeslut

Under utvecklingen av projektet har vi gjort flera arkitekturella val för att skapa en tydlig struktur, minska beroenden mellan olika delar och göra applikationen enklare att testa, underhålla och vidareutveckla.

Projektet är uppdelat i tre huvudsakliga lager:

- **Domain:** Innehåller applikationens egna typer, affärslogik och beräkningar.
- **Data:** Ansvarar för att hämta, validera och tillhandahålla data från olika datakällor.
- **UI:** Ansvarar för att skapa och presentera gränssnittet.

Lagren har tydligt avgränsade ansvarsområden och ska inte vara beroende av varandras interna implementationer i onödan.

Exempel:

- Domain ska inte importera funktioner från UI eller Data.
- UI ska inte hämta data direkt från externa API:er.
- Data ansvarar för kommunikationen med externa tjänster.

Genom att separera ansvarsområden blir koden enklare att förstå, testa och ändra utan att förändringar i en del av applikationen påverkar andra delar i onödan.

## Adaptermönster för GitHub-data

Vi valde att använda en gemensam port (`GitHubSource`) med olika adaptrar för att hämta GitHub-data.

Ett alternativ hade varit att skriva separata lösningar för testdata och riktig GitHub-data, utan ett gemensamt kontrakt.

Vi valde detta för att både `githubFake`, `githubFakeEmpty` och `githubLive` följer samma port och har därför samma struktur. Det gör att vi kan byta datakälla utan att behöva ändra hur resten av appen arbetar med informationen.

Vi kan använda fejkad data under utveckling och riktig data när appen körs i live-läge. Det underlättar testning och gör lösningen mer flexibel.

En nackdel är att det krävs lite mer kod och fler filer eftersom vi behöver definiera en gemensam port och skapa separata adaptrar. För ett väldigt litet projekt hade en enklare lösning kunnat räcka.

**Försvaras av:** Johanna

## Separera kalenderlogik från presentation

Vi valde att separera beräkningarna för heatmapen från koden som skapar dess HTML-presentation.

Ett alternativ hade varit att placera all logik och HTML-generering i samma fil.

Vi valde detta för att i `domain/calendar.ts` finns funktionerna `weeks()` och `level()`. De ansvarar för att organisera årets dagar i veckor och beräkna vilken nivå varje dag ska ha utifrån antalet bidrag.

I `ui/heatmap.ts` skapas själva heatmapen med HTML-element och CSS-klasser.

Uppdelningen gör att vi kan ändra utseendet utan att behöva ändra beräkningarna. Vi kan också ändra beräkningslogiken utan att behöva bygga om presentationen.

En nackdel är att vi behöver hoppa mellan flera filer för att förstå hela heatmapen. Det kan kännas mer omständligt än att ha allt samlat på ett ställe, särskilt i ett mindre projekt.

**Försvaras av:** Johanna

## Ett gemensamt Stats-objekt
Statistiken räknas fram med rena funktioner i `domain/stats.ts`. `main.ts` samlar sedan resultaten i ett objekt av typen `Stats`. Objektet skickas sedan till `statsSection(stats)` och `facts(login, stats)`. 

Till en början tänkte vi först skicka resultatet av varje funktion som räknar ut siffrorna i `renderYear`. Tex `renderYear(app, login, total(year.days), ...)`. Vi valde att samla allt i ett objekt eftersom siffrorna då räknas ut en gång, och kan sedan användas till två ställen. Vilket gör att vi ej behöver upprepa uträkningarna och skicka sex separata värden till både `statsSections` och `facts`. Det ger också varje siffra (värde) ett eget namn vilket gör det enklare att hålla koll på. En ny siffra kan också läggas till i stats utan att funktionernas parametrar behöver ändras.

En nackdel med detta beslut är att `statsSection` och `facts` får hela objektet, och därmed kanske värden som de inte använder.

**Försvaras av:** Maja

## Årsvyn tar emot färdiga sektioner
`renderYear` tar emot en lista med färdiga HTML-element (`sections`). Varje del skapar sitt eget element och main sätter ihop listan. 

Vi hade kunnat göra att renderYear tog emot all data och byggde alla delar själv. Men valet av sektioner gör att `renderYear` inte behöver känna till statistiken eller texten. Jag tror även att det underlättade samarbetet, för flera personer kunde jobba med flera delar samtidigt. 

En nackdel med detta beslut är att `main.ts`får lite mer kod, eftersom alla delar sätts ihop där.

**Försvaras av:** Maja

## Sparade år som cache

Vi valde att implementera cachen som en separat funktion, `cachedGitHub`, i `domain/cached-github.ts`. Funktionen tar emot `GitHubSource` och `SavedYears` och returnerar en ny `GitHubSource`.

### Alternativ vi övervägde

Ett alternativ hade varit att lägga cachelogiken direkt i `showYear` i `main.ts`. Vi valde istället att lägga logiken i en separat funktion för att hålla ansvarsområdena åtskilda.

Om ett sparat år är yngre än en timme används den sparade informationen istället för att göra ett nytt API-anrop. Om informationen är äldre hämtas ny data och det sparade året uppdateras vid en lyckad hämtning.

**Varför?**

- Minskar onödiga API-anrop.
- Gör applikationen enklare att testa och underhålla.
- `showYear` behöver inte känna till hur cachen fungerar.
- Cachen kan tas bort eller ändras utan att påverka resten av applikationen.

En nackdel är att användaren kan få se information som inte är helt aktuell under cachens giltighetstid.

**Försvaras av:** Haniah

## Sammanfattning

Vår arkitektur bygger framför allt på följande principer:

- **Separation of Concerns:** Varje del av applikationen har ett tydligt ansvar.
- **Composition Root:** Beroenden och implementationer kopplas ihop centralt i `main.ts`.
- **Adaptermönster:** Vi kan växla mellan fejkad och riktig data utan att ändra den kod som använder porten.
- **Återanvändbarhet:** Gemensamma funktioner som `isRecord()` används i stället för duplicerad kod.
- **Type Safety:** Extern data behandlas som `unknown` och valideras innan den används.
- **Separation av logik och presentation:** Beräkningar ligger i domain och visning i UI.

Målet är att skapa en modulär, testbar och underhållbar applikation där varje del har ett tydligt ansvar.
