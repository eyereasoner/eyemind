# Deelvoorwaarden met bewijs in Logisch Nederlands

*Bo toont aan dat beide voorwaarden gelden zonder geboortedatum of inkomen te delen.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/deelvoorwaarden-bewijs-ln.ln) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deelvoorwaarden-bewijs-ln.ln) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deelvoorwaarden-bewijs-ln.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deelvoorwaarden-bewijs-ln.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deelvoorwaarden-bewijs-ln)

## The question

Een fictieve kortingspas vraagt of iemand ouder is dan 65 en of het
inkomen onder € 20.000 ligt. Ada deelt de twee gegevens, Bo levert twee
bewijsreferenties aan en Cato combineert een geboortedatum met een
inkomensbewijs. Kunnen alle drie dezelfde regel gebruiken?

## Historische achtergrond

Een zero-knowledge proof kan een uitspraak over een kenmerk aantonen
zonder de waarde van dat kenmerk bekend te maken. De W3C-handleiding
gebruikt het voorbeeld van een leeftijdstoets zonder geboortedatum.
Hier gebruiken we dat idee voor afzonderlijk benoemde voorwaarden.
[W3C-handleiding over predicaatbewijzen](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## What we tell eyemind

| Deelvoorwaarde | Toets voor `Pas-2026` |
| --- | --- |
| `ouder-dan-65` | Op 1 juli 2026 minstens 66 jaar. Geboren op of vóór 1 juli 1960 volstaat. |
| `inkomen-onder-grens` | Het inkomen over 2025 is strikt kleiner dan 2.000.000 eurocent. |

Een deelvoorwaarde heeft twee routes. eyemind kan de toets uitvoeren
met gegevens die voor de aanvraag beschikbaar zijn. Het kan ook een
fictieve bevestiging van een externe controleur gebruiken. Dan moeten
de ingediende bewijsreferentie, persoon, aanvraag, regeling, voorwaarde
en exacte toetsparameters overeenkomen. De regeling bepaalt per
deelvoorwaarde welke controleur bevoegd is.

Beide routes leveren hetzelfde predicaat op. De pasregel vraagt alleen
of de twee benoemde voorwaarden voor dezelfde persoon, aanvraag en
regeling zijn aangetoond. De uitleg noemt per voorwaarde de herkomst.

## What eyemind concludes

Ada, Bo en Cato voldoen alle drie. Bij Bo verwijst de uitleg naar twee
verificatiebevestigingen. Zijn geboortedatum en inkomen staan nergens
in de invoer. Bij Cato staat een berekening naast een bevestiging.

Een onbevestigde referentie laat de inkomensvoorwaarde open. Hetzelfde
geldt bij een ruimere grens, een onbevoegde controleur of een bevestiging
voor iemand anders. Bo kan zijn bevestigingen alleen voor de aanvraag
gebruiken die ze noemen. Bij Gijs toont de geboortedatum aan dat hij
op de peildatum 65 is, en zijn inkomen ligt precies op de grens. Zijn
gegevens onderbouwen daarom geen van de twee vereiste voorwaarden.

```js
struct('le:answer', 'kortingspas', 'proefaanvragen', 'aanvraag-bewijs', 'Bo', 'Pas-2026')
struct('le:answer', 'ontbrekend', 'proefaanvragen', 'aanvraag-andere-grens', 'Evi', 'Pas-2026', 'inkomen-onder-grens')
```

## What the proof establishes

Het controlerapport eindigt met `verdict('checked')`. De eyemind-checker
controleert de afleiding uit de dossiergegevens, de regels en de
ingevoerde bevestigingen. De bevestigingen zijn testfeiten die de
uitvoer van een externe verifier voorstellen. De demo voert de
cryptografische verificatie zelf niet uit.

## Van voorbeeld naar integratie

De deelvoorwaarden en de regels voor het aanvaarden van bevestigingen
passen in het gewone regelmodel. Een echte verifier controleert het
cryptografische bewijs en de koppeling aan de aanvraag. De applicatie
voegt de bevestiging toe via een vertrouwd kanaal. Ze verwerkt de
inzending van de burger als aanvraaggegevens en bewijsreferenties.
Zowel de cryptografische bevestiging als de logische afleiding blijft
zo afzonderlijk controleerbaar.

## Try it

```sh
node bin/eyemind.js examples/deelvoorwaarden-bewijs-ln.ln
node bin/eyemind.js --explain examples/deelvoorwaarden-bewijs-ln.ln
node bin/eyemind.js --check-proof examples/proof/deelvoorwaarden-bewijs-ln.js examples/deelvoorwaarden-bewijs-ln.ln
```

Verwijder de bevestiging voor `bewijs-Bo-inkomen` uit de kennisbank.
Dezelfde bewijsreferentie blijft ingediend. De uitleg laat nu zien dat
voor Bo alleen de leeftijdsvoorwaarde is aangetoond.
