# Tal, der kan nås

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Spørgsmålet

Nul kan nås, og hvis et tal kan nås, kan det næste også nås. Kan 3 nås?

## Historisk baggrund

Tamaki og Sato beskrev i 1986, hvordan svar kan gemmes i tabeller under søgningen. Eksemplet bruger metoden til en rekursiv forespørgsel om naturlige tal. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Hvad vi fortæller eyemind

Reglen søger først efter et tal, der kan nås, og lægger så én til. Med `--tabling` stopper søgningen, så snart forespørgslen om 3 er besvaret.

## Hvad eyemind konkluderer

```text
3 kan nås.
```

## Hvad beviset viser

Resultatet **checked** bekræfter udledningen af 3 fra 0.

## Prøv selv

```sh
node bin/eyemind.js --tabling examples/reachable-number-da.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-da-le.jsonld --tabling examples/reachable-number-da.le
```
