# Collegamenti ferroviari

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-it.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-it.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-it-le.js) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-it-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## La domanda

Quali luoghi si possono raggiungere da Nord?

## Contesto storico

Euler rappresentò i collegamenti fra regioni nel problema dei ponti di Königsberg. Qui i collegamenti diretti formano una rete in cui studiamo le mete raggiungibili. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Che cosa diciamo a eyemind

La rete immaginaria collega Nord a Centro, Centro a Sud e Ovest a Sud. Un collegamento diretto basta e un altro collegamento può prolungare un tragitto.

## Che cosa conclude eyemind

I collegamenti diretti e una regola ricorsiva mostrano che dal Nord si raggiungono il Centro e il Sud.

```text
Nord può raggiungere Centro.
Nord può raggiungere Sud.
```

## Che cosa stabilisce la prova

La prova usa il collegamento diretto verso Centro e lo prolunga fino a Sud. Il verificatore restituisce il verdetto **checked** per le risposte e il programma.

## Provalo

Esegui il programma e verifica la prova salvata.

```sh
node bin/eyemind.js examples/rail-connections-it.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-it-le.js examples/rail-connections-it.le
```
