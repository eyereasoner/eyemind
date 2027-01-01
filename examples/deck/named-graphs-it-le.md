# Grafi con nome

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-it.trig) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## La domanda

In quale grafo è registrato ciascun punteggio di camminata di Milan?

## Risposta intuitiva

Il 4 è nel rapporto originale e il 6 nella correzione. Ogni grafo è una cartella con un nome sopra. eyemind legge il
punteggio *e* il nome della cartella in cui stava. I due numeri quindi non si scontrano: sono ciò che dicono due
documenti.

## Contesto storico

Il W3C ha pubblicato TriG come raccomandazione nel 2014. Ogni rapporto dell’esempio dà il nome al proprio grafo nel dataset RDF. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Che cosa diciamo a eyemind

Il rapporto iniziale riporta 4 e la correzione riporta 6. Il modello richiede la persona, il punteggio e il nome del grafo. Il punteggio 9 è nel grafo predefinito, privo di nome.

## Che cosa conclude eyemind

```text
ex:milan ha il punteggio di camminata 4 nel grafo ex:original.
ex:milan ha il punteggio di camminata 6 nel grafo ex:corrected.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma i due punteggi con i nomi dei rispettivi grafi.

## Provalo

```sh
node bin/eyemind.js examples/named-graphs-it.le examples/data/named-graphs-it.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-it-le.jsonld examples/named-graphs-it.le examples/data/named-graphs-it.trig
```
