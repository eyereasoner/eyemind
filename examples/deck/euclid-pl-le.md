# Algorytm Euklidesa

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Pytanie

Jaki jest największy wspólny dzielnik 1071 i 462? Jak skraca się ułamek 84/126?

## Intuicyjna odpowiedź

Dzielnik to 21, a 84/126 zamienia się w 2/3. Wyobraź sobie podłogę 1071 na 462, którą trzeba wyłożyć jak największymi
kwadratowymi płytkami. Odcinaj kwadraty o boku 462, aż zostanie pasek, i zrób to samo z paskiem. Ostatni kwadrat,
który pasuje dokładnie, to twoja płytka: 21. Podziel ułamek u góry i u dołu przez taką liczbę, a będzie tak prosty,
jak to możliwe.

## Tło historyczne

W księdze VII Elementów Euklides oblicza największą wspólną miarę przez kolejne odejmowanie. Reszta z dzielenia zastępuje tu serię odejmowań. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Co mówimy eyemind

Dla dodatniego B reguła zastępuje A i B przez B oraz resztę z dzielenia A przez B. Dla B równego zero wynikiem jest A.

## Co wnioskuje eyemind

```text
para 1071 i 462 ma największy wspólny dzielnik 21 oraz najmniejszą wspólną wielokrotność 23562.
para 35 i 64 ma największy wspólny dzielnik 1 oraz najmniejszą wspólną wielokrotność 2240.
para 48 i 180 ma największy wspólny dzielnik 12 oraz najmniejszą wspólną wielokrotność 720.
35 i 64 są względnie pierwsze.
84 przez 126 skraca się do 2 przez 3.
1071 przez 462 skraca się do 51 przez 22.
17 przez 51 skraca się do 1 przez 3.
10 przez 7 skraca się do 10 przez 7.
```

## Co ustala dowód

Werdykt **checked** potwierdza dzielniki, wielokrotności i skrócone ułamki. Największy wspólny dzielnik 1071 i 462 to 21, a 84/126 skraca się do 2/3.

## Wypróbuj

```sh
node bin/eyemind.js examples/euclid-pl.le
node bin/eyemind.js --check-proof examples/proof/euclid-pl-le.jsonld examples/euclid-pl.le
```
