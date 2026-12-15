# Garbus z zagnieżdżonymi alternatywami

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## Pytanie

Czy Garbus jest piękny, jeśli zielona gałąź rozdziela się na kolejne?

## Tło historyczne

Gentzen opisał reguły wyprowadzania wniosku z alternatywy, gdy da się go dowieść dla każdego przypadku. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Co mówimy eyemind

Zielony rozgałęzia się na sympatyczny i ładny, z czterema liśćmi dla każdej cechy. Niebieski i osiem liści implikują piękno.

## Co wnioskuje eyemind

```text
Garbus jest piękny.
```

## Co ustala dowód

Werdykt **checked** potwierdza wniosek dla każdej gałęzi, również niebieskiej.

## Wypróbuj

```sh
node bin/eyemind.js examples/beetle12-pl.le
node bin/eyemind.js --check-proof examples/proof/beetle12-pl-le.jsonld examples/beetle12-pl.le
```
