# Socrate è mortale

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/socrate-e-mortale-le.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrate-e-mortale-le.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrate-e-mortale-le.js) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrate-e-mortale-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrate-e-mortale-le)

## La domanda

Che cosa si può concludere su Socrate?

## Contesto storico

Aristotele sistematizzò lo studio dei sillogismi. L’esempio di Socrate applica una regola generale a una persona. [Aristotele](https://plato.stanford.edu/entries/aristotle-logic/)

## Che cosa diciamo a eyemind

Ogni essere umano è mortale e Socrate è un essere umano.

## Che cosa conclude eyemind

La regola sugli esseri umani permette di concludere che Socrate è mortale.

```text
Socrate è mortale.
```

## Che cosa stabilisce la prova

La prova applica la regola di mortalità al fatto che Socrate è un essere umano. Il verificatore restituisce il verdetto **checked** per le risposte e il programma.

## Provalo

Esegui il programma e verifica la prova salvata.

```sh
node bin/eyemind.js examples/socrate-e-mortale-le.le
node bin/eyemind.js --check-proof examples/proof/socrate-e-mortale-le.js examples/socrate-e-mortale-le.le
```
