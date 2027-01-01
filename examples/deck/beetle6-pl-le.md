# Garbus z wykluczonymi alternatywami

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## Pytanie

Jakie cechy ma Garbus, jeśli samochód nie może być piękny?

## Intuicyjna odpowiedź

Jest zielony i sympatyczny, a nie jest ładny. Skreślaj możliwości, jak detektyw. Tutaj samochody nie są piękne.
Niebieski byłby piękny, więc nie jest niebieski, a zatem jest zielony. Zielony jest sympatyczny albo ładny. Ładny też
byłby piękny, więc jest sympatyczny.

## Tło historyczne

Gentzen opisał reguły wyprowadzania wniosku z alternatywy, gdy da się go dowieść dla każdego przypadku. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Co mówimy eyemind

Cecha zielony oznacza sympatyczny lub ładny. Niebieski i ładny implikują piękny, a samochód nie może mieć tej cechy. `lub` we wniosku mówi, że zachodzi co najmniej jedno z dwojga, a `jest pewne że` pyta, co zachodzi w każdym przypadku.

## Co wnioskuje eyemind

```text
% zapytanie sympatyczny
jest pewne że Garbus jest sympatyczny.

% zapytanie zielony
jest pewne że Garbus jest zielony.

% zapytanie nigdy ładny
jest pewne że nigdy nie jest prawdą że Garbus jest ładny.
```

## Co ustala dowód

Werdykt **checked** potwierdza odrzucenie najpierw niebieskiego, a następnie ładnego. Pozostają zielony i sympatyczny.

## Wypróbuj

```sh
node bin/eyemind.js examples/beetle6-pl.le
node bin/eyemind.js --check-proof examples/proof/beetle6-pl-le.jsonld examples/beetle6-pl.le
```
