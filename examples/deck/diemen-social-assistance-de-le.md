# Sozialhilfe in Diemen in Logischem Deutsch

*Die landesweite Norm gibt den Ausgangsbetrag. Diemen legt den Prozentsatz fest.*

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## Die Frage

Eine fiktive alleinstehende Person von 35 Jahren wohnt in Diemen. Der
Fall fällt in Verhaltenskategorie 2. Wie hoch sind Kürzung und Leistung
in diesem Modell?

## Intuitive Antwort

Die Kürzung beträgt 30 Prozent für einen Monat: 327,51 € weniger, und es bleiben 764,20 €. Das nationale Gesetz sagt,
dass gekürzt werden muss, und überlässt die Höhe der Gemeinde. Suchen Sie also zuerst die Gemeinde, schlagen Sie dann
in ihrer Regel die Kategorie nach, und rechnen Sie erst dann. Eine andere Kategorie ergibt auf demselben Weg einen
anderen Prozentsatz.

## Historischer Hintergrund

Das niederländische Partizipationsgesetz (Participatiewet) legt in
Artikel 21 eine landesweite Norm fest und verpflichtet die Gemeinden in
Artikel 8, Regeln über Kürzungen zu erlassen. Artikel 9 der Diemener
Verordnung von 2015 verbindet die zweite Kategorie mit 30 Prozent für
einen Monat.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Was wir eyemind mitteilen

Stichtag, Gemeindeschlüssel und Verhaltenskategorie stehen im Fall.
Das Modell verwendet eine Norm von 109171 Eurocent. Die Kürzung zählt
Hundertstel Eurocent, sodass Norm mal Prozentsatz sofort eine ganze
Zahl in der gewählten Einheit ist. Artikel 43 zieht die Kürzung in
derselben Einheit von der Norm ab.

## Was eyemind folgert

Kategorie 2 ergibt **30 Prozent für einen Monat**. Die Rechnung ergibt
eine Kürzung von 32751,30 Eurocent und eine Leistung von 76419,70
Eurocent. Bei Kategorie 1 sind es 5 Prozent und eine Leistung von
103712,45 Eurocent. Beide Bescheide verlangen eine Begründung
(Awb 3:46) und lassen sechs Wochen für einen Widerspruch (Awb 6:7).

```text
dossier-Diemen erfüllt im Modell Artikel 21 der Participatiewet.
dossier-Diemen erhält nach Artikel 8 über Diemen art. 9 eine Kürzung von 30 Prozent für 1 Monat.
dossier-Diemen erhält nach Artikel 43 eine Kürzung von 3275130 Hundertstel Eurocent.
dossier-Diemen erhält nach Artikel 43 eine Leistung von 7641970 Hundertstel Eurocent.
dossier-Diemen muss auf Grundlage von Awb 3:46 begründet werden.
dossier-Diemen erhält eine Widerspruchsfrist von 6 Wochen auf Grundlage von Awb 6:7.
dossier-lichter erfüllt im Modell Artikel 21 der Participatiewet.
dossier-lichter erhält nach Artikel 8 über Diemen art. 9 eine Kürzung von 5 Prozent für 1 Monat.
dossier-lichter erhält nach Artikel 43 eine Kürzung von 545855 Hundertstel Eurocent.
dossier-lichter erhält nach Artikel 43 eine Leistung von 10371245 Hundertstel Eurocent.
dossier-lichter muss auf Grundlage von Awb 3:46 begründet werden.
dossier-lichter erhält eine Widerspruchsfrist von 6 Wochen auf Grundlage von Awb 6:7.
```

## Was der Beweis zeigt

Der Prüfbericht endet mit `verdict('checked')`. Der Beweis führt die
gewählte kommunale Regel auf Ort, Datum und Kategorie zurück und prüft
dann die Multiplikation und die Subtraktion mit ganzen Zahlen.

## Ausprobieren

```sh
node bin/eyemind.js examples/diemen-social-assistance-de.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-de-le.jsonld examples/diemen-social-assistance-de.le
```

Ändern Sie in Szenario `Diemen` die Verhaltenskategorie 2 in 1. Die
Leistung entspricht dann der des zweiten Falls.
