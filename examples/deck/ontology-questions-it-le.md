# Domande di competenza di un’ontologia

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-it.ttl) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## La domanda

A quali domande può rispondere il catalogo di ricerca?

## Contesto storico

Grüninger e Fox usarono domande di competenza per indicare cosa si deve poter chiedere a un’ontologia. Qui le dichiarazioni RDF ne forniscono esempi. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Che cosa diciamo a eyemind

Classi, sottoclassi, domini, codomini e proprietà inverse riempiono i campi delle domande.

## Che cosa conclude eyemind

```text
l’ontologia propone la domanda [istanze di, ex:Study] con forma di risposta individui.
l’ontologia propone la domanda [istanze di, ex:Replication] con forma di risposta individui.
l’ontologia propone la domanda [istanze di, ex:Dataset] con forma di risposta individui.
l’ontologia propone la domanda [distinguere, ex:Replication, ex:Study] con forma di risposta definizione.
l’ontologia propone la domanda [coppie collegate, ex:Study, ex:uses, ex:Dataset] con forma di risposta coppie.
l’ontologia propone la domanda [collegamenti inversi, ex:uses, ex:usedBy] con forma di risposta coppie corrispondenti.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma sei domande con le rispettive forme di risposta.

## Provalo

```sh
node bin/eyemind.js examples/ontology-questions-it.le examples/data/ontology-questions-it.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-it-le.jsonld examples/ontology-questions-it.le examples/data/ontology-questions-it.ttl
```
