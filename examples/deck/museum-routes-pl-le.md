# Trasy przez muzeum

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Pytanie

Czy z biletem całodziennym Alex dotrze do wystawy każdą trasą?

## Intuicyjna odpowiedź

Tak, dopóki wszystkie drzwi są otwarte. Rozumuj wstecz od wystawy. Z każdej z trzech sal na końcu można wejść.
Dziedziniec i galeria prowadzą tylko do tych sal, więc też są dobre. Wtedy dobre jest i wejście, gdziekolwiek się
skręci. Zamknij jedne drzwi, a pewności już nie ma: może się uda, ale nikt tego nie obiecuje.

## Tło historyczne

Gentzen sformalizował dowód przez rozpatrywanie przypadków. Tutaj dostęp jest zapewniony, jeśli każda gałąź trasy prowadzi na wystawę. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Co mówimy eyemind

Dziedziniec i galeria prowadzą do sali zachodniej. Dziedziniec prowadzi też do sali wschodniej, a galeria do atrium.

## Co wnioskuje eyemind

```text
wejście prowadzi do dziedziniec lub do galeria.
dziedziniec prowadzi do sala wschodnia lub do sala zachodnia.
galeria prowadzi do sala zachodnia lub do atrium.
alex dociera do wystawy każdą trasą.
wejście prowadzi do dziedziniec lub do galeria.
dziedziniec prowadzi do sala wschodnia lub do sala zachodnia.
galeria prowadzi do sala zachodnia lub do atrium.
```

## Co ustala dowód

Werdykt **checked** potwierdza gwarancję, gdy wszystkie trzy sale mają otwarte drzwi. Zamknięcie drzwi atrium usuwa gwarancję.

## Wypróbuj

```sh
node bin/eyemind.js examples/museum-routes-pl.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-pl-le.jsonld examples/museum-routes-pl.le
```
