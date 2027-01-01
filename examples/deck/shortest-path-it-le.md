# Percorsi più veloci

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## La domanda

Quali sono i percorsi più veloci dall’atrio al porto?

## Risposta intuitiva

Due sono alla pari: dalla biblioteca e dal giardino, dieci minuti ciascuno. La strada diretta sembra più corta, ma ne
richiede quindici. Confrontate tutti i percorsi e tenete quelli che nessun altro batte. La strada del ritorno non
conta, perché girare in tondo non fa mai risparmiare tempo.

## Contesto storico

Nel 1959 Dijkstra studiò i cammini minimi nei grafi pesati. Il limite ridotto di questo esempio permette di enumerare i percorsi. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Che cosa diciamo a eyemind

Ogni percorso usa al massimo quattro strade ed evita di tornare al punto di partenza. La strada diretta richiede quindici minuti.

## Che cosa conclude eyemind

```text
[atrio, biblioteca, porto] è un percorso ottimale da atrio a porto in 10 minuti.
[atrio, giardino, porto] è un percorso ottimale da atrio a porto in 10 minuti.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma due percorsi di dieci minuti, uno per la biblioteca e uno per il giardino.

## Provalo

```sh
node bin/eyemind.js examples/shortest-path-it.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-it-le.jsonld examples/shortest-path-it.le
```
