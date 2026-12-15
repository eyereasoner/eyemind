# Vägar genom museet

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Frågan

Når Alex med en dagsbiljett utställningen oavsett väg?

## Historisk bakgrund

Gentzen formaliserade bevis genom uppdelning i fall. Här är tillgången säker när varje gren av vägen leder till utställningen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Vad vi berättar för eyemind

Gården och galleriet leder båda till västra salen. Gården leder också till östra salen och galleriet till atriet.

## Vad eyemind drar för slutsats

```text
entrén leder till gården eller till galleriet.
gården leder till östra salen eller till västra salen.
galleriet leder till västra salen eller till atriet.
alex når utställningen på alla vägar.
entrén leder till gården eller till galleriet.
gården leder till östra salen eller till västra salen.
galleriet leder till västra salen eller till atriet.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar tillgång när alla tre salar har öppen dörr. Med stängd dörr i atriet försvinner garantin.

## Prova själv

```sh
node bin/eyemind.js examples/museum-routes-sv.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-sv-le.jsonld examples/museum-routes-sv.le
```
