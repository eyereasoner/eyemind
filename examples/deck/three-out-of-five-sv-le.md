# Tre av fem

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Frågan

Vilka ansökningar uppfyller minst tre av de fem kriterierna?

## Intuitivt svar

Exemplet med 3 och den kompletta med 5. Den som nästan når fram har 2, och den tomma har 0. Ta listan och räkna
bockarna. Bara det som står på listan räknas: något extra är trevligt men ger inga poäng.

## Historisk bakgrund

McCulloch och Pitts beskrev 1943 en nervcell som aktiveras när ett tröskelvärde nås. Här räknar en regel de giltiga kriterierna och använder tre som tröskel. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Vad vi berättar för eyemind

Bara kriterierna 1 till 5 räknas. De fyra ansökningarna uppfyller tre, två, fem respektive noll giltiga kriterier.

## Vad eyemind drar för slutsats

```text
poängen för exempel är 3.
poängen för nästan är 2.
poängen för komplett är 5.
poängen för tom är 0.
exempel kvalificerar sig.
komplett kvalificerar sig.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar de fyra poängen och vilka två ansökningar som når tröskeln.

## Prova själv

```sh
node bin/eyemind.js examples/three-out-of-five-sv.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-sv-le.jsonld examples/three-out-of-five-sv.le
```
