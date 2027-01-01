# Proeftegemoetkoming in Logisch Nederlands

*Hoeveel ontbreekt er tot de grens, precies tot op een fractie van een eurocent?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-pl-le)

## De vraag

Een fictieve tegemoetkoming vult het opgegeven inkomen aan tot
200000 eurocent. Hoeveel krijgt een dossier met 187654,32 eurocent?
Wat gebeurt er op de grens?

## Intuïtief antwoord

Het dossier krijgt wat er ontbreekt, 12345,68 eurocent, en op de grens is er niets. Het is als een glas vullen tot aan
een streep: wat eraan ontbreekt, schenk je bij. Staat het glas al tot aan de streep, dan valt er niets te schenken, en
wordt de aanvraag afgewezen. eyemind rekent in honderdsten van een cent, zodat er door afronden niets verloren gaat.

## Historische achtergrond

De Participatiewet geldt sinds 1 januari 2015 en verving de Wet werk en
bijstand. Volgens artikel 19 vult de algemene bijstand het eigen inkomen
aan tot ten hoogste de toepasselijke bijstandsnorm, het sociaal minimum.
De fictieve tegemoetkoming hier volgt hetzelfde patroon: het bedrag is
het verschil tussen grens en inkomen, en op de grens is het nul.
[Participatiewet, Wikipedia](https://nl.wikipedia.org/wiki/Participatiewet)

## Wat we eyemind vertellen

We schrijven de bedragen in honderdsten van een eurocent. De regels kunnen
daardoor de grens en beide inkomens als gehele getallen
vergelijken en aftrekken. Toegekend betekent dat het inkomen onder
de grens ligt. De tegemoetkoming is het verschil met een minimum van nul.

## Wat eyemind besluit

De proefaanvraag wordt toegekend en krijgt **12345,68 eurocent**.
Het dossier precies op de grens wordt afgewezen en krijgt nul.
De termen schrijven het bedrag in honderdsten van een eurocent.

```js
struct('le:answer', 'bedrag', 'proefgevallen', 'proefaanvraag', 1234568)
struct('le:answer', 'bedrag', 'proefgevallen', 'grensgeval', 0)
```

## Wat het bewijs vaststelt

Het controlerapport eindigt met `verdict('checked')`. De checker verifieert de strikte inkomensgrens en de aftrekking in
dezelfde gehele eenheid. Het verschil van 12345,68 eurocent blijft exact,
inclusief het deel onder één eurocent.

## Probeer het

```sh
node bin/eyemind.js examples/pilot-allowance-nl.le
node bin/eyemind.js --explain examples/pilot-allowance-nl.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-nl-le.jsonld examples/pilot-allowance-nl.le
```

Verhoog het proefinkomen van 18765432 naar 18765433 honderdsten van een
eurocent. De tegemoetkoming daalt met precies één eenheid.
