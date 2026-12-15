# Molarmasser

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Spørgsmålet

Hvad er molarmassen for hver forbindelse? Hvor stor en del af vandets masse kommer fra ilt?

## Historisk baggrund

BIPM beskriver historien om mol og udviklingen af atommasseskalaen. Eksemplet bruger afrundede standardværdier i milligram per mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Hvad vi fortæller eyemind

Antallet af atomer ganges med atommassen for hvert grundstof, og produkterne lægges sammen. Heltalsdivision giver grundstoffets andel i promille.

## Hvad eyemind konkluderer

```text
molarmassen for vand er 18015 mg per mol.
molarmassen for kuldioxid er 44009 mg per mol.
molarmassen for metan er 16043 mg per mol.
molarmassen for ammoniak er 17031 mg per mol.
molarmassen for natriumklorid er 58443 mg per mol.
molarmassen for glukose er 180156 mg per mol.
ilt udgør 888 promille af massen for vand.
ilt udgør 727 promille af massen for kuldioxid.
ilt udgør 532 promille af massen for glukose.
glukose er den tungeste forbindelse.
metan har lavere molarmasse end vand.
ammoniak har lavere molarmasse end vand.
```

## Hvad beviset viser

Resultatet **checked** bekræfter en molarmasse på 18 015 mg per mol for vand og 888 promille ilt. Glukose har den største molarmasse i udvalget.

## Prøv selv

```sh
node bin/eyemind.js examples/molar-mass-da.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-da-le.jsonld examples/molar-mass-da.le
```
