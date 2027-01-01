# Identyfikatory gości

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Pytanie

Jaki identyfikator otrzymuje każdy zarejestrowany gość? Kto ma identyfikator Boba?

## Intuicyjna odpowiedź

Alice otrzymuje identyfikator Alice, a Bob identyfikator Boba. Identyfikator powstaje z imienia, jak plakietka na
konferencji. Można więc z niego odczytać, czyj jest, i dwoje gości nigdy nie dostaje takiego samego. Identyfikator
Boba ma zatem Bob i nikt inny.

## Tło historyczne

Norweski logik Thoralf Skolem opublikował w 1920 roku wpływowy dowód
dotyczący logiki pierwszego rzędu. Jego nazwisko przetrwało w skolemizacji:
zamiast „istnieje identyfikator” zapisuje się nazwę zbudowaną z wartości, od
której ten identyfikator zależy. Tutaj jest to imię gościa. Każdy gość
dostaje w ten sposób własny identyfikator.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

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
