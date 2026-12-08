# Zorgtoeslag 2025 in Logisch Nederlands

*Van registergegevens naar één controleerbaar toeslagbedrag.*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/healthcare-allowance-2025-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/healthcare-allowance-2025-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/healthcare-allowance-2025-nl-le.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/healthcare-allowance-2025-nl-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=healthcare-allowance-2025-nl-le)

## De vraag

Een fictieve alleenstaande is verzekerd en vraagt zorgtoeslag aan voor
2025. Welke gegevens bepalen het aanslaginkomen, het toetsingsinkomen
en de toeslag in dit proefgeval?

## Historische achtergrond

De Wet op de zorgtoeslag verbindt de toeslag aan de standaardpremie
en een inkomensafhankelijke normpremie. Voor 2025 stelde de
ministeriële regeling de standaardpremie vast op 2112 euro.
[Wet op de zorgtoeslag 2025](https://wetten.overheid.nl/BWBR0018451/2025-01-01) · [Regeling standaardpremie 2025](https://wetten.overheid.nl/BWBR0050536/2025-01-01#Artikel1)

## Wat we eyemind vertellen

Het verzekeringsregister toont een actieve polis en het relatieregister
bevestigt de afwezigheid van een toeslagpartner. De inkomensbestanddelen
van box 1 en 2 leveren het verzamelinkomen op. De aanslagstatus stuurt
artikel 21 AWR naar dat verzamelinkomen. Artikel 8 Awir telt het buitenlandse
inkomen erbij. Box 3 levert de grondslag voor de vermogenstoets.

De berekening gebruikt het drempelinkomen uit het testmodel en schaalt
de percentages naar gehele getallen. Het verschil tussen de standaardpremie
en de berekende normpremie is 157730,97984 eurocent. De afrondingsregel
rondt naar hele eurocenten en halve centen naar boven.

## Wat eyemind besluit

Het toetsingsinkomen is **79547 eurocent** en de afgeronde zorgtoeslag
**157731 eurocent**. De actieve polis, de vermogenstoets en het
positieve bedrag leiden tot aanspraak in het model. De uitkomst
vermeldt ook de motiveringsplicht en zes weken voor bezwaar.

```js
struct('le:answer', 'inkomen', 'alleenstaande', 'zorgdossier', 2025, 79547, 'Awir 8')
struct('le:answer', 'toeslag', 'alleenstaande', 'zorgdossier', 2025, 157731, 'Wzt 2')
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. De uitleg volgt het bedrag door de artikelen van de Wet IB 2001, de AWR,
de Awir en de Wet op de zorgtoeslag. Het bewijs controleert de
bronfeiten, de toetsen, de standaardpremie en de exacte berekening
tot en met de afronding.

## Probeer het

```sh
node bin/eyemind.js examples/healthcare-allowance-2025-nl.le
node bin/eyemind.js --explain examples/healthcare-allowance-2025-nl.le
node bin/eyemind.js --check-proof examples/proof/healthcare-allowance-2025-nl-le.js examples/healthcare-allowance-2025-nl.le
```

Verander de aanslagstatus van `ja` naar `nee`. In de uitleg komt het
inkomensgegeven dan uit het geregistreerde belastbare loon. Omdat beide
bedragen in het proefgeval gelijk zijn, blijft de uitkomst gelijk.
