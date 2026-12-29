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

