# Wilk, koza i kapusta

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Pytanie

Jak rolnik przewiezie wilka, kozę i kapustę na lewy brzeg w siedmiu przeprawach?

## Intuicyjna odpowiedź

Są dwa sposoby. Kłopot sprawia koza, bo nie może zostać ani z wilkiem, ani z kapustą. Dlatego płynie pierwsza.
Sztuczka polega na tym, żeby raz zabrać ją *z powrotem*, gdy dopłynie następny. Wszystko jedno, czy to wilk, czy
kapusta, i dlatego plany są dwa.

## Tło historyczne

Zadanie 18 średniowiecznego zbioru Propositiones ad acuendos iuvenes przedstawia zagadkę wilka, kozy i kapusty. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Co mówimy eyemind

Stan określa brzeg każdego podróżnego. Łódź mieści rolnika i najwyżej jeden ładunek. Pod nieobecność rolnika koza musi być oddzielona od wilka i kapusty.

## Co wnioskuje eyemind

```text
[koza, nic, wilk, koza, kapusta, nic, koza] przewozi wszystkich ze stanu [prawy, prawy, prawy, prawy] na lewy brzeg w najwyżej 7 przeprawach.
[koza, nic, kapusta, koza, wilk, nic, koza] przewozi wszystkich ze stanu [prawy, prawy, prawy, prawy] na lewy brzeg w najwyżej 7 przeprawach.
```

## Co ustala dowód

Werdykt **checked** potwierdza dwa plany siedmiu przepraw. W obu koza płynie pierwsza i ostatnia.

## Wypróbuj

```sh
node bin/eyemind.js examples/river-crossing-pl.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-pl-le.jsonld examples/river-crossing-pl.le
```
