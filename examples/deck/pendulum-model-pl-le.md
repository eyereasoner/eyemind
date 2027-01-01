# Model wahadła z wielkościami fizycznymi

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-pl.le) · [Wyniki](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-pl-le.jsonld) · [Raport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## Pytanie

Którą tolerancję wokół dwóch sekund spełnia wahadło o długości 100 cm przy małych wychyleniach?

## Intuicyjna odpowiedź

Tę o setną część sekundy tak, a tę o tysięczną nie. Wahadło myli się o około sześć tysięcznych. Najpierw zamień 100
centymetrów na 1 metr, bo wzór chce metrów. Potem wstaw długość i przyspieszenie ziemskie. To, czy jest „wystarczająco
dobrze”, zależy od tego, jak surowe są wymagania, a nie od wahadła.

## Tło historyczne

W Horologium Oscillatorium (1673) Christiaan Huygens opisał zegar wahadłowy do obserwacji astronomicznych. Badał tor cykloidalny, aby uzyskać jednakowe okresy przy różnych wychyleniach.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Co mówimy eyemind

Dodatnia długość L i dodatnie przyspieszenie g wyznaczają okres T. Iloraz L / g ma wymiar czasu do kwadratu.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Co wnioskuje eyemind

Okres wynosi około 2,00607 s. Mieści się w tolerancji 0,01 s, a przekracza tolerancję 0,001 s.

```text
wielkość T jest 2,0060666807106475 s.
test 1 ma wynik zaliczony.
test 2 ma wynik niezaliczony.
```

## Co ustala dowód

Werdykt **checked** potwierdza przeliczenie, obliczenie i wyniki obu testów przy założeniach modelu.

## Wypróbuj

```sh
node bin/eyemind.js examples/pendulum-model-pl.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-pl-le.jsonld examples/pendulum-model-pl.le
```
