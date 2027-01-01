# Badgeaanvragen in een Jelly-stroom

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-nl.le) · [Gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-nl.ttl) · [Gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-nl.jelly) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-nl.le) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## De vraag

Welke aanvragen geven toegang tot de gevraagde afdeling?

## Intuïtief antwoord

De eerste en de derde. Elke aanvraag wordt op zichzelf bekeken. Heeft deze persoon minstens het niveau dat deze deur
vraagt? Zo niet, dan blijft de deur dicht. Wat een deur vraagt, staat op een lijst aan de muur, en die blijft voor
elke aanvraag hangen.

## Historische achtergrond

Op 14 augustus 1973 kreeg Charles A. Walton een Amerikaans octrooi op een
systeem waarin een detector een voorwerp in de buurt herkent zonder het aan
te raken. Het octrooi noemt sloten en sleutels als toepassing. Een
badgelezer bij een deur is zo’n detector. Hij zegt alleen wie er staat. Of
de deur opengaat, beslissen de regels.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Wat we eyemind vertellen

Een aanvraag slaagt als het badgeniveau minstens het vereiste afdelingsniveau is. De afdelingseisen gelden als achtergrond bij elk bericht.

## Wat eyemind besluit

De aanvragen van Alice en Dave worden toegestaan. Die van Bob en Erin worden geweigerd.

```text
ex:request1 wordt toegestaan.
ex:request2 wordt geweigerd.
ex:request3 wordt toegestaan.
ex:request4 wordt geweigerd.
```

## Probeer het

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-nl.le examples/data/badge-requests-nl.ttl examples/data/badge-requests-nl.jelly
```
