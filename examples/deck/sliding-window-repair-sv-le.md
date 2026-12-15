# Konfliktlösning i ett glidande fönster

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Frågan

Vilka meddelanden går in i och ut ur fönstret? När blir dörrens tillstånd entydigt?

## Historisk bakgrund

Vid strömbehandling behåller fönster aktuella data. Här mäts fönstrets storlek i antal meddelanden. [Historisk källa](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Vad vi berättar för eyemind

Ett fönster behåller tre meddelanden. Alla tillstånd med högsta prioritet räknas vid jämförelsen. Lika prioritet lämnar konflikten olöst.

## Vad eyemind drar för slutsats

```text
fönster 5 markerar meddelande 5 som nytillkommen.
fönster 6 markerar meddelande 6 som nytillkommen.
fönster 5 markerar meddelande 2 som utgången.
fönster 6 markerar meddelande 3 som utgången.
fönster 4 har motstridiga avläsningar.
fönster 5 har motstridiga avläsningar.
fönster 5 har omdömet stängd.
fönster 6 har omdömet stängd.
fönster 4 har omdömet olöst.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar oavgjort i fönster 4, en stängd dörr från fönster 5 och att öppen-avläsningen försvinner i fönster 6.

## Prova själv

```sh
node bin/eyemind.js examples/sliding-window-repair-sv.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-sv-le.jsonld examples/sliding-window-repair-sv.le
```
