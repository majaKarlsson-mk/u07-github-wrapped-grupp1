# Året i kod

## Om projektet

Året i kod är en webbapplikation som hämtar och presenterar statistik från ett GitHub-konto. Användaren kan välja ett GitHub-användarnamn och få en sammanställning av sin aktivitet under året.

Appen presenterar bland annat antal bidrag, längsta sammanhängande svit, bästa dag och mest använda programmeringsspråk. En text genereras också med hjälp av en AI-modell och baseras på årets statistik.

Det går att spara ett år och senare se sina sparade år.

## Funktioner

- Visa GitHub-statistik för ett valt användarnamn och år.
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
- **Netlify Functions** – hanterar anrop till externa tjänster på serversidan.
- **GitHub GraphQL API** – används för att hämta GitHub-statistik.
- **OpenRouter** – används för att kommunicera med AI-modellen.
- **localStorage** – används för att spara användarens sparade år i webbläsaren.

Projektet använder inget JavaScript-ramverk eller bibliotek i webbläsaren. Appen och dess router är skrivna i TypeScript.

## Fejkad och riktig GitHub-data

Projektet har två olika adapters för att hämta GitHub-data:

- `githubFake` – använder fejkad data.
- `githubLive` – hämtar riktig data från GitHub via vår Netlify Function.

Som standard använder appen den fejkade adaptern. Det gör att vi kan utveckla och testa appen utan att behöva göra riktiga API-anrop.

För att använda riktig GitHub-data lägger man till URL-parametern `?live` före routerns hash.

När du startar projektet visas den lokala adressen i terminalen. Vite använder normalt port 5173, men kan välja en annan port om den redan används.

Använd den adress som visas i din egen terminal. Byt ut portnumret i exemplen nedan om du får en annan port.

**Fejkad data:**

```text
http://localhost:PORT/#/u/USERNAME
```

**Riktig GitHub-data:**

```text
http://localhost:PORT/?live#/u/USERNAME
```

Byt ut PORT mot portnumret som visas i terminalen och  `USERNAME` mot det GitHub-användarnamn som ska visas.

På så sätt kan vi testa appen med både fejkad och riktig data utan att behöva ändra koden.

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

### Starta appen - OSÄKER PÅ DENNA BIT MÅSTE KOLLA ATT DETTA STÄMMER

Starta projektet lokalt med Netlify CLI:

```bash
npx netlify-cli dev
```

Det startar den lokala utvecklingsmiljön och gör det möjligt att använda både appen och dess serverless-funktioner.

Öppna adressen som visas i terminalen för att använda appen i webbläsaren.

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

## Testning och felsökning

Vi använder både automatiska kontroller och manuell testning i webbläsaren.

### Automatisk kontroll

Vi kör `npm run check` för att kontrollera TypeScript och ESLint och upptäcka typfel och andra kodproblem.

### Testning med DevTools

Vi använder webbläsarens Developer Tools (DevTools) för att undersöka och felsöka appen.

DevTools öppnas med `F12` eller `Ctrl + Shift + I`.

Vi använder bland annat:

- **Console:** för att testa funktioner direkt och upptäcka felmeddelanden.
- **Network:** för att undersöka API-anrop, adresser, statuskoder och svar från servern.
- **Elements:** för att inspektera HTML och CSS.
- **Sources:** för att undersöka koden och sätta brytpunkter (breakpoints).

### Testa funktioner i Console

Vi har använt Console för att importera och testa funktioner direkt i webbläsaren.

Ett exempel är `parseYear`:

```javascript
const { parseYear } = await import("/src/data/parse-github.ts");

parseYear({});
```

Genom att skicka in ett tomt objekt kunde vi undersöka hur funktionen hanterar data som saknar förväntad information.

Funktionen kontrollerar att GitHub-datan har rätt struktur innan den omvandlas till projektets egna typer. Om information saknas eller har fel typ kastas ett felmeddelande.

Vi har även testat heatmapens funktion `level()` genom att anropa den med olika värden för att kontrollera att bidragsantalet översätts till rätt färgnivå.

### Undersöka API-anrop i Network

Vi har använt Network för att undersöka hur appen kommunicerar med våra API-endpoints.

Ett exempel är anropet:

```text
/api/github?login=...
```

Där kunde vi undersöka anropet och kontrollera att det skickades till rätt endpoint och hanterades av vår Netlify Function.

Vi har även undersökt hur anropen går vidare till externa tjänster och hur svaren kommer tillbaka till appen.

### Testa blockerade nätverksanrop

