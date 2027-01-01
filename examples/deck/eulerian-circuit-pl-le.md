# Cykl Eulera

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Pytanie

Które grafy mają zamknięty obchód używający każdej krawędzi raz?

## Intuicyjna odpowiedź

Tylko pierwszy. Za każdym razem, gdy przechodzi się przez punkt, potrzebna jest jedna krawędź na wejście i jedna na
wyjście. Każdy punkt potrzebuje więc parzystej liczby krawędzi. Łańcuch ma luźne końce i tam się utyka. Oba trójkąty
są dobre z osobna, ale żadna droga nie prowadzi z jednego do drugiego.

## Tło historyczne

Euler badał przejścia przez mosty w Królewcu. Stopień wierzchołka to liczba krawędzi, które do niego przylegają. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Co mówimy eyemind

Wyznaczamy wierzchołki dostępne od początku i liczymy ich sąsiadów. Cykl Eulera wymaga spójności i parzystych stopni.

## Co wnioskuje eyemind

```text
v1 ma stopień 4.
v2 ma stopień 4.
v3 ma stopień 4.
v4 ma stopień 4.
v5 ma stopień 2.
v6 ma stopień 4.
graf otrzymuje werdykt istnieje cykl.
v1 ma stopień 1.
v2 ma stopień 2.
v3 ma stopień 1.
graf otrzymuje werdykt nieparzysty stopień.
v1 ma stopień 2.
v2 ma stopień 2.
v3 ma stopień 2.
v4 ma stopień 2.
v5 ma stopień 2.
v6 ma stopień 2.
graf otrzymuje werdykt niespójny.
```

## Co ustala dowód

Werdykt **checked** potwierdza cykl w grafie sześciu wierzchołków. Otwarty łańcuch ma nieparzyste stopnie, a dwa trójkąty są rozłączne.

## Wypróbuj

```sh
node bin/eyemind.js examples/eulerian-circuit-pl.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-pl-le.jsonld examples/eulerian-circuit-pl.le
```
