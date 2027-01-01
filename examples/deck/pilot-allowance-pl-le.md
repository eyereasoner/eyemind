# Pilotażowe uzupełnienie dochodu

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Pytanie

Ile wynosi uzupełnienie poniżej progu dochodu? Co dzieje się dokładnie przy progu?

## Intuicyjna odpowiedź

Tyle, ile brakuje do progu, tutaj 12345,68 eurocenta, a dokładnie przy progu nic. To jak napełnianie szklanki do
kreski: dolewa się tyle, ile brakuje. Jeśli szklanka jest już pełna do kreski, nie ma czego dolewać i wniosek zostaje
odrzucony. eyemind liczy w setnych częściach centa, żeby nic nie zginęło przy zaokrąglaniu.

## Tło historyczne

Niderlandzka ustawa o partycypacji z 2015 roku przewiduje uzupełnianie dochodu do minimum socjalnego. Fikcyjny program pokazuje obliczenie dla stałego progu. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Co mówimy eyemind

Próg wynosi 200000 eurocentów. Dochód i dodatek podano w setnych częściach eurocenta, aby odejmowanie dawało dokładny wynik.

## Co wnioskuje eyemind

```text
wniosek próbny otrzymuje decyzję przyznano.
przypadek graniczny otrzymuje decyzję odmówiono.
wniosek próbny otrzymuje dodatek 1234568 setnych eurocenta.
przypadek graniczny otrzymuje dodatek 0 setnych eurocenta.
```

## Co ustala dowód

Werdykt **checked** potwierdza 12345,68 eurocenta dla wniosku próbnego i zerowy dodatek przy progu.

## Wypróbuj

```sh
node bin/eyemind.js examples/pilot-allowance-pl.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-pl-le.jsonld examples/pilot-allowance-pl.le
```
