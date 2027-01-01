# Kompetenzfragen für eine Ontologie

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-de.ttl) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Die Frage

Welche Fragen kann der Forschungskatalog beantworten?

## Intuitive Antwort

Es sind sechs, zum Beispiel: Worin unterscheidet sich eine Replikation von einer Studie? Eine Ontologie sagt, welche
Arten von Dingen es gibt und wie sie zusammenhängen. Aus jeder dieser Aussagen lässt sich eine Frage machen. Kann man
eine nicht beantworten, fehlt etwas oder ist etwas unklar. Gute Lehrkräfte machen das mit einer Unterrichtsstunde
genauso.

## Historischer Hintergrund

Grüninger und Fox beschrieben Kompetenzfragen als Vorgabe dafür, was eine Ontologie beantworten soll. Aus RDF-Deklarationen entstehen hier Beispiele für solche Fragen. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Was wir eyemind mitteilen

Klassen, Unterklassen, Definitionsbereiche, Wertebereiche und inverse Eigenschaften liefern die Parameter der Fragen.

## Was eyemind folgert

```text
die Ontologie schlägt die Frage [Instanzen von, ex:Study] mit der Antwortform Individuen vor.
die Ontologie schlägt die Frage [Instanzen von, ex:Replication] mit der Antwortform Individuen vor.
die Ontologie schlägt die Frage [Instanzen von, ex:Dataset] mit der Antwortform Individuen vor.
die Ontologie schlägt die Frage [unterscheiden, ex:Replication, ex:Study] mit der Antwortform Definition vor.
die Ontologie schlägt die Frage [verbundene Paare, ex:Study, ex:uses, ex:Dataset] mit der Antwortform Paare vor.
die Ontologie schlägt die Frage [inverse Verbindungen, ex:uses, ex:usedBy] mit der Antwortform passende Paare vor.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt sechs Fragen mit ihren erwarteten Antwortformen.

## Ausprobieren

```sh
node bin/eyemind.js examples/ontology-questions-de.le examples/data/ontology-questions-de.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-de-le.jsonld examples/ontology-questions-de.le examples/data/ontology-questions-de.ttl
```
