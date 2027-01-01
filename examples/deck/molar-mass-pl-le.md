# Masy molowe

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-pl.le) · [Odpowiedzi](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-pl.le) · [Dowód](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-pl-le.jsonld) · [Raport sprawdzenia](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-pl-le.jsonld) · [Edytor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-pl-le)

[Wszystkie wersje językowe](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Pytanie

Jaką masę molową ma każdy związek? Jaka część masy wody przypada na tlen?

## Intuicyjna odpowiedź

Woda ma 18,015 grama na mol, najcięższa jest glukoza z 180,156, a 89 procent wody to tlen. Wzór to lista zakupów: H2O
to dwa razy wodór i raz tlen. Sprawdź, ile waży każdy z nich, i dodaj. Tlen jest ciężki. Dlatego daje prawie całą
masę, choć jest tylko jednym atomem na trzy.

## Tło historyczne

BIPM opisuje historię mola i skali mas atomowych. W przykładzie stosujemy zaokrąglone masy standardowe w miligramach na mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Co mówimy eyemind

Mnożymy liczbę atomów każdego pierwiastka przez jego masę atomową i dodajemy iloczyny. Dzielenie całkowite daje udział pierwiastka w promilach.

## Co wnioskuje eyemind

```text
masa molowa dla woda wynosi 18015 mg na mol.
masa molowa dla dwutlenek węgla wynosi 44009 mg na mol.
masa molowa dla metan wynosi 16043 mg na mol.
masa molowa dla amoniak wynosi 17031 mg na mol.
masa molowa dla chlorek sodu wynosi 58443 mg na mol.
masa molowa dla glukoza wynosi 180156 mg na mol.
tlen stanowi 888 promili masy dla woda.
tlen stanowi 727 promili masy dla dwutlenek węgla.
tlen stanowi 532 promili masy dla glukoza.
glukoza jest najcięższym związkiem.
metan ma mniejszą masę molową niż woda.
amoniak ma mniejszą masę molową niż woda.
```

## Co ustala dowód

Werdykt **checked** potwierdza, że woda ma masę molową 18 015 mg na mol i udział tlenu 888 promili. Najcięższym związkiem w próbce jest glukoza.

## Wypróbuj

```sh
node bin/eyemind.js examples/molar-mass-pl.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-pl-le.jsonld examples/molar-mass-pl.le
```
