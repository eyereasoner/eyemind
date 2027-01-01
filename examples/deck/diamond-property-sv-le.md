# Diamantegenskapen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Frågan

Vilka grafer har diamantegenskapen när öglorna har lagts till?

## Intuitivt svar

Den förenade förgreningen och den ensamma kanten, men inte den öppna förgreningen. Två vänner skiljs åt i en korsning.
Kan de mötas igen efter ett steg till var? Med en ögla får man också stå still. Det hjälper när det bara fanns en väg,
för den som redan är framme kan vänta. Det hjälper inte när två vägar går isär.

## Historisk bakgrund

Bezem formaliserade i Isabelle att diamantegenskapen bevaras av reflexiv slutning. Här kontrollerar vi tre ändliga grafer. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Vad vi berättar för eyemind

Två steg från en nod ska kunna mötas i en gemensam nod med ett steg till per gren. Det reflexiva höljet lägger till en ögla vid varje nod.

## Vad eyemind drar för slutsats

```text
ursprunglig har diamantomdömet uppfylls.
reflexivt hölje har diamantomdömet uppfylls.
vänster och höger möts i topp i relationen reflexivt hölje.
reflexivt hölje har diamantomdömet uppfylls.
ursprunglig har diamantomdömet brister.
ursprunglig har diamantomdömet brister.
reflexivt hölje har diamantomdömet brister.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att höljet reparerar en ensam kant och bevarar den förenade förgreningen. Den öppna förgreningen förblir öppen.

## Prova själv

```sh
node bin/eyemind.js examples/diamond-property-sv.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-sv-le.jsonld examples/diamond-property-sv.le
```
