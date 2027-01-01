# Zginanie belek

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Pytanie

Która z czterech belek przekracza granicę naprężenia zginającego?

## Intuicyjna odpowiedź

Belka przeciążona, z wynikiem 22500 kPa. Połóż linijkę nad szczeliną i naciśnij. Na płask ugina się łatwo, na sztorc
prawie wcale. Wysokość liczy się podwójnie. Podwójne obciążenie daje podwójne naprężenie i dlatego belka przeciążona
przekracza granicę. Wyższa, z wynikiem 5000, zostaje daleko poniżej.

## Tło historyczne

Teoria Eulera i Bernoulliego wiąże zginanie z obciążeniem i geometrią belki. Tutaj swobodnie podpartą belkę obciąża siła punktowa na środku. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Co mówimy eyemind

Maksymalny moment to P×L/4, a wskaźnik wytrzymałości prostokątnego przekroju to W×H²/6. Reguła oblicza naprężenie w kPa i porównuje ułamek z granicą.

## Co wnioskuje eyemind

```text
lekka półka ma naprężenie zginające 8333,333333333334 kPa.
belka podłogowa ma naprężenie zginające 11250 kPa.
belka przeciążona ma naprężenie zginające 22500 kPa.
wyższa belka ma naprężenie zginające 5000 kPa.
lekka półka otrzymuje ocenę w granicach.
belka podłogowa otrzymuje ocenę w granicach.
wyższa belka otrzymuje ocenę w granicach.
belka przeciążona otrzymuje ocenę powyżej granicy.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że tylko obciążenie 10 000 N daje naprężenie powyżej 12 000 kPa. Porównanie wykorzystuje dokładne mnożenie na krzyż.

## Wypróbuj

```sh
node bin/eyemind.js examples/beam-bending-pl.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-pl-le.jsonld examples/beam-bending-pl.le
```
