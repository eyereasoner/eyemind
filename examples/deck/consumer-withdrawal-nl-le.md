# Herroeping van een onlineaankoop

[Bron](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-nl.le) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-nl-le.jsonld) · [Controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-nl-le.jsonld) · [Speelomgeving](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## De vraag

Volgens de EU-richtlijn consumentenrechten kan wie op afstand koopt binnen 14 dagen zonder opgave van redenen herroepen. Een webwinkel ontvangt zeven herroepingen. Wanneer eindigt elke termijn, welke herroepingen tellen, welke bestellingen hebben geen herroepingsrecht, en wat moet de winkel wanneer terugbetalen?

## Intuïtief antwoord

Drie herroepingen tellen, de jas is twee dagen te laat, en bij drie bestellingen is er geen herroepingsrecht. Denk aan
een kookwekker van 14 dagen. Bij spullen begint hij te lopen als ze aankomen. Bij de koffiemachine liep hij langer,
omdat de winkel pas in april over het recht vertelde. Een gegraveerde ring, een geopende gezichtscrème en een
reparatie die klaar is, kun je niet nog eens verkopen. Daar begint de wekker dus nooit.

## Historische achtergrond

De richtlijn van 2011 bracht de regels voor verkoop op afstand en colportage samen en verving de afzonderlijke richtlijnen 97/7/EG en 85/577/EEG. Haar herroepingsregeling levert de termijnen, uitzonderingen en terugbetalingsplichten van dit voorbeeld. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Wat we eyemind vertellen

Elke regel is één bepaling: het begin van de termijn (artikel 9, lid 2), het einde 14 kalenderdagen later (artikel 9, lid 1), een late kennisgeving (artikel 10, lid 2), de uitsluitingen (artikel 16), de geldigheid (artikel 11, lid 2) en de terugbetaling als som van alle bedragen (artikel 13).

## Wat eyemind besluit

```text
de herroepingstermijn van koptelefoonbestelling eindigt op 2026-03-18.
de herroepingstermijn van jasbestelling eindigt op 2026-03-18.
de herroepingstermijn van taalcursusbestelling eindigt op 2026-03-16.
de herroepingstermijn van koffiemachinebestelling eindigt op 2026-04-24.
het herroepingsrecht bij ketelreparatie is uitgesloten door artikel 16(a).
het herroepingsrecht bij gegraveerde-ringbestelling is uitgesloten door artikel 16(c).
het herroepingsrecht bij gezichtscrèmebestelling is uitgesloten door artikel 16(e).
de herroeping van koptelefoonbestelling is geldig.
de herroeping van koffiemachinebestelling is geldig.
de herroeping van taalcursusbestelling is geldig.
de herroeping van jasbestelling is te laat.
de handelaar moet 125 terugbetalen voor koptelefoonbestelling uiterlijk op 2026-03-29.
de handelaar moet 210 terugbetalen voor koffiemachinebestelling uiterlijk op 2026-05-04.
de handelaar moet 300 terugbetalen voor taalcursusbestelling uiterlijk op 2026-03-24.
de handelaar mag de terugbetaling voor koffiemachinebestelling inhouden.
```

## Wat het bewijs vaststelt

Het oordeel **checked** bevestigt elke termijn, uitsluiting en terugbetaling uit de gegeven feiten, en dat voor de koffiemachine geen retourzending is vastgelegd.

## Probeer het

```sh
node bin/eyemind.js examples/consumer-withdrawal-nl.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-nl-le.jsonld examples/consumer-withdrawal-nl.le
```

Voeg toe dat de goederen van `koffiemachinebestelling` op `2026-04-25` zijn teruggezonden: de winkel mag de terugbetaling dan niet meer inhouden.
