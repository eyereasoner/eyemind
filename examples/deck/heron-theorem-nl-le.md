# De formule van Heron

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## De vraag

Welke drietallen vormen een driehoek en hoe groot is zijn oppervlakte?

## Intuïtief antwoord

De meeste, en 3, 4, 5 heeft een oppervlakte van 6. Neem drie stokjes. Zijn de twee korte samen langer dan het lange,
dan vormen ze een driehoek. Zijn ze precies even lang, dan liggen ze er plat op en is er geen oppervlakte. Zijn ze
korter, dan raken ze elkaar nooit. Is het een driehoek, dan zeggen de lengtes alleen al hoe groot hij is.

## Historische achtergrond

Heron berekende in Metrica I.8 de oppervlakte uit de drie zijden. Het voorbeeld gebruikt net als Heron een driehoek met zijden 7, 8 en 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Wat we eyemind vertellen

De lengtes staan in tienden. Het teken van een product van vier gehele factoren bepaalt of een driehoek geldig, ontaard of ongeldig is.

## Wat eyemind besluit

```text
rechthoekig heeft status geldig.
gelijkzijdig heeft status geldig.
gelijkbenig heeft status geldig.
ongelijkzijdig heeft status geldig.
gebroken lengtes heeft status geldig.
op één lijn heeft status ontaard.
te lang heeft status ongeldig.
nulzijde heeft status ongeldig.
rechthoekig heeft oppervlakte 6.0 vierkante eenheden.
gelijkzijdig heeft oppervlakte 0.4330127018922193 vierkante eenheden.
gelijkbenig heeft oppervlakte 12.0 vierkante eenheden.
ongelijkzijdig heeft oppervlakte 26.832815729997478 vierkante eenheden.
op één lijn heeft oppervlakte 0.0 vierkante eenheden.
gebroken lengtes heeft oppervlakte 5.84605155211618 vierkante eenheden.
rechthoekig voldoet aan de controle van de gekwadrateerde oppervlakte.
gelijkzijdig voldoet aan de controle van de gekwadrateerde oppervlakte.
gelijkbenig voldoet aan de controle van de gekwadrateerde oppervlakte.
ongelijkzijdig voldoet aan de controle van de gekwadrateerde oppervlakte.
op één lijn voldoet aan de controle van de gekwadrateerde oppervlakte.
gebroken lengtes voldoet aan de controle van de gekwadrateerde oppervlakte.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt zes oppervlakten, waaronder nul voor het ontaarde geval, en verifieert het product met een tweede formule.

## Probeer het

```sh
node bin/eyemind.js examples/heron-theorem-nl.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-nl-le.jsonld examples/heron-theorem-nl.le
```
