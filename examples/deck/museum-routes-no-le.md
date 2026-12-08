# Ruter gjennom museet

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Spørsmålet

Når Alex utstillingen uansett rute med dagsbilletten?

## Historisk bakgrunn

Gentzen formaliserte bevis ved å dele opp i tilfeller. Her er tilgangen sikret når hver gren av ruten fører til utstillingen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hva vi forteller eyemind

Gårdsrommet og galleriet fører begge til vestlige sal. Gårdsrommet fører også til østlige sal og galleriet til atriet.

## Hva eyemind konkluderer

```text
inngangen fører til gårdsrommet eller til galleriet.
gårdsrommet fører til østlige sal eller til vestlige sal.
galleriet fører til vestlige sal eller til atriet.
alex når utstillingen langs alle ruter.
inngangen fører til gårdsrommet eller til galleriet.
gårdsrommet fører til østlige sal eller til vestlige sal.
galleriet fører til vestlige sal eller til atriet.
```

## Hva beviset viser

Resultatet **checked** bekrefter tilgangen med åpne dører i alle tre saler. Med stengt dør i atriet faller garantien bort.

## Prøv selv

```sh
node bin/eyemind.js examples/museum-routes-no.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-no-le.js examples/museum-routes-no.le
```
