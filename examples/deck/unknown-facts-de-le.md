# Unbekannte Fakten in Logischem Deutsch

*Ein leeres Feld und eine bestätigte Abwesenheit haben jeweils ihre eigene Bedeutung.*

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## Die Frage

Das Testregister bestätigt, dass es keinen Bescheid gibt. Die Miete
des Antragstellers und die Miete des Partners sind noch unbekannt.
Welche Ergebnisse können wir schon berechnen?

## Intuitive Antwort

Zwei. „Falsch und etwas Unbekanntes“ ist falsch, was auch immer das Unbekannte ist. „Wahr oder etwas Unbekanntes“ ist
wahr. Die anderen zehn müssen auf eine Miete warten, und bei jedem steht, auf welche. Der fehlende Bescheid ist keine
Lücke: Das Register bestätigt, dass es ihn nicht gibt, und das wissen wir also.

## Historischer Hintergrund

Jan Łukasiewicz veröffentlichte 1920 die erste ausgearbeitete dreiwertige
Logik. 1938 verwendete Stephen Kleene einen dritten Wert für das, was kein
Algorithmus als wahr oder falsch entscheiden kann. In seiner starken Logik
ist wahr ODER unbekannt wahr und falsch UND unbekannt falsch. SQL verwendet
einen Teil dieser Logik für Vergleiche mit NULL. Dieses Beispiel entscheidet
eine Konjunktion und eine Disjunktion auf dieselbe Weise, wenn die Miete
unbekannt ist.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Was wir eyemind mitteilen

Ein Feld kann einen Wert enthalten oder ausdrücklich als abwesend
verbucht sein. Ein Feld ohne beide Einträge ist unbekannt. Die
Mietprüfung vergleicht die Miete mit 500. Vier Kombinationen verwenden
zusätzlich einen Vergleich des bekannten Dossiernamens mit sich selbst
oder dessen Verneinung. Bei einer Konjunktion entscheidet ein falscher
rechter Wert, bei einer Disjunktion ein wahrer rechter Wert.

## Was eyemind folgert

Das offene Dossier hat zwei endgültige logische Ergebnisse. Die
Konjunktion mit falsch ergibt falsch und die Disjunktion mit wahr ergibt
wahr. Die übrigen zehn Ergebnisse nennen die fehlenden Angaben. Der
Vergleich mit der Partnermiete nennt beide Mietfelder. Im zweiten
Dossier betragen beide Mieten 650, sodass die Erhöhung 750 ergibt und
der Vergleich beider Mieten wahr ist.

```text
% Abfrage Registerstatus im Szenario offene-Felder
offenes-Dossier hat für Bescheid den Registerstatus abwesend.
offenes-Dossier hat für Partnercode den Registerstatus bekannt.
offenes-Dossier hat für Miete den Registerstatus unbekannt.
offenes-Dossier hat für Partnermiete den Registerstatus unbekannt.

% Abfrage Werte im Szenario offene-Felder
offenes-Dossier erhält für hoch-und-falsch den Wert falsch.
offenes-Dossier erhält für hoch-oder-wahr den Wert wahr.

% Abfrage Werte im Szenario ausgefüllte-Felder
ausgefülltes-Dossier erhält für Miete-hoch den Wert wahr.
ausgefülltes-Dossier erhält für erhöhte-Miete den Wert 750.
```

## Was der Beweis zeigt

Der Prüfbericht endet mit `verdict('checked')`. Der Prüfer kontrolliert, welche Felder das
Dossier enthält und welche Berechnungen davon abhängen. Der
entscheidende Wert bei der Konjunktion und der Disjunktion steht im
Beweis, auch wenn die Miete noch offen ist.

## Ausprobieren

```sh
node bin/eyemind.js examples/unknown-facts-de.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-de-le.jsonld examples/unknown-facts-de.le
```

Geben Sie dem offenen Dossier einen Mietbetrag. Dann folgen unter
anderem die Mietklasse und die Erhöhung. Für den Vergleich mit dem
Partner bleibt die Partnermiete nötig.
