# Il Maggiolino con alternative annidate

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## La domanda

Il Maggiolino è bello quando il ramo verde si divide più volte?

## Contesto storico

Gentzen descrisse come ricavare una conclusione da una disgiunzione provandola in ciascun caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Che cosa diciamo a eyemind

Verde si divide in simpatico e carino, ciascuno con quattro rami terminali. Blu e gli otto rami terminali implicano la bellezza.

## Che cosa conclude eyemind

```text
il Maggiolino è bello.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che ogni ramo, compreso blu, porta alla conclusione.

## Provalo

```sh
node bin/eyemind.js examples/beetle12-it.le
node bin/eyemind.js --check-proof examples/proof/beetle12-it-le.jsonld examples/beetle12-it.le
```
