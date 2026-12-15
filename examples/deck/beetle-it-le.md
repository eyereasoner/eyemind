# Il Maggiolino

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## La domanda

Il Maggiolino è bello se lo è in entrambi i colori possibili?

## Contesto storico

Gentzen descrisse come ricavare una conclusione da una disgiunzione provandola in ciascun caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Che cosa diciamo a eyemind

Il Maggiolino è un’automobile verde o blu. Entrambi i colori implicano la bellezza.

## Che cosa conclude eyemind

```text
il Maggiolino è bello.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma la conclusione per entrambi i colori.

## Provalo

```sh
node bin/eyemind.js examples/beetle-it.le
node bin/eyemind.js --check-proof examples/proof/beetle-it-le.jsonld examples/beetle-it.le
```
