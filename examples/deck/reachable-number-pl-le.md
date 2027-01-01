# Osiągalne liczby

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Pytanie

Zero jest osiągalne i następnik każdej osiągalnej liczby też jest osiągalny. Czy liczba 3 jest osiągalna?

## Intuicyjna odpowiedź

Tak: 3 wynika z 2, 2 z 1, a 1 z 0. To jak drabina. Stoi się na najniższym szczeblu, a z każdego szczebla sięga się
następnego. Trudność leży w tym, jak pyta reguła. Pyta o *jakąkolwiek* osiągalną liczbę, a tych nie ma końca. eyemind
pamięta, co już znalazł, i zatrzymuje się, gdy tylko ma 3.

## Tło historyczne

W 1986 roku Tamaki i Sato opisali sposób zapisywania odpowiedzi w tablicach podczas wyszukiwania. Przykład stosuje tę metodę w rekurencyjnym zapytaniu o liczby naturalne. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Co mówimy eyemind

Reguła najpierw znajduje osiągalną liczbę, a następnie dodaje jeden. Z opcją `--tabling` wyszukiwanie kończy się po uzyskaniu odpowiedzi na pytanie o 3.

## Co wnioskuje eyemind

```text
3 jest osiągalna.
```

## Co ustala dowód

Werdykt **checked** potwierdza wyprowadzenie 3 z 0.

## Wypróbuj

```sh
node bin/eyemind.js --tabling examples/reachable-number-pl.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-pl-le.jsonld --tabling examples/reachable-number-pl.le
```
