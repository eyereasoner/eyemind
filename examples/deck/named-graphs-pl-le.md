# Grafy nazwane

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-pl.le) · [Dane](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-pl.trig) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Pytanie

W którym grafie zapisano każdy wynik chodu Milana?

## Intuicyjna odpowiedź

Wynik 4 jest w pierwotnym raporcie, a 6 w poprawce. Każdy graf to teczka z nazwą. eyemind czyta wynik *i* nazwę
teczki, w której leżał. Te dwie liczby nie kłócą się więc ze sobą: to jest to, co mówią dwa dokumenty.

## Tło historyczne

W3C opublikowało TriG jako rekomendację w 2014 roku. W tym zbiorze danych RDF każdy raport nadaje nazwę swojemu grafowi. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Co mówimy eyemind

Pierwotny raport podaje 4, a korekta podaje 6. Szablon wymaga osoby, wyniku i nazwy grafu. Wynik 9 zapisano w grafie domyślnym, który nie ma nazwy.

## Co wnioskuje eyemind

```text
ex:milan ma wynik chodu 4 w grafie ex:original.
ex:milan ma wynik chodu 6 w grafie ex:corrected.
```

## Co ustala dowód

Werdykt **checked** potwierdza oba wyniki wraz z nazwami ich grafów.

## Wypróbuj

```sh
node bin/eyemind.js examples/named-graphs-pl.le examples/data/named-graphs-pl.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-pl-le.jsonld examples/named-graphs-pl.le examples/data/named-graphs-pl.trig
```
