# Stappen van een Markovketen

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## De vraag

Hoe verandert de kansverdeling na drie stappen? Wat gebeurt er als één rij maar 99 procent telt?

## Intuïtief antwoord

Alpha gaat van 60 naar ongeveer 47 procent, beta van 30 naar 35 en gamma van 10 naar 17. Denk aan drie watertanks met
buizen ertussen. Bij elke stap stroomt een vast deel van elke tank naar de andere. Samen blijft het 100 procent. Telt
een rij maar 99 procent, dan lekt er ergens iets. Dan klopt het plan niet, en rekent eyemind niet verder.

## Historische achtergrond

Markov onderzocht in 1913 hoe opeenvolgende letters in Jevgeni Onegin van elkaar afhangen. In dit voorbeeld bepaalt de huidige toestand de kansen voor de volgende stap. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Wat we eyemind vertellen

We beginnen met gewichten 60, 30 en 10 op 100. Elke volgende verdeling vermenigvuldigt de gewichten met de matrix. Een geldige rij bevat uitsluitend niet-negatieve waarden die samen 100 zijn.

## Wat eyemind besluit

```text
alpha heeft geldige rij [80, 15, 5].
beta heeft geldige rij [10, 70, 20].
gamma heeft geldige rij [25, 25, 50].
bij stap 0 zijn de gewichten [60, 30, 10] op 100.
bij stap 1 zijn de gewichten [5350, 3250, 1400] op 10000.
bij stap 2 zijn de gewichten [495500, 342750, 161750] op 1000000.
bij stap 3 zijn de gewichten [47111250, 35468750, 17420000] op 100000000.
alpha heeft geldige rij [80, 15, 5].
gamma heeft geldige rij [25, 25, 50].
bij stap 0 zijn de gewichten [60, 30, 10] op 100.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt de drie updates voor de geldige matrix. Met de onvolledige rij blijft alleen de beginverdeling over.

## Probeer het

```sh
node bin/eyemind.js examples/markov-chain-nl.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-nl-le.jsonld examples/markov-chain-nl.le
```
