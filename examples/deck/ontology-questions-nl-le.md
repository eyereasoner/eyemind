# Competentievragen bij een ontologie

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-nl.le) · [Gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-nl.ttl) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## De vraag

Welke vragen kan deze onderzoekscatalogus beantwoorden?

## Intuïtief antwoord

Het zijn er zes, zoals: waarin verschilt een replicatie van een studie? Een ontologie zegt welke soorten dingen er
zijn en hoe ze samenhangen. Van elk van die uitspraken kun je een vraag maken. Kun je er een niet beantwoorden, dan
ontbreekt er iets of is iets niet duidelijk. Een goede leraar doet hetzelfde met een les.

## Historische achtergrond

Grüninger en Fox gebruikten competentievragen om te bepalen wat een ontologie moet kunnen beantwoorden. Hier leveren RDF-verklaringen voorbeelden van zulke vragen. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Wat we eyemind vertellen

Klassen, deelklassen, domeinen, bereiken en omgekeerde eigenschappen vullen de vraagvelden.

## Wat eyemind besluit

```text
de ontologie stelt vraag [instanties van, ex:Study] voor met antwoordvorm individuen.
de ontologie stelt vraag [instanties van, ex:Replication] voor met antwoordvorm individuen.
de ontologie stelt vraag [instanties van, ex:Dataset] voor met antwoordvorm individuen.
de ontologie stelt vraag [onderscheid, ex:Replication, ex:Study] voor met antwoordvorm definitie.
de ontologie stelt vraag [verbonden paren, ex:Study, ex:uses, ex:Dataset] voor met antwoordvorm paren.
de ontologie stelt vraag [omgekeerde verbanden, ex:uses, ex:usedBy] voor met antwoordvorm overeenkomende paren.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt zes vragen met hun verwachte antwoordvormen.

## Probeer het

```sh
node bin/eyemind.js examples/ontology-questions-nl.le examples/data/ontology-questions-nl.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-nl-le.jsonld examples/ontology-questions-nl.le examples/data/ontology-questions-nl.ttl
```
