# Een slingermodel met grootheden

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-nl-le.jsonld) · [Speeltuin](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## De vraag

Welke tolerantie rond twee seconden haalt een slinger van 100 cm bij kleine uitwijkingen?

## Intuïtief antwoord

Die van een honderdste seconde wel, en die van een duizendste niet. De slinger zit er ongeveer zes duizendsten naast.
Maak eerst van 100 centimeter 1 meter, want de formule wil meters. Vul dan de lengte en de zwaartekracht in. Of het
“goed genoeg” is, hangt af van hoe streng je bent, en niet van de slinger.

## Historische achtergrond

In Horologium Oscillatorium (1673) beschreef Christiaan Huygens zijn slingeruurwerk voor astronomische waarnemingen. Hij onderzocht een cycloïde baan om gelijke slingertijden bij verschillende uitwijkingen te verkrijgen.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Wat we eyemind vertellen

De positieve lengte L en versnelling g geven de slingertijd T. De verhouding L / g heeft de dimensie tijd in het kwadraat.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Wat eyemind besluit

De slingertijd is ongeveer 2,00607 s. De tolerantie van 0,01 s wordt gehaald en die van 0,001 s wordt overschreden.

```text
grootheid T is 2.0060666807106475 s.
toets 1 heeft status geslaagd.
toets 2 heeft status mislukt.
```

## Wat het bewijs vaststelt

Het verdict **checked** bevestigt de omrekening, de berekening en beide toetsen onder de aannames van het model.

## Probeer het

```sh
node bin/eyemind.js examples/pendulum-model-nl.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-nl-le.jsonld examples/pendulum-model-nl.le
```
