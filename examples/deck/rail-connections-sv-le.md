# Tågförbindelser

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-sv-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-sv-le.js) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## Frågan

Vilka orter kan man nå från Nord?

## Historisk bakgrund

Euler beskrev förbindelserna mellan landområdena i problemet med Königsbergs broar. Här används ett nät av direkta förbindelser för att avgöra vilka orter som kan nås. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Vad vi berättar för eyemind

Det påhittade nätet förbinder Nord med Mitt, Mitt med Syd och Väst med Syd. En direktförbindelse räcker, och en ytterligare förbindelse kan förlänga en väg.

## Vad eyemind drar för slutsats

Direktförbindelser och en rekursiv regel visar att man från Nord når Mitt och Syd.

```text
Nord når Mitt.
Nord når Syd.
```

## Vad beviset visar

Beviset tar direktförbindelsen till Mitt och förlänger vägen med förbindelsen till Syd. Kontrollen bekräftar svaren mot programmet med utslaget **checked**.

## Prova själv

Kör programmet och kontrollera det sparade beviset.

```sh
node bin/eyemind.js examples/rail-connections-sv.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-sv-le.js examples/rail-connections-sv.le
```
