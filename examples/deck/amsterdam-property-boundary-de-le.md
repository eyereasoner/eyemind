# Grundstücksgrenze in Amsterdam in Logischem Deutsch

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## Die Frage

Ein Dossier betrifft einen Baum im Postleitzahlgebiet 1012. Ein zweites Dossier liegt in 1019. Welchen Mindestabstand zur Grundstücksgrenze ergibt das Modell, und welche Angaben brauchen die Folgefragen?

## Intuitive Antwort

Ein Meter für den Baum in 1012 und zwei Meter für den in 1019. Das Gesetz verlangt zwei Meter, es sei denn, eine
örtliche Regel sagt etwas anderes. Die örtliche Regel in diesem Beispiel gilt nur in 1012. Fragen Sie also zuerst, ob
die besondere Regel gilt, und greifen Sie sonst auf die allgemeine zurück. Für die weiteren Fragen fehlt noch etwas,
und jedes Dossier nennt das Erste davon.

## Historischer Hintergrund

Die Niederlande erhielten 1838 ein eigenes Bürgerliches Gesetzbuch mit
starkem französischem Einfluss. Das heutige Buch 5 über Sachenrechte gilt
seit dem 1. Januar 1992. Artikel 42 hält Bäume zwei Meter von der Grenze
fern und lässt örtliche Regeln mit kleinerem Abstand zu. Deshalb beginnt
eine Akte über einen Amsterdamer Baum mit der Adresse. Die
Postleitzahlgebiete und die Amsterdamer Regelung im Beispiel sind fiktiv.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Buch 5, Artikel 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Was wir eyemind mitteilen

Die fiktive Regel gilt ab dem 1. Januar 2024 für Bäume in der Gemeinde Amsterdam mit Postleitzahl 1011 bis einschließlich 1018. Wo diese Regel gilt, liefert sie den Abstand; sonst verwendet eyemind den landesweiten Abstand. Die Folgefragen verlangen die Zustimmung, die Höhe gegenüber der Trennmauer und das Datum der Mahnung.

## Was eyemind folgert

In 1012 ergibt die fiktive Regel **100 Zentimeter**. In 1019 ergibt Artikel 42 **200 Zentimeter**. Für die übrigen Beurteilungen nennt eyemind je Dossier die erste fehlende Angabe.

```text
Zentrumsbaum erhält einen Mindestabstand von 100 Zentimetern gemäß fictieve APV 2.75.
Außenbaum erhält einen Mindestabstand von 200 Zentimetern gemäß BW 5:42 lid 2.
Zentrumsbaum erhält einen Mindestabstand in Metern von 1.
Außenbaum erhält einen Mindestabstand in Metern von 2.
Zentrumsbaum braucht für Zulässigkeit noch die Angabe Zustimmung-Nachbar.
Zentrumsbaum braucht für Einspruchsrecht noch die Angabe höher-als-Trennmauer.
Zentrumsbaum braucht für Schadensersatz noch die Angabe Datum-Mahnung.
Außenbaum braucht für Zulässigkeit noch die Angabe Zustimmung-Nachbar.
Außenbaum braucht für Einspruchsrecht noch die Angabe höher-als-Trennmauer.
Außenbaum braucht für Schadensersatz noch die Angabe Datum-Mahnung.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass die fiktive Regel zu Gemeinde, Stichtag und Postleitzahl des ersten Dossiers passt und dass das zweite Dossier außerhalb ihres Postleitzahlgebiets liegt. Die fehlenden Angaben folgen aus den Fakten, die für jedes Dossier angegeben sind.

## Ausprobieren

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-de.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-de-le.jsonld examples/amsterdam-property-boundary-de.le
```

Ändern Sie die Postleitzahl von `Außenbaum` von 1019 in 1018. Der örtliche Abstand von einem Meter gilt dann in beiden Dossiers.
