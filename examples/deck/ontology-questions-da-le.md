# Kompetencespørgsmål til en ontologi

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-da.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Spørgsmålet

Hvilke spørgsmål kan forskningskataloget svare på?

## Intuitivt svar

Der er seks, for eksempel: hvad adskiller en replikation fra et studie? En ontologi siger, hvilke slags ting der
findes, og hvordan de hænger sammen. Af hver af de sætninger kan man lave et spørgsmål. Kan man ikke svare, mangler
der noget, eller også er noget uklart. En god lærer gør det samme med en lektion.

## Historisk baggrund

Grüninger og Fox brugte kompetencespørgsmål til at angive, hvad en ontologi skal kunne besvare. Her giver RDF-erklæringer eksempler på sådanne spørgsmål. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Hvad vi fortæller eyemind

Klasser, underklasser, domæner, værdimængder og inverse egenskaber udfylder spørgsmålene.

## Hvad eyemind konkluderer

```text
ontologien foreslår spørgsmålet [instanser af, ex:Study] med svarformen individer.
ontologien foreslår spørgsmålet [instanser af, ex:Replication] med svarformen individer.
ontologien foreslår spørgsmålet [instanser af, ex:Dataset] med svarformen individer.
ontologien foreslår spørgsmålet [adskil, ex:Replication, ex:Study] med svarformen definition.
ontologien foreslår spørgsmålet [forbundne par, ex:Study, ex:uses, ex:Dataset] med svarformen par.
ontologien foreslår spørgsmålet [omvendte forbindelser, ex:uses, ex:usedBy] med svarformen tilsvarende par.
```

## Hvad beviset viser

Resultatet **checked** bekræfter seks spørgsmål og deres forventede svarformer.

## Prøv selv

```sh
node bin/eyemind.js examples/ontology-questions-da.le examples/data/ontology-questions-da.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-da-le.jsonld examples/ontology-questions-da.le examples/data/ontology-questions-da.ttl
```
