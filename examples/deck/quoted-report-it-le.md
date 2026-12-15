# Rapporti citati

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-it.n3) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## La domanda

Quale rapporto attribuisce a Milan un punteggio di camminata pari a 4? Quale punteggio è stato registrato?

## Contesto storico

Dörthe Arndt e Pierre-Antoine Champin descrivono come Notation3 usi grafi citati come valori. In questo esempio ogni rapporto cita un grafo che contiene la sua affermazione. [Arndt & Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Che cosa diciamo a eyemind

La regola cerca il punteggio nel grafo citato. La misurazione registrata è fuori dalla citazione.

## Che cosa conclude eyemind

```text
ex:original indica il punteggio di camminata 4 per ex:milan.
ex:milan ha come punteggio di camminata registrato 6.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma il 4 nel rapporto iniziale e il 6 nei dati esterni alla citazione.

## Provalo

```sh
node bin/eyemind.js examples/quoted-report-it.le examples/data/quoted-report-it.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-it-le.jsonld examples/quoted-report-it.le examples/data/quoted-report-it.n3
```
