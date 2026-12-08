# Kompetansespørsmål for en ontologi

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-no.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-no.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Spørsmålet

Hvilke spørsmål kan forskningskatalogen svare på?

## Historisk bakgrunn

Grüninger og Fox brukte kompetansespørsmål til å angi hva en ontologi skal kunne svare på. Her gir RDF-deklarasjonene eksempler på slike spørsmål. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Hva vi forteller eyemind

Klasser, underklasser, domener, verdimengder og inverse egenskaper fyller spørsmålsfeltene.

## Hva eyemind konkluderer

```text
ontologien foreslår spørsmålet [instanser av, ex:Study] med svarformen individer.
ontologien foreslår spørsmålet [instanser av, ex:Replication] med svarformen individer.
ontologien foreslår spørsmålet [instanser av, ex:Dataset] med svarformen individer.
ontologien foreslår spørsmålet [skill mellom, ex:Replication, ex:Study] med svarformen definisjon.
ontologien foreslår spørsmålet [koblede par, ex:Study, ex:uses, ex:Dataset] med svarformen par.
ontologien foreslår spørsmålet [omvendte koblinger, ex:uses, ex:usedBy] med svarformen tilsvarende par.
```

## Hva beviset viser

Resultatet **checked** bekrefter seks spørsmål med forventede svarformer.

## Prøv selv

```sh
node bin/eyemind.js examples/ontology-questions-no.le examples/data/ontology-questions-no.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-no-le.js examples/ontology-questions-no.le examples/data/ontology-questions-no.ttl
```
