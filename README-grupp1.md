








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

Till en början tänkte vi först skicka resultatet av varje funktion som räknar ut siffrorna i `renderYear`. Tex `renderYear(app, login, total(year.days), ...)`. Vi valde att samla allt i ett objekt eftersom siffrorna då räknas ut en gång, och kan sedan användas till två ställen. Vilket gör att vi ej behöver upprepa uträkningarna och skicka sex separata värden till både `statsSections` och `facts`. Det ger också varje siffra (värde) ett eget namn vilket gör det enklare att hålla koll på. En ny siffra kan också läggas till i stats utan att funktionernas parametrar behöver ändras. 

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