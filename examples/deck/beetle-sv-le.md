# Bubblan

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=beetle-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Frågan

Är Bubblan vacker om båda möjliga färgerna är vackra?

## Intuitivt svar

Ja, vilken färg den än har. Är den grön så är den vacker. Är den blå så är den också vacker. Man behöver alltså inte
gå ut och titta. Att den är grön är en annan sak, för den kan lika gärna vara blå.

## Historisk bakgrund

Gentzen beskrev hur man kan dra en slutsats ur en disjunktion genom att bevisa den i vart och ett av fallen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Vad vi berättar för eyemind

Bubblan är en grön eller blå bil. Båda färgerna medför skönhet. `eller` i en slutsats säger att minst en av de två gäller, och `det är säkert att` frågar vad som gäller i alla fall.

## Vad eyemind drar för slutsats

```text
% fråga vacker
det är säkert att Bubblan är vacker.

% fråga öppet fall
det är öppet om Bubblan är grön, som i [det är aldrig så att Bubblan är grön, Bubblan är blå, Bubblan är vacker].
```

## Vad beviset visar

Utlåtandet **checked** bekräftar slutsatsen för båda färgerna.

## Prova själv

```sh
node bin/eyemind.js examples/beetle-sv.le
node bin/eyemind.js --check-proof examples/proof/beetle-sv-le.jsonld examples/beetle-sv.le
```
