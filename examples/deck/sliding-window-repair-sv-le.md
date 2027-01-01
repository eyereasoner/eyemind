# Konfliktlösning i ett glidande fönster

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Frågan

Vilka meddelanden går in i och ut ur fönstret? När blir dörrens tillstånd entydigt?

## Intuitivt svar

Meddelandena 5 och 6 går in, 2 och 3 går ut, och från 5 är dörren stängd. Fönstret visar tre meddelanden. När ett nytt
kommer faller det äldsta ut. Säger de emot varandra vinner det med högst prioritet. Är de lika starka, som vid 4,
gissar systemet inte. Det säger att det inte vet än.

## Historisk bakgrund

Omkring 2003 kom system som Aurora, som besvarar frågor om data som hela
tiden fylls på. En sådan ström har inget slut, så systemet ser bara på en
del i taget. Ett glidande fönster är en sådan del. Det nyaste meddelandet
kommer in och det äldsta faller bort. Den här dörrövervakningen minns på så
sätt de tre senaste meddelandena.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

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
