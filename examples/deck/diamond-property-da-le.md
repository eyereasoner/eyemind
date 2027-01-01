# Diamantegenskaben

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Spørgsmålet

Hvilke grafer har diamantegenskaben, når løkkerne er tilføjet?

## Intuitivt svar

Den samlede forgrening og den enlige kant, men ikke den åbne forgrening. To venner skilles i et kryds. Kan de mødes
igen efter et skridt mere hver? Med en løkke må man også blive stående. Det hjælper, når der kun var en vej, for den,
der allerede er der, kan vente. Det hjælper ikke, når to veje går hver sin vej.

## Historisk baggrund

Bezem formaliserede i Isabelle, at refleksiv lukning bevarer diamantegenskaben. Her kontrollerer vi tre konkrete endelige grafer. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Hvad vi fortæller eyemind

To trin fra en knude skal kunne mødes i en fælles knude med ét yderligere trin på hver gren. Lukningen tilføjer en løkke ved hver knude.

## Hvad eyemind konkluderer

```text
oprindelig har diamantvurderingen opfyldt.
refleksiv lukning har diamantvurderingen opfyldt.
venstre og højre mødes i spids i relationen refleksiv lukning.
refleksiv lukning har diamantvurderingen opfyldt.
oprindelig har diamantvurderingen brudt.
oprindelig har diamantvurderingen brudt.
refleksiv lukning har diamantvurderingen brudt.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at lukningen reparerer den enlige kant og bevarer den samlede forgrening. Den åbne forgrening forbliver åben.

## Prøv selv

```sh
node bin/eyemind.js examples/diamond-property-da.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-da-le.jsonld examples/diamond-property-da.le
```