Vi har använt funktionen **Block request URL** i Network-panelen för att testa hur appen reagerar när ett nätverksanrop blockeras.

Genom att högerklicka på ett API-anrop och välja Block request URL kunde vi blockera anropet och undersöka hur appen hanterade situationen när den inte kunde hämta data från API:et.

Det gjorde det möjligt att testa felhanteringen vid nätverksproblem.


## Publicering

Appen publiceras på Netlify.

Netlify bygger projektet med:

```bash
npm run build
```

Den färdiga appen publiceras från mappen `dist`.

API-nycklarna läggs in som Environment Variables i Netlifys projektinställningar. De ska inte lagras i GitHub eller finnas med i den byggda klientkoden.

API-anrop till `/api/github` och `/api/summary` skickas vidare till respektive Netlify Function enligt konfigurationen i `netlify.toml`.

**Publicerad app:** [Lägg till länken här]








# Arkitektur och designbeslut

Under utvecklingen av projektet har vi gjort flera arkitekturella val för att skapa en tydlig struktur, minska beroenden mellan olika delar och göra applikationen enklare att testa, underhålla och vidareutveckla.

## 1. Separation of Concerns – uppdelning av ansvar

Projektet är uppdelat i tre huvudsakliga lager:

- **Domain:** Innehåller applikationens egna typer, affärslogik och beräkningar.
- **Data:** Ansvarar för att hämta, validera och tillhandahålla data från olika datakällor.
- **UI:** Ansvarar för att skapa och presentera gränssnittet.

Lagren har tydligt avgränsade ansvarsområden och ska inte vara beroende av varandras interna implementationer i onödan.

Exempel:
- Domain ska inte importera funktioner från UI eller Data.
- UI ska inte hämta data direkt från externa API:er.
- Data ansvarar för kommunikationen med externa tjänster.

**Varför?**

Genom att separera ansvarsområden blir koden enklare att förstå, testa och ändra utan att förändringar i en del av applikationen påverkar andra delar i onödan.

## 2. main.ts som Composition Root

`main.ts` fungerar som applikationens centrala sammansättningspunkt, även kallad Composition Root.

Det är här de olika delarna kopplas ihop och rätt implementation väljs.

`main.ts` ansvarar bland annat för att:
- Välja vilka adaptrar som ska användas.
- Koppla samman data, domain och UI.
- Skicka rätt beroenden till de funktioner som behöver dem.

### Alternativ vi övervägde

Vi diskuterade två alternativ för hur `github` och `writer` skulle deklareras i `main.ts`.

**Alternativ 1 – Behålla dubbla deklarationer**

Behålla båda deklarationsblocken för `github` och `writer`.

Det skulle innebära att samma variabler deklareras på flera ställen, vilket skapar onödig duplicering och risk för förvirring kring vilken implementation som faktiskt används.

**Alternativ 2 – En gemensam deklaration**

Ta bort det första deklarationsblocket och behålla det andra, där valet mellan olika implementationer görs utifrån URL-parametrar.

**Beslut: Alternativ 2.**

Vi valde att ha en gemensam deklaration av `github` och `writer` där valet av implementation görs på ett och samma ställe.

**Varför?**

- Undviker dubbla deklarationer.
- Minskar risken för konflikter och förvirring.
- Gör det tydligare vilken implementation som används.
- Samlar valet av beroenden på ett ställe.
- Gör det enklare att växla mellan testdata och riktiga tjänster.

## 3. Adaptermönster – Fake och Live

Vi använder separata adaptrar för att kunna växla mellan testdata och riktiga externa tjänster.

För GitHub använder vi:
- `githubFake`
- `githubLive`

För textgenerering använder vi:
- `writerFake`
- `writerLive`

Valet av implementation görs i `main.ts` med hjälp av URL-parametrar.

Det innebär att vi kan använda testdata under utvecklingen och aktivera riktiga tjänster när det behövs.

**Varför?**

- Vi kan utveckla och testa utan att vara beroende av externa API:er.
- Det blir enklare att felsöka.
- Vi kan testa olika delar av applikationen oberoende av externa tjänster.
- Vi kan byta implementation utan att behöva ändra den kod som använder adaptern.

## 4. Gemensam isRecord() – Type Guard

Vi använder en gemensam funktion `isRecord()` i `guards.ts` för att kontrollera om ett okänt värde är ett objekt.

```ts
export function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}
```

Funktionen används när vi behöver kontrollera data vars struktur vi inte kan lita på, exempelvis svar från externa API:er.

### Alternativ vi övervägde

Vi hade tidigare en egen objektkontroll direkt i `github-live.ts`.

