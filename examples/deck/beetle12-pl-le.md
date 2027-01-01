# Garbus z zagnieżdżonymi alternatywami

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Pytanie

Czy Garbus jest piękny, jeśli zielona gałąź rozdziela się na kolejne?

## Intuicyjna odpowiedź

Tak. Wyobraź sobie ścieżkę, która wciąż się rozwidla. Niebieski od razu prowadzi do „piękny”. Zielona strona rozwidla
się trzy razy i kończy w ośmiu miejscach, a każde nazywa się „piękny”. Gdziekolwiek się skręci, dochodzi się tam. Nie
trzeba więc znać drogi, żeby znać jej koniec.

## Tło historyczne

Gentzen opisał reguły wyprowadzania wniosku z alternatywy, gdy da się go dowieść dla każdego przypadku. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Co mówimy eyemind

Zielony rozgałęzia się na sympatyczny i ładny, z czterema liśćmi dla każdej cechy. Niebieski i osiem liści implikują piękno. `lub` we wniosku mówi, że zachodzi co najmniej jedno z dwojga, a `jest pewne że` pyta, co zachodzi w każdym przypadku.

## Co wnioskuje eyemind

```text
% zapytanie piękny
jest pewne że Garbus jest piękny.

% zapytanie otwarty przypadek
pozostaje otwarte czy Garbus jest sympatyczny, jak w [Garbus jest piękny, Garbus jest zielony, Garbus jest ładny, Garbus jest ładny1, Garbus jest ładny11, Garbus jest ładny21, nigdy nie jest prawdą że Garbus jest sympatyczny].
```

## Co ustala dowód

Werdykt **checked** potwierdza wniosek dla każdej gałęzi, również niebieskiej.

## Wypróbuj

```sh
node bin/eyemind.js examples/beetle12-pl.le
node bin/eyemind.js --check-proof examples/proof/beetle12-pl-le.jsonld examples/beetle12-pl.le
```
