# Logisch Nederlands

Logisch Nederlands (LN) gebruikt `.ln`-bestanden. De compiler past de
betekenis van Logical English toe op de Nederlandse taalvormen.
[Referentie voor Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)

Een document kan uit meerdere `.ln`-bestanden en bijbehorende RDF-gegevens
bestaan. Waarden, commentaar, inspringing en de afsluitende punt werken
zoals in LE. Voor decimale getallen gebruik je een punt.

| Kop in LN | Inhoud |
| --- | --- |
| `de sjablonen zijn:`, `de predicaten zijn:` | Zinspatronen met plaatsen zoals `*een dossier*`. |
| `de functies zijn:` | Functiesjablonen die eindigen op `is *een waarde*`. |
| `de kennisbank NAAM bevat:` | Feiten en regels. |
| `de ontologie is:` | Soorten en hun relaties, zoals `een student is een persoon.` |
| `de constanten zijn:` | Benoemde waarden, zoals `het tarief is 5.` |
| `de kennisbank NAAM bevat deze bronnen:` | Bestanden die hun sjablonen, feiten en regels leveren. |
| `de kennisbank NAAM bevat deze scenario-bestanden:` | Bestanden die ook hun scenario’s en vragen leveren. |
| `scenario NAAM is:` | Feiten, regels en verwachte antwoorden voor één scenario. |
| `vraag NAAM is:` | Eén vraag. |
| `de prefixen zijn:`, `de RDF-eigenschappen zijn:` | Prefixen en koppelingen van RDF-eigenschappen aan sjablonen. |

- `een dossier`, `elk dossier`, `elke score`, `welk dossier` en `welke score`
  introduceren een variabele. `de score` en `het dossier` verwijzen naar
  die variabele. `een dossier D` geeft haar de naam `D`. Een plaats na
  `dat` kan een zin bevatten.
- `conclusie als voorwaarden.` geeft een regel. `en` en `of` verbinden
  voorwaarden. `alle volgende:` en `minstens één van:` groeperen de
  ingesprongen voorwaarden die eronder staan.
- `het is niet zo dat` vraagt of een voorwaarde faalt. `voor alle gevallen
  waarin A geldt dat B` vraagt of voor elk geval dat aan `A` voldoet, ook
  `B` geldt.
- `een totaal is de som van elke score waarvoor ...` telt de gevonden
  scores op. De andere aggregaten zijn `het aantal`, `het gemiddelde`,
  `het minimum`, `het maximum` en `de lijst`.
- Vergelijkingen gebruiken tekens zoals `>=` of formuleringen zoals
  `A is groter dan of gelijk aan B`. `A valt na B` vergelijkt datums
  en `A zit in B` test of een lijst het element bevat.
- Een scenario kan `q verwacht antwoorden ["..."].` bevatten. De uitvoer
  vermeldt een afwijking als de werkelijke antwoorden verschillen.

De opdrachtregel schrijft standaard Nederlandse antwoordzinnen. Met
`--program` zie je de gecompileerde LS-code, met `--prove-and-check` de
gecontroleerde antwoorden in JavaScript-vorm en met `--explain` de
afleiding in het Nederlands. Gebruik in JavaScript `compileLn(inputs, io)`
om het programma te laden en `writeLe(result, loaded)` om de Nederlandse
antwoorden te schrijven. De demodossiers laten zien hoe voorwaarden per
voorziening herbruikbaar zijn. [Mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobiliteitsdossiers-ln)
