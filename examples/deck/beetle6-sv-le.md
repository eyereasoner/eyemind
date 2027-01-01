# Bubblan med omöjliga alternativ

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Frågan

Vilka egenskaper har Bubblan om en bil inte kan vara vacker?

## Intuitivt svar

Den är grön och trevlig, och den är inte söt. Stryk möjligheter, som en detektiv. Här är bilar inte vackra. Blå skulle
göra den vacker, så den är inte blå, och då är den grön. En grön är trevlig eller söt. Söt skulle också göra den
vacker, så den är trevlig.

## Historisk bakgrund

Gentzen beskrev hur man kan dra en slutsats ur en disjunktion genom att bevisa den i vart och ett av fallen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Vad vi berättar för eyemind

Grön implicerar trevlig eller söt. Blå och söt implicerar vacker, en egenskap som en bil inte kan ha. `eller` i en slutsats säger att minst en av de två gäller, och `det är säkert att` frågar vad som gäller i alla fall.

## Vad eyemind drar för slutsats

```text
% fråga trevlig
det är säkert att Bubblan är trevlig.

% fråga grön
det är säkert att Bubblan är grön.

% fråga aldrig söt
det är säkert att det aldrig är så att Bubblan är söt.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att blå utesluts först och sedan söt. Grön och trevlig återstår.

## Prova själv

```sh
node bin/eyemind.js examples/beetle6-sv.le
node bin/eyemind.js --check-proof examples/proof/beetle6-sv-le.jsonld examples/beetle6-sv.le
```
