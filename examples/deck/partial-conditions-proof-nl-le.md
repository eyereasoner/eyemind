# Deelvoorwaarden met bewijs in Logisch Nederlands

*Bo toont aan dat hij recht heeft op de kortingspas en houdt zijn geboortedatum en inkomen privé.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-pl-le)

## De vraag

Voor een fictieve kortingspas moet je op 1 juli 2026 ouder zijn dan 65 en
in 2025 minder dan € 20.000 verdienen. Kun je dat aantonen met behoud van
je privacy?

## Intuïtief antwoord

Ja. Je kunt iets op twee manieren aantonen: de gegevens op tafel leggen, of een bevestiging meebrengen van iemand die
ze gezien heeft. Ada toont een geboortedatum en een inkomen. Bo toont alleen twee briefjes: “ouder dan 65” en “onder
de grens”. Beiden komen in aanmerking, en meer weten we over Bo niet. De briefjes moeten natuurlijk wel voor Bo zijn,
en voor deze voorwaarden.

## Historische achtergrond

In 1982 vroeg Andrew Yao hoe twee miljonairs kunnen uitzoeken wie van hen de
rijkste is, zonder elkaar te vertellen wat ze bezitten. Uit die puzzel
groeide onderzoek naar rekenen met getallen die geheim blijven. De vraag van
Bo heeft dezelfde vorm. Ligt een verborgen inkomen onder een grens, en een
verborgen geboortedatum voor een bepaalde dag?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Wat we eyemind vertellen

Ada geeft haar geboortedatum en inkomen aan eyemind. Bo geeft twee
bewijzen aan een controleur. eyemind krijgt voor Bo alleen de twee
bevestigingen. De demo gebruikt daarvoor fictieve testfeiten.

Elke voorwaarde heeft een naam. Dezelfde pasregel vraagt bij Ada en Bo
of beide voorwaarden zijn aangetoond. Per voorwaarde mag de onderbouwing
een berekening of een bevestiging zijn.

## Wat eyemind besluit

Ada en Bo komen allebei in aanmerking. De uitleg noemt bij Ada de
gebruikte gegevens en bij Bo de twee bevestigingen.

```js
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Ada', 'Ada')
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-Bo', 'Bo')
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. eyemind controleert de
berekeningen voor Ada en of de bevestigingen voor Bo bij zijn aanvraag
en de twee toetsen passen. De cryptografische controle hoort bij de
externe controleur.

## Probeer het

```sh
node bin/eyemind.js --explain examples/partial-conditions-proof-nl.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-nl-le.jsonld examples/partial-conditions-proof-nl.le
```

Verwijder de inkomensbevestiging voor Bo. Alleen Ada komt dan nog
in aanmerking.
