# Trzy z pięciu

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Pytanie

Które wnioski spełniają co najmniej trzy z pięciu kryteriów?

## Intuicyjna odpowiedź

Przykład z wynikiem 3 i pełny z wynikiem 5. Niepełny ma 2, a pusty 0. Weź listę i policz odhaczone pola. Liczy się
tylko to, co jest na liście: coś dodatkowego cieszy, ale nie daje punktów.

## Tło historyczne

McCulloch i Pitts w 1943 roku opisali neuron aktywujący się po osiągnięciu progu. Tutaj reguła zlicza ważne kryteria, a próg wynosi trzy. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Co mówimy eyemind

Liczą się wyłącznie kryteria od 1 do 5. Cztery wnioski spełniają odpowiednio trzy, dwa, pięć i zero ważnych kryteriów.

## Co wnioskuje eyemind

```text
wynik dla przykład wynosi 3.
wynik dla niepełny wynosi 2.
wynik dla pełny wynosi 5.
wynik dla pusty wynosi 0.
przykład spełnia warunki.
pełny spełnia warunki.
```

## Co ustala dowód

Werdykt **checked** potwierdza cztery wyniki i dwa wnioski, które osiągają próg.

## Wypróbuj

```sh
node bin/eyemind.js examples/three-out-of-five-pl.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-pl-le.jsonld examples/three-out-of-five-pl.le
```
