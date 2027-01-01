# Molare Massen

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## Die Frage

Wie groß sind die molaren Massen? Welchen Anteil an der Masse von Wasser hat Sauerstoff?

## Intuitive Antwort

Wasser hat 18,015 Gramm pro Mol, Glucose ist mit 180,156 am schwersten, und 89 Prozent des Wassers sind Sauerstoff.
Eine Formel ist ein Einkaufszettel: H2O ist zweimal Wasserstoff und einmal Sauerstoff. Schlagen Sie nach, was jedes
wiegt, und zählen Sie zusammen. Sauerstoff ist schwer. Darum macht er den größten Teil des Gewichts aus, obwohl er nur
eines von drei Atomen ist.

## Historischer Hintergrund

Das BIPM dokumentiert die Geschichte des Mols und der Atomgewichtsskala. Das Beispiel verwendet gerundete Standardatomgewichte in Milligramm pro Mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Was wir eyemind mitteilen

Für jedes Element wird die Atomzahl mit der Atommasse multipliziert. Die Summe ergibt die molare Masse. Eine Ganzzahldivision liefert die Anteile in Promille.

## Was eyemind folgert

```text
die molare Masse von Wasser beträgt 18015 mg pro Mol.
die molare Masse von Kohlendioxid beträgt 44009 mg pro Mol.
die molare Masse von Methan beträgt 16043 mg pro Mol.
die molare Masse von Ammoniak beträgt 17031 mg pro Mol.
die molare Masse von Natriumchlorid beträgt 58443 mg pro Mol.
die molare Masse von Glucose beträgt 180156 mg pro Mol.
Sauerstoff macht 888 Promille der Masse von Wasser aus.
Sauerstoff macht 727 Promille der Masse von Kohlendioxid aus.
Sauerstoff macht 532 Promille der Masse von Glucose aus.
Glucose ist die schwerste Verbindung.
Methan hat eine geringere molare Masse als Wasser.
Ammoniak hat eine geringere molare Masse als Wasser.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt für Wasser 18 015 mg pro Mol und einen Sauerstoffanteil von 888 Promille. Glucose ist die schwerste Verbindung der Stichprobe.

## Ausprobieren

```sh
node bin/eyemind.js examples/molar-mass-de.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-de-le.jsonld examples/molar-mass-de.le
```
