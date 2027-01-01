# Własność diamentu

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Pytanie

Które grafy mają własność diamentu po dodaniu pętli?

## Intuicyjna odpowiedź

Połączone rozgałęzienie i pojedyncza krawędź, ale nie otwarte rozgałęzienie. Dwoje przyjaciół rozstaje się na
skrzyżowaniu. Czy mogą się spotkać po jeszcze jednym kroku każde? Z pętlą wolno też stać w miejscu. To pomaga, gdy
była tylko jedna droga, bo kto już tam jest, może poczekać. Nie pomaga, gdy dwie drogi się rozchodzą.

## Tło historyczne

Bezem sformalizował w Isabelle twierdzenie o zachowaniu własności diamentu przez domknięcie zwrotne. Tutaj sprawdzamy trzy konkretne grafy skończone. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Co mówimy eyemind

Dwa kroki z jednego węzła mają móc spotkać się we wspólnym węźle po jeszcze jednym kroku na każdej gałęzi. Domknięcie dodaje pętlę w każdym węźle.

## Co wnioskuje eyemind

```text
pierwotna ma werdykt diamentu zachodzi.
domknięcie zwrotne ma werdykt diamentu zachodzi.
lewy oraz prawy spotykają się w szczyt w relacji domknięcie zwrotne.
domknięcie zwrotne ma werdykt diamentu zachodzi.
pierwotna ma werdykt diamentu nie zachodzi.
pierwotna ma werdykt diamentu nie zachodzi.
domknięcie zwrotne ma werdykt diamentu nie zachodzi.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że domknięcie naprawia pojedynczą krawędź i zachowuje połączone rozgałęzienie. Otwarte rozgałęzienie pozostaje otwarte.

## Wypróbuj

```sh
node bin/eyemind.js examples/diamond-property-pl.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-pl-le.jsonld examples/diamond-property-pl.le
```
