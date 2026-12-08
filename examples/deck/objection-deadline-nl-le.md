# Bezwaartermijn in Logisch Nederlands

*De algemene termijn is zes weken. Hoe komt het verblijfsbesluit in dit voorbeeld op vier?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/objection-deadline-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/objection-deadline-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/objection-deadline-nl-le.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/objection-deadline-nl-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=objection-deadline-nl-le)

## De vraag

Een fictief besluit van 1 januari 2026 gaat over een reguliere
verblijfsvergunning voor bepaalde tijd. Welke regelwerkversies gebruikt
eyemind op die datum? Uit welke artikelen volgen de bevoegdheid van de
minister, de motiveringsplicht en de termijn om bezwaar te maken?

## Historische achtergrond

Artikel 6:7 van de Algemene wet bestuursrecht (Awb) geeft de algemene
termijn van zes weken. Artikel 69, eerste lid, van de Vreemdelingenwet 2000
wijkt daar uitdrukkelijk van af met vier weken. De demo gebruikt ook
artikel 3:46 Awb voor de motivering en artikel 14, eerste lid, van de
Vreemdelingenwet 2000 voor de bevoegdheid bij deze aanvraag.
[Algemene wet bestuursrecht](https://puc.overheid.nl/mp-bundels/doc/PUC_33354_10/20240501/) · [Staatsblad 2000, 495](https://zoek.officielebekendmakingen.nl/stb-2000-495.html)

## Wat we eyemind vertellen

Elk besluit heeft in deze demo één soort en één peildatum. De soort bepaalt
welke regelwerken bij het besluit horen. Per regelwerk kiest eyemind de
versie met de laatste begindatum op of vóór de peildatum. De begindatums zijn
gegevens van het model. Een versie blijft daarin gelden tot de volgende
begindatum.

De gekozen Awb-versie levert de algemene termijn en de motiveringsplicht.
Een afwijking noemt de besluitsoort, het bijzondere artikel, de nieuwe
termijn en het algemene artikel dat zij vervangt. In deze demo is er per
besluit hoogstens één toepasselijke afwijking. De algemene termijn geldt
als er voor het besluit geen afwijking voor dat artikel is.

## Wat eyemind besluit

| Scenario | Peildatum | Gekozen Vw-regelwerkversie | Termijn | Grondslag |
| --- | --- | --- | --- | --- |
| Verblijfsbesluit | 2026-01-01 | `Vw2000-2000` | 4 weken | Vw 2000 art. 69 lid 1 |
| Algemene beschikking | 2026-01-01 | — | 6 weken | Awb art. 6:7 |
| Proefversie, vóór de wissel | 2026-01-01 | `Vw2000-2000` | 4 weken | Vw 2000 art. 69 lid 1 |
| Proefversie, op de wissel | 2026-01-02 | `Vw2000-proefversie` | 5 weken | Fictief proefartikel |

Alle besluiten vragen een motivering op grond van artikel 3:46 Awb. In het
verblijfsgeval leidt eyemind ook de bevoegdheid van de minister af.
De verzonnen proefversie toetst of de ingangsdag zelf meetelt.

Het controlerapport geeft de termijnen als Logic Script-termen.

```js
struct('le:answer', 'termijn', 'verblijf', 'verblijfsbesluit', 4, 'Vw 2000 69 lid 1')
struct('le:answer', 'termijn', 'algemeen', 'algemeen-besluit', 6, 'Awb 6:7')
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. Voor het
verblijfsbesluit gebruikt de afleiding de begindatums van beide
regelwerken, de algemene termijn van zes weken en de regel die
artikel 69 laat voorgaan. Bij de algemene beschikking laat de afleiding
zien dat er voor dat besluit geen afwijking geldt. Het bewijs controleert
de uitkomst tegen de regels en gegevens van dit afgebakende voorbeeld.

## Probeer het

```sh
node bin/eyemind.js examples/objection-deadline-nl.le
node bin/eyemind.js --explain examples/objection-deadline-nl.le
node bin/eyemind.js --check-proof examples/proof/objection-deadline-nl-le.js examples/objection-deadline-nl.le
```

Verschuif de begindatum van `Vw2000-proefversie` naar 3 januari 2026.
Op 2 januari kiest eyemind dan weer de eerdere versie en geeft het vier
weken. De verwachtingen melden beide veranderingen.
