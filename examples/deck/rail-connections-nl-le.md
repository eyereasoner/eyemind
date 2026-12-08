# Spoorverbindingen

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-nl-le.js) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-nl-le.js) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## De vraag

Welke stations kan een reiziger vanuit Noord bereiken?

## Historische achtergrond

Euler onderzocht hoe de verbindingen tussen de stadsdelen van Koningsbergen bepalen welke wandelingen mogelijk zijn. Hier bepalen spoorverbindingen welke treinreizen mogelijk zijn. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Wat we eyemind vertellen

Er rijdt een rechtstreekse trein van Noord naar Centrum, van Centrum naar Zuid en van West naar Zuid. Een reis volgt één trein of gaat na een rechtstreekse rit verder.

## Wat eyemind besluit

```text
Noord kan Centrum bereiken.
Noord kan Zuid bereiken.
```

## Wat het bewijs vaststelt

Het bewijs leidt Centrum rechtstreeks af en Zuid via Centrum. Het controlerapport geeft het oordeel **checked**.

## Probeer het

```sh
node bin/eyemind.js examples/rail-connections-nl.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-nl-le.js examples/rail-connections-nl.le
```
