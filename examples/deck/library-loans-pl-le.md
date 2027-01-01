# Wypożyczenia biblioteczne w RDF

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-pl.le) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-pl.ttl) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Pytanie

Które wypożyczenie jest po terminie 28 listopada 2026 roku i kto otrzyma przypomnienie?

## Intuicyjna odpowiedź

Wypożyczenie 1 jest po terminie, a Ann otrzyma przypomnienie. Wypożyczenie jest po terminie, gdy data minęła, a
książka nie wróciła. Druga książka wróciła. Trzecia ma jeszcze czas. Tylko przy wypożyczeniu Ann zgadza się jedno i
drugie.

## Tło historyczne

Robert Kowalski opracował Logical English do zapisywania czytelnych reguł. Tutaj reguły korzystają z danych o wypożyczeniach w RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Co mówimy eyemind

Dane RDF podają czytelnika, termin i ewentualną datę zwrotu. Wypożyczenie jest po terminie, jeśli termin minął i nie odnotowano zwrotu.

## Co wnioskuje eyemind

```text
lib:loan1 jest po terminie dnia 2026-11-28.
Ann otrzymuje przypomnienie dnia 2026-11-28.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że tylko lib:loan1 jest po terminie, a przypomnienie otrzymuje Ann.

## Wypróbuj

```sh
node bin/eyemind.js examples/library-loans-pl.le examples/data/library-loans-pl.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-pl-le.jsonld examples/library-loans-pl.le examples/data/library-loans-pl.ttl
```
