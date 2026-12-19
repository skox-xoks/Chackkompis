# Chackkompis

En färgglad webbapp för barn 6–9 år som vill träna schack vid ett riktigt schackbräde. Appen guidar genom enkla mattpussel med uppsättning, ledtrådar, lösningar och gemensam poängräkning.

## Kom igång

Krav: Node.js 20 eller senare. Appen har inga externa beroenden.

```bash
npm start
```

Öppna [http://127.0.0.1:8080](http://127.0.0.1:8080) i webbläsaren.

## Använda med riktiga brädet

1. Välj ett pussel.
2. Ställ upp pjäserna enligt instruktionen. Brädbilden visar utgångsläget.
3. Försök hitta matt på ett drag tillsammans.
4. Be om en ledtråd eller visa lösningen om ni fastnar.
5. Markera resultatet i appen och samla poäng.

Appen kan läsa instruktionen högt i webbläsare som stöder talssyntes. Den kontrollerar inte draget på det fysiska brädet; barnet eller en vuxen markerar själv när pusslet är löst.

## Poäng

- **Löst utan ledtråd:** 3 poäng
- **Löst med ledtråd:** 2 poäng
- **Med visad lösning:** 1 poäng

Det bästa resultatet för varje pussel sparas lokalt i webbläsaren. Knappen **Nollställ** raderar poängen.

## Tester

```bash
npm test
```

Testerna kontrollerar poänglogik, FEN-hantering, pjäsflytt och att varje pussel har kompletta instruktioner och en giltig lösningsflytt.

## Struktur

- `index.html` och `styles.css`: gränssnitt
- `app.js`: interaktion och lokal lagring
- `puzzles.js`: pusselinnehåll
- `board.js` och `score.js`: återanvändbar logik
- `server.js`: lokal startserver utan beroenden
