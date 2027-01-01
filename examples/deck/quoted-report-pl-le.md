# Raporty cytujące grafy

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-pl.le) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-pl.n3) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Pytanie

Który raport przypisuje Milanowi wynik chodu 4? Jaki wynik zarejestrowano?

## Intuicyjna odpowiedź

Pierwotny raport podaje 4, a zarejestrowany wynik to 6. Raport to zdanie w cudzysłowie. Można przeczytać, co mówi, i w
to nie wierzyć. Zajrzyj więc do cytatu, żeby wiedzieć, kto co twierdzi, a poza cytat, żeby wiedzieć, co
zarejestrowano.

## Tło historyczne

Podwójny cudzysłów zaczął się na marginesie. W rękopisach z XV wieku znak
stał na zewnątrz przy każdym wierszu ważnego fragmentu, który nie zawsze był
cytatem. Później znaki zaczęły mówić: to są cudze słowa. Raporty potrzebują
tu tego rozróżnienia. Raport może twierdzić, że wynik wynosi 4, choć pomiar
mówi co innego.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Co mówimy eyemind

Reguła szuka wyniku w cytowanym grafie. Zarejestrowany pomiar znajduje się poza cytatem.

## Co wnioskuje eyemind

```text
ex:original podaje wynik chodu 4 dla ex:milan.
ex:milan ma zarejestrowany wynik chodu 6.
```

## Co ustala dowód

Werdykt **checked** potwierdza wynik 4 w pierwotnym raporcie i wynik 6 w danych poza cytatem.

## Wypróbuj

```sh
node bin/eyemind.js examples/quoted-report-pl.le examples/data/quoted-report-pl.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-pl-le.jsonld examples/quoted-report-pl.le examples/data/quoted-report-pl.n3
```
