# Licznik kodu Graya

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Pytanie

Jakie stany odwiedza trzybitowy licznik kodu Graya? Co się dzieje, gdy sygnał zegara ma wartość zero?

## Intuicyjna odpowiedź

Przechodzi przez 001, 011, 010, 110, 111, 101, 100 i 000, a gdy zegar ma zero, zostaje tam, gdzie jest. Pomyśl o
trzech włącznikach światła, z których wolno przestawić tylko jeden naraz. Nigdy więc dwa nie są w połowie drogi i nikt
nie odczyta złej liczby. Gdy zegar ma zero, nikt nie dotyka włączników.

## Tło historyczne

Frank Gray opisał odbity kod binarny, w którym każde przejście zmienia jeden bit. Układ w przykładzie pochodzi od Williama F. Clocksina. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Co mówimy eyemind

Sygnał 1 aktualizuje trzy bity zgodnie z równaniami bramek. Sygnał 0 zachowuje stan. Reguła przetwarza sygnały w kolejności z listy.

## Co wnioskuje eyemind

```text
pełny cykl daje sekwencję [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
przerywany zegar daje sekwencję [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
pełny cykl zmienia jeden bit w każdym kroku.
```

## Co ustala dowód

Werdykt **checked** potwierdza osiem stanów w cyklu i zmianę jednego bitu na krok. Przy przerywanym zegarze każde zero powtarza bieżący stan.

## Wypróbuj

```sh
node bin/eyemind.js examples/gray-code-counter-pl.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-pl-le.jsonld examples/gray-code-counter-pl.le
```
