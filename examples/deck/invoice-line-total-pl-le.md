# Suma faktury

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-pl-le.jsonld) · [Raport kontroli](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Pytanie

Ile wynosi łączna kwota Faktury-A?

## Intuicyjna odpowiedź

To 5,80 euro: 2,35 i 2,35 i 1,10. Dwie pozycje mają tę samą kwotę, ale to dwie pozycje. Gdyby każdą kwotę zapisać
tylko raz, suma byłaby za niska. Przy kasie za dwa takie same chleby też płaci się dwa razy.

## Tło historyczne

Peppol rozpoczął się w maju 2008 roku jako europejski projekt jedenastu
krajów, aby firma mogła elektronicznie załatwiać sprawy także z
administracją innego kraju. Zasady fakturowania określają, jak kwoty łączą
się ze sobą. Suma pozycji to suma ich kwot netto i właśnie ją oblicza ten
przykład.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Co mówimy eyemind

Faktura ma dwie pozycje po 2,35 euro i jedną za 1,1 euro. Każda kwota pozycji wchodzi do sumy.

## Co wnioskuje eyemind

Trzy pozycje, w tym dwie o tej samej kwocie, dają łącznie dokładnie 5,8 euro.

```text
Faktura-A opiewa łącznie na 5,8 euro.
```

## Co ustala dowód

Dowód zbiera wszystkie trzy kwoty. Dwie pozycje po 2,35 euro liczą się osobno. Kontrola potwierdza odpowiedzi względem programu z werdyktem **checked**.

## Wypróbuj

Uruchom program i sprawdź zapisany dowód.

```sh
node bin/eyemind.js examples/invoice-line-total-pl.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-pl-le.jsonld examples/invoice-line-total-pl.le
```
