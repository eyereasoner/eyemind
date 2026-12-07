# Suma faktury

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/suma-faktury-le.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/suma-faktury-le.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/suma-faktury-le.js) · [Raport kontroli](https://github.com/eyereasoner/eyemind/blob/main/examples/check/suma-faktury-le.js) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=suma-faktury-le)

## Pytanie

Ile wynosi łączna kwota Faktury-A?

## Tło historyczne

Specyfikacja Peppol BIS Billing rozróżnia kwoty pozycji faktury i ich sumę. Przykład oblicza tę sumę dla małej faktury. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/suma-faktury-le.le
node bin/eyemind.js --check-proof examples/proof/suma-faktury-le.js examples/suma-faktury-le.le
```
