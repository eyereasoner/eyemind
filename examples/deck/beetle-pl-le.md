# Garbus

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Pytanie

Czy Garbus jest piękny, jeśli piękno wynika z każdego z dwóch możliwych kolorów?

## Intuicyjna odpowiedź

Tak, bez względu na kolor. Jeśli jest zielony, jest piękny. Jeśli jest niebieski, też jest piękny. Nie trzeba więc
wychodzić i sprawdzać. To, czy jest zielony, to inna sprawa, bo równie dobrze może być niebieski.

## Tło historyczne

Gentzen opisał reguły wyprowadzania wniosku z alternatywy, gdy da się go dowieść dla każdego przypadku. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Co mówimy eyemind

Garbus jest zielonym lub niebieskim samochodem. Każdy z tych kolorów implikuje piękno. `lub` we wniosku mówi, że zachodzi co najmniej jedno z dwojga, a `jest pewne że` pyta, co zachodzi w każdym przypadku.

## Co wnioskuje eyemind

```text
% zapytanie piękny
jest pewne że Garbus jest piękny.

% zapytanie otwarty przypadek
pozostaje otwarte czy Garbus jest zielony, jak w [Garbus jest niebieski, Garbus jest piękny, nigdy nie jest prawdą że Garbus jest zielony].
```

## Co ustala dowód

Werdykt **checked** potwierdza wniosek w obu przypadkach kolorystycznych.

## Wypróbuj

```sh
node bin/eyemind.js examples/beetle-pl.le
node bin/eyemind.js --check-proof examples/proof/beetle-pl-le.jsonld examples/beetle-pl.le
```