I stället för att behålla den separata kontrollen valde vi att återanvända projektets gemensamma `isRecord()` från `guards.ts`.

**Varför?**

- Undviker duplicerad kod.
- Ger ett gemensamt sätt att kontrollera objekt.
- Gör koden mer konsekvent.
- Gör det enklare att underhålla och återanvända typkontroller.

Returtypen `value is Record<string, unknown>` gör dessutom att TypeScript förstår att värdet är ett objekt med strängbaserade nycklar efter att kontrollen har passerat.

## 5. Validering av extern data

Data från externa API:er behandlas som `unknown` innan den har validerats.

Vi utgår alltså inte från att data automatiskt har rätt struktur eller datatyper bara för att API-anropet lyckades.

I GitHub-integrationen ansvarar `parseYear()` för att kontrollera och omvandla den externa datan till applikationens egna typer.

**Varför?**

- Extern data kan ha felaktigt eller oväntat innehåll.
- TypeScript kan inte garantera strukturen på data från ett API.
- Vi vill upptäcka fel innan datan används i resten av applikationen.
- Domain och UI ska kunna arbeta med applikationens egna, validerade typer.

## 6. Separation mellan kalenderlogik och presentation

Heatmapen är uppdelad mellan domain och UI.

**`src/domain/calendar.ts`**

Ansvarar för kalenderlogiken:
- Dela upp dagar i veckor.
- Hantera veckornas start på måndag.
- Beräkna färgnivåer utifrån antal bidrag.

**`src/ui/heatmap.ts`**

Ansvarar för presentationen:
- Skapa HTML-element för kalendern.
- Visa rätt färgnivå.
- Visa datum och antal bidrag i tooltips.
- Skapa färglegend.

UI-komponenten får färdigberäknade veckor och ett maxvärde som argument.

**Varför?**

Genom att skilja beräkningarna från presentationen kan kalenderlogiken testas och återanvändas utan att vara beroende av DOM eller HTML.

Det gör också UI-komponenten enklare eftersom den inte behöver ansvara för hur kalendern eller färgnivåerna beräknas.

## 7. Ett gemensamt Stats-objekt
Statistiken räknas fram med rena funktioner i `domain/stats.ts`. `main.ts` samlar sedan resultaten i ett objekt av typen `Stats`. Objektet skickas sedfan till `statsSection(stats)` och `facts(login, stats)`. 

Till en början tänkte vi först skicka resultatet av varje funktion som räknar ut siffrorna i `renderYear`. Tex `renderYear(app, login, total(year.days), ...)`. Vi valde att samla allt i ett objekt eftersom siffrorna då räknas ut en gång, och kan sedan användas till två ställen. Det gör att korten (`statsSection(stats)`) och texten frpn modellen (`facts(login, stats)`) bygger på samma värde. Det ger också varje siffra (värde) ett eget namn vilket gör det enklare att hålla koll på. En ny siffra kan också läggas till i stats utan att funktionernas parametrar behöver ändras. 

En nackdel med detta beslut är att `statsSection` och `facts` får hela objektet, och därmed kanske värden som de inte använder. 

**Förvaras av:** Maja

## 8 Årsvyn tar emot färdiga sektioner
`renderYear` tar emot en lista med färdiga HTML-element (`sections`). Varje del skapar sitt eget element och main sätter ihop listan. 

Vi hade kunna göra att renderYear tog emot all data och byggde alla delar själv. Men valet av sektioner gör att `renderYear` inte behöver känna till statistiken eller texten. Jag tror även att det underlättade sammarbetet, för flera personer kunde jobba med flera delar samtidigt. 

En nackdel med detta beslut är att `main.ts`får lite mer kod, eftersom alla delar sätts ihop där.

**Försvaras av:** Maja

## Sammanfattning

Våra arkitekturella beslut bygger framför allt på följande principer:

- **Separation of Concerns:** Varje del av applikationen har ett tydligt ansvar.
- **Composition Root:** Beroenden och implementationer kopplas ihop centralt i `main.ts`.
- **Adaptermönster:** Vi kan växla mellan fake och live utan att ändra den kod som använder adaptrarna.
- **Återanvändbarhet:** Gemensamma funktioner som `isRecord()` används i stället för duplicerad kod.
- **Type Safety:** Extern data behandlas som `unknown` och valideras innan den används.
- **Separation av logik och presentation:** Beräkningar ligger i domain och visning i UI.

Målet med dessa beslut är att skapa en modulär, testbar och underhållbar applikation där varje del har ett tydligt ansvar.