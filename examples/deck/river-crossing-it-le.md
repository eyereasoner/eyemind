# Il lupo, la capra e il cavolo

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## La domanda

Come può il contadino portare il lupo, la capra e il cavolo sulla riva sinistra in sette traversate?

## Risposta intuitiva

Ci sono due modi. Il problema è la capra, che non può restare né con il lupo né con il cavolo. Perciò passa per prima.
Il trucco è riportarla *indietro* una volta, quando arriva il successivo. Che sia il lupo o il cavolo non cambia
nulla, ed ecco perché i piani sono due.

## Contesto storico

Il problema 18 della raccolta medievale Propositiones ad acuendos iuvenes contiene l’enigma del lupo, della capra e del cavolo. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Che cosa diciamo a eyemind

Uno stato indica la riva di ciascun viaggiatore. La barca porta al massimo un carico oltre al contadino. Senza di lui la capra resta separata dal lupo e dal cavolo.

## Che cosa conclude eyemind

```text
[capra, niente, lupo, capra, cavolo, niente, capra] porta tutti da [destra, destra, destra, destra] alla riva sinistra in al massimo 7 traversate.
[capra, niente, cavolo, capra, lupo, niente, capra] porta tutti da [destra, destra, destra, destra] alla riva sinistra in al massimo 7 traversate.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma due piani di sette traversate. In entrambi la capra viaggia per prima e per ultima.

## Provalo

```sh
node bin/eyemind.js examples/river-crossing-it.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-it-le.jsonld examples/river-crossing-it.le
```
