# Sokrates jest śmiertelny

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-jest-smiertelny-le.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-jest-smiertelny-le.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-jest-smiertelny-le.js) · [Raport kontroli](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-jest-smiertelny-le.js) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-jest-smiertelny-le)

## Pytanie

Sokrates jest człowiekiem, a klasa ludzi jest podklasą istot śmiertelnych. Do jakich klas należy Sokrates? Wersje w Logic Script, Notation3 i SPARQL 1.2 RL zadają to samo pytanie w tej samej strukturze: jedna ogólna reguła podąża za hierarchią klas.

## Tło historyczne

Arystoteles rozwinął systematyczną naukę o sylogizmach. Przykład z Sokratesem stosuje ogólną regułę do jednej osoby. [Arystoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Co mówimy eyemind

Szablony dają dwie formy zdań: pewna rzecz jest instancją klasy pewna klasa, a pewna klasa jest podklasą klasy pewna klasa. Reguła mówi, że pewna rzecz jest instancją klasy pewna nadklasa, jeżeli ta rzecz jest instancją klasy pewna klasa i ta klasa jest podklasą klasy ta nadklasa. Formy słowa pewien wprowadzają zmienne, a formy słowa ten odsyłają do nich.

## Co wnioskuje eyemind

Reguła podąża za hierarchią: Sokrates jest instancją klasy Człowiek, a więc także klasy Śmiertelnik.

```text
Sokrates jest instancją klasy Śmiertelnik.
Sokrates jest instancją klasy Człowiek.
```

## Co ustala dowód

Dowód stosuje regułę do dwóch faktów, tak jak w wersji w Logic Script. Kontrola potwierdza odpowiedzi względem programu z werdyktem **checked**.

## Wypróbuj

Uruchom program i sprawdź zapisany dowód.

```sh
node bin/eyemind.js examples/sokrates-jest-smiertelny-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-jest-smiertelny-le.js examples/sokrates-jest-smiertelny-le.le
```
