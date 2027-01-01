# Molmassor

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Frågan

Vilken molmassa har varje förening? Hur stor del av vattnets massa kommer från syre?

## Intuitivt svar

Vatten har 18,015 gram per mol, glukos är tyngst med 180,156, och 89 procent av vattnet är syre. En formel är en
inköpslista: H2O är två gånger väte och en gång syre. Slå upp vad var och en väger och lägg ihop. Syre är tungt.
Därför står det för nästan hela vikten, fast det bara är en atom av tre.

## Historisk bakgrund

BIPM beskriver molens historia och utvecklingen av atommasseskalan. Exemplet använder avrundade standardvärden i milligram per mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Vad vi berättar för eyemind

Atomantalet multipliceras med atommassan för varje grundämne och produkterna summeras. Heltalsdivision ger ett grundämnes andel i promille.

## Vad eyemind drar för slutsats

```text
molmassan för vatten är 18015 mg per mol.
molmassan för koldioxid är 44009 mg per mol.
molmassan för metan är 16043 mg per mol.
molmassan för ammoniak är 17031 mg per mol.
molmassan för natriumklorid är 58443 mg per mol.
molmassan för glukos är 180156 mg per mol.
syre utgör 888 promille av massan för vatten.
syre utgör 727 promille av massan för koldioxid.
syre utgör 532 promille av massan för glukos.
glukos är den tyngsta föreningen.
metan har lägre molmassa än vatten.
ammoniak har lägre molmassa än vatten.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar 18 015 mg per mol för vatten och en syreandel på 888 promille. Glukos har störst molmassa i urvalet.

## Prova själv

```sh
node bin/eyemind.js examples/molar-mass-sv.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-sv-le.jsonld examples/molar-mass-sv.le
```
