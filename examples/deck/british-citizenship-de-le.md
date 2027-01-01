# Britische Staatsbürgerschaft

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Die Frage

Abschnitt 1 des British Nationality Act 1981 macht zum britischen Staatsbürger, wer nach dem Inkrafttreten im Vereinigten Königreich geboren wird, wenn ein Elternteil damals Staatsbürger oder dort ansässig war. Ein neugeborenes Findelkind wird ebenso behandelt, sofern nicht das Gegenteil erwiesen ist. Wer von den zehn Personen hat die Staatsbürgerschaft?

## Intuitive Antwort

Anna, Ben und Eve durch diese Regeln, und Gwen war es schon. Die Staatsbürgerschaft wird weitergegeben wie eine
Fackel. Farid war niedergelassen, also ist Anna Staatsbürgerin, und damit auch ihr Sohn Ben. Eve wurde als Säugling
gefunden, und niemand hat das Gegenteil gezeigt, also gilt es zu ihren Gunsten. Bei Finn wurde es gezeigt. Den anderen
fehlt etwas: zu früh geboren, im Ausland geboren oder ein Elternteil, der sich zu spät niederließ.

## Historischer Hintergrund

Die wesentlichen Bestimmungen des Gesetzes traten am 1. Januar 1983 in Kraft. 1986 veröffentlichten Sergot, Sadri, Kowalski, Kriwaczek, Hammond und Cory seine Formalisierung als Logikprogramm. Dieses Beispiel folgt dieser Arbeit in Logical English, entwickelt von Kowalski und Kollegen. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Was wir eyemind mitteilen

Jeder Unterabschnitt von Abschnitt 1 ist eine Regel. Ein Elternteil qualifiziert als Staatsbürger oder als spätestens bei der Geburt ansässig; die Einrückung gruppiert die Alternativen. Gwen ist Staatsbürgerin nach früherem Recht, als Fakt angegeben.

## Was eyemind folgert

```text
Eve hat die britische Staatsbürgerschaft.
Gwen hat die britische Staatsbürgerschaft.
Anna hat die britische Staatsbürgerschaft.
Ben hat die britische Staatsbürgerschaft.
Farid ist qualifizierender Elternteil von Anna.
Gwen ist qualifizierender Elternteil von Hugo.
Anna ist qualifizierender Elternteil von Ben.
Anna ist qualifizierender Elternteil von Jo.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass jede Staatsbürgerschaft aus einer der beiden Regeln folgt, die von Ben über die abgeleitete Staatsbürgerschaft von Anna, und dass für Eve kein Gegenbeweis vorliegt.

## Ausprobieren

```sh
node bin/eyemind.js examples/british-citizenship-de.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-de-le.jsonld examples/british-citizenship-de.le
```

Ändern Sie Ivans Datum in `1999-01-01`: Dara erhält dann die Staatsbürgerschaft, und die Ausgabe meldet eine Abweichung von den erwarteten Antworten.
