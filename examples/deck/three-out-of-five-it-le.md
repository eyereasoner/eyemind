# Tre su cinque

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## La domanda

Quali domande soddisfano almeno tre dei cinque criteri?

## Risposta intuitiva

L’esempio, con 3, e quella completa, con 5. Quella che ci arriva quasi ne ha 2, e quella vuota 0. Prendete l’elenco e
contate le caselle spuntate. Conta solo ciò che è nell’elenco: qualcosa in più fa piacere, ma non dà punti.

## Contesto storico

Nel 1943 McCulloch e Pitts descrissero un neurone che si attiva al raggiungimento di una soglia. Qui una regola conta i criteri validi e fissa la soglia a tre. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Che cosa diciamo a eyemind

Contano soltanto i criteri da 1 a 5. Le quattro domande ne soddisfano rispettivamente tre, due, cinque e zero.

## Che cosa conclude eyemind

```text
il punteggio di esempio è 3.
il punteggio di quasi è 2.
il punteggio di completa è 5.
il punteggio di vuota è 0.
esempio è ammissibile.
completa è ammissibile.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma i quattro punteggi e le due domande che raggiungono la soglia.

## Provalo

```sh
node bin/eyemind.js examples/three-out-of-five-it.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-it-le.jsonld examples/three-out-of-five-it.le
```
