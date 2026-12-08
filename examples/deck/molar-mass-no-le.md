# Molmasser

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Spørsmålet

Hva er molmassen til hver forbindelse? Hvor stor del av massen til vann kommer fra oksygen?

## Historisk bakgrunn

BIPM beskriver historien om mol og utviklingen av atommasseskalaen. Eksemplet bruker avrundede standardverdier i milligram per mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Hva vi forteller eyemind

Antallet atomer ganges med atommassen for hvert grunnstoff, og produktene summeres. Heltallsdivisjon gir andelen til et grunnstoff i promille.

## Hva eyemind konkluderer

```text
molmassen til vann er 18015 mg per mol.
molmassen til karbondioksid er 44009 mg per mol.
molmassen til metan er 16043 mg per mol.
molmassen til ammoniakk er 17031 mg per mol.
molmassen til natriumklorid er 58443 mg per mol.
molmassen til glukose er 180156 mg per mol.
oksygen utgjør 888 promille av massen til vann.
oksygen utgjør 727 promille av massen til karbondioksid.
oksygen utgjør 532 promille av massen til glukose.
glukose er den tyngste forbindelsen.
metan har lavere molmasse enn vann.
ammoniakk har lavere molmasse enn vann.
```

## Hva beviset viser

Resultatet **checked** bekrefter 18 015 mg per mol for vann og en oksygenandel på 888 promille. Glukose har størst molmasse i utvalget.

## Prøv selv

```sh
node bin/eyemind.js examples/molar-mass-no.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-no-le.js examples/molar-mass-no.le
```
