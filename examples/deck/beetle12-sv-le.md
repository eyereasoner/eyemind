# Bubblan med nästlade alternativ

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Frågan

Är Bubblan vacker när den gröna grenen delas upp flera gånger?

## Intuitivt svar

Ja. Tänk dig en stig som delar sig gång på gång. Blått leder genast till ”vacker”. Den gröna sidan delar sig tre
gånger och slutar på åtta ställen, och alla heter ”vacker”. Hur man än svänger kommer man dit. Man behöver alltså inte
känna vägen för att känna slutet.

## Historisk bakgrund

Gentzen beskrev hur man kan dra en slutsats ur en disjunktion genom att bevisa den i vart och ett av fallen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Vad vi berättar för eyemind

Grön delas upp i trevlig och söt, med fyra slutgrenar vardera. Blå och de åtta slutgrenarna medför skönhet. `eller` i en slutsats säger att minst en av de två gäller, och `det är säkert att` frågar vad som gäller i alla fall.

## Vad eyemind drar för slutsats

```text
% fråga vacker
det är säkert att Bubblan är vacker.

% fråga öppet fall
det är öppet om Bubblan är trevlig, som i [det är aldrig så att Bubblan är trevlig, Bubblan är grön, Bubblan är söt, Bubblan är söt1, Bubblan är söt11, Bubblan är söt21, Bubblan är vacker].
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att alla grenar, även blå, leder till slutsatsen.

## Prova själv

```sh
node bin/eyemind.js examples/beetle12-sv.le
node bin/eyemind.js --check-proof examples/proof/beetle12-sv-le.jsonld examples/beetle12-sv.le
```
