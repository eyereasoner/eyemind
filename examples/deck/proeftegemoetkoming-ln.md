# Proeftegemoetkoming in Logisch Nederlands

*Hoeveel ontbreekt er tot de grens, precies tot op een fractie van een eurocent?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/proeftegemoetkoming-ln.ln) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/proeftegemoetkoming-ln.ln) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/proeftegemoetkoming-ln.js) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/proeftegemoetkoming-ln.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=proeftegemoetkoming-ln)

## The question

Een fictieve tegemoetkoming vult het opgegeven inkomen aan tot
200000 eurocent. Hoeveel krijgt een dossier met 187654,32 eurocent?
Wat gebeurt er op de grens?

## Historische achtergrond

De Participatiewet geldt sinds 1 januari 2015 en verving de Wet werk en
bijstand. Volgens artikel 19 vult de algemene bijstand het eigen inkomen
aan tot ten hoogste de toepasselijke bijstandsnorm, het sociaal minimum.
De fictieve tegemoetkoming hier volgt hetzelfde patroon: het bedrag is
het verschil tussen grens en inkomen, en op de grens is het nul.
[Participatiewet, Wikipedia](https://nl.wikipedia.org/wiki/Participatiewet)

## What we tell eyemind

We schrijven de bedragen in honderdsten van een eurocent. De regels kunnen
daardoor de grens en beide inkomens als gehele getallen
vergelijken en aftrekken. Toegekend betekent dat het inkomen onder
de grens ligt. De tegemoetkoming is het verschil met een minimum van nul.

## What eyemind concludes

De proefaanvraag wordt toegekend en krijgt **12345,68 eurocent**.
Het dossier precies op de grens wordt afgewezen en krijgt nul.
De termen schrijven het bedrag in honderdsten van een eurocent.

```js
struct('le:answer', 'bedrag', 'proefgevallen', 'proefaanvraag', 1234568)
struct('le:answer', 'bedrag', 'proefgevallen', 'grensgeval', 0)
```

## What the proof establishes

Het controlerapport eindigt met `verdict('checked')`. De checker verifieert de strikte inkomensgrens en de aftrekking in
dezelfde gehele eenheid. Het verschil van 12345,68 eurocent blijft exact,
inclusief het deel onder één eurocent.

## Try it

```sh
node bin/eyemind.js examples/proeftegemoetkoming-ln.ln
node bin/eyemind.js --explain examples/proeftegemoetkoming-ln.ln
node bin/eyemind.js --check-proof examples/proof/proeftegemoetkoming-ln.js examples/proeftegemoetkoming-ln.ln
```

Verhoog het proefinkomen van 18765432 naar 18765433 honderdsten van een
eurocent. De tegemoetkoming daalt met precies één eenheid.
