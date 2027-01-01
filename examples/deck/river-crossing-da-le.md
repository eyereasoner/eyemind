# Ulven, geden og kålen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Spørgsmålet

Hvordan kan bonden få ulven, geden og kålen til venstre bred på syv overfarter?

## Intuitivt svar

Der er to måder. Problemet er geden, som hverken kan være alene med ulven eller med kålen. Derfor sejler den først.
Tricket er at tage den med *tilbage* en gang, når den næste kommer frem. Om det er ulven eller kålen, er lige meget,
og derfor er der to planer.

## Historisk baggrund

Opgave 18 i den middelalderlige samling Propositiones ad acuendos iuvenes rummer gåden om ulven, geden og kålen. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Hvad vi fortæller eyemind

En tilstand angiver hver rejsendes bred. Båden tager højst én last ud over bonden. Uden bonden skal geden være adskilt fra ulven og kålen.

## Hvad eyemind konkluderer

```text
[ged, intet, ulv, ged, kål, intet, ged] bringer alle fra [højre, højre, højre, højre] til venstre bred på højst 7 overfarter.
[ged, intet, kål, ged, ulv, intet, ged] bringer alle fra [højre, højre, højre, højre] til venstre bred på højst 7 overfarter.
```

## Hvad beviset viser

Resultatet **checked** bekræfter to planer med syv overfarter. Geden sejler med først og sidst i begge planer.

## Prøv selv

```sh
node bin/eyemind.js examples/river-crossing-da.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-da-le.jsonld examples/river-crossing-da.le
```
