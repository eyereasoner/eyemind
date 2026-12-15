# Identyfikatory gości

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Pytanie

Jaki identyfikator otrzymuje każdy zarejestrowany gość? Kto ma identyfikator Boba?

## Tło historyczne

W skolemizacji świadek istnienia zależy od wcześniej wybranych wartości. Tutaj nazwa gościa określa jego identyfikator. [Źródło historyczne](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Co mówimy eyemind

Alice i Bob figurują w rejestrze. Reguła przydziela każdemu identyfikator zawierający znacznik badge i jego imię.

## Co wnioskuje eyemind

```text
Alice ma identyfikator [badge, Alice].
Bob ma identyfikator [badge, Bob].
Bob ma identyfikator [badge, Bob].
```

## Co ustala dowód

Werdykt **checked** potwierdza oba identyfikatory i znajduje Boba na podstawie jego identyfikatora. Alice nie ma niebieskiego identyfikatora.

## Wypróbuj

```sh
node bin/eyemind.js examples/registration-badges-pl.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-pl-le.jsonld examples/registration-badges-pl.le
```
