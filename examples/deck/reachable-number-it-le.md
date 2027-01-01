# Numeri raggiungibili

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## La domanda

Zero è raggiungibile, come il successore di ogni numero raggiungibile. Il numero 3 è raggiungibile?

## Risposta intuitiva

Sì: 3 viene da 2, 2 da 1 e 1 da 0. È come una scala a pioli. Si sta sul piolo più basso, e da ogni piolo si arriva al
successivo. La difficoltà sta nel modo in cui la regola chiede. Chiede *un* numero raggiungibile qualsiasi, e quelli
non finiscono mai. eyemind ricorda ciò che ha trovato, e si ferma appena ha il 3.

## Contesto storico

Nel 1986 Tamaki e Sato descrissero un metodo per conservare le risposte in tabelle durante la ricerca. L’esempio lo usa per un’interrogazione ricorsiva sui numeri naturali. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Che cosa diciamo a eyemind

La regola cerca prima un numero raggiungibile e poi aggiunge uno. Con `--tabling` la ricerca termina appena risponde all’interrogazione su 3.

## Che cosa conclude eyemind

```text
3 è raggiungibile.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma la derivazione di 3 a partire da 0.

## Provalo

```sh
node bin/eyemind.js --tabling examples/reachable-number-it.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-it-le.jsonld --tabling examples/reachable-number-it.le
```
