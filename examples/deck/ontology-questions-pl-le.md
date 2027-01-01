# Pytania kompetencyjne dla ontologii

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-pl.le) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-pl.ttl) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## Pytanie

Na jakie pytania może odpowiedzieć katalog badań?

## Intuicyjna odpowiedź

Na sześć, na przykład: czym replikacja różni się od badania? Ontologia mówi, jakie są rodzaje rzeczy i jak się ze sobą
łączą. Z każdego takiego zdania można zrobić pytanie. Jeśli nie da się odpowiedzieć, czegoś brakuje albo coś jest
niejasne. Dobry nauczyciel robi to samo z lekcją.

## Tło historyczne

Grüninger i Fox użyli pytań kompetencyjnych, aby określić, na co powinna odpowiadać ontologia. Deklaracje RDF dostarczają tu przykładów takich pytań. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Co mówimy eyemind

Klasy, podklasy, dziedziny, zakresy i właściwości odwrotne wypełniają pola pytań.

## Co wnioskuje eyemind

```text
ontologia proponuje pytanie [instancje klasy, ex:Study] z formą odpowiedzi indywidua.
ontologia proponuje pytanie [instancje klasy, ex:Replication] z formą odpowiedzi indywidua.
ontologia proponuje pytanie [instancje klasy, ex:Dataset] z formą odpowiedzi indywidua.
ontologia proponuje pytanie [rozróżnij, ex:Replication, ex:Study] z formą odpowiedzi definicja.
ontologia proponuje pytanie [powiązane pary, ex:Study, ex:uses, ex:Dataset] z formą odpowiedzi pary.
ontologia proponuje pytanie [odwrotne powiązania, ex:uses, ex:usedBy] z formą odpowiedzi odpowiadające pary.
```

## Co ustala dowód

Werdykt **checked** potwierdza sześć pytań wraz z oczekiwanymi formami odpowiedzi.

## Wypróbuj

```sh
node bin/eyemind.js examples/ontology-questions-pl.le examples/data/ontology-questions-pl.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-pl-le.jsonld examples/ontology-questions-pl.le examples/data/ontology-questions-pl.ttl
```
