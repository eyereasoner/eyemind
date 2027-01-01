# Stickstoffdioxid pro Stunde in Logischem Deutsch

*Welche Stunden lagen über dem Stundengrenzwert, und warum fehlt eine Messung?*

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-de.le) · [Turtle-Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-de.ttl) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Die Frage

Drei fiktive Messstationen messen von 7 bis 11 Uhr jede Stunde
Stickstoffdioxid. Jede Station speichert ihre Stundenwerte als ein
RDF-Literal: eine SPARQL-CDT-Map von Stunde auf Wert, mit `null` für eine
Stunde ohne Messung. Welche Stunden liegen über dem Stundengrenzwert von
200 µg/m³, wie oft geschieht das je Station, was ist der höchste
Stundenwert, und fällt eine fehlende Messung mit einer Wartung zusammen?

## Intuitive Antwort

Stationsplein und Havenkade liegen je zweimal über dem Grenzwert, Parkweg nie. Der höchste Wert ist 231, am
Stationsplein. Gehen Sie die Stunden durch und halten Sie jeden Wert neben die 200. Eine leere Stelle ist keine Null.
Sie bedeutet, dass wir es nicht wissen. Bei jeder Lücke fragt man also weiter, warum: Am Stationsplein gab es eine
Wartung, und bei Parkweg weiß es niemand.

## Historischer Hintergrund

Die Richtlinie 2008/50/EG legt für Stickstoffdioxid einen Stundengrenzwert
von 200 µg/m³ fest, der nicht öfter als 18-mal im Kalenderjahr überschritten
werden darf. Das Beispiel zählt nur die Überschreitungen eines Vormittags.
[Richtlinie 2008/50/EG](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig und Gregory Todd Williams schlugen die SPARQL CDTs vor: Listen
und Maps als RDF-Literale mit den Datentypen `cdt:List` und `cdt:Map`, mit
Funktionen, der Aggregation FOLD und dem Operator UNFOLD in SPARQL. Eine
Messreihe bleibt so ein einziger Wert im Graphen.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Was wir eyemind mitteilen

Die Turtle-Daten geben jeder Station eine Map und eine Liste:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logisches Deutsch liest eine `cdt:List` als Liste und eine `cdt:Map` als
Liste von `[Schlüssel, Wert]`-Paaren. `null` wird zum Namen `null`. Die
Regeln verwenden daher gewöhnliche Listenbedingungen:

```text
eine Station S misst um eine Uhrzeit T Uhr eine Konzentration von ein Wert W µg pro m3
    wenn S hat die Stundenwerte eine Tabelle M
    und [T, W] ist in M
    und W ist verschieden von null.
```

Einer Stunde mit `[T, null]` in der Tabelle fehlt eine Messung. Sie steht in
den Wartungsstunden, oder der Grund ist unbekannt.

## Was eyemind folgert

```text
% Abfrage Überschreitungen
ex:stationsplein überschreitet um 8 Uhr den Stundengrenzwert um 5 µg pro m3.
ex:stationsplein überschreitet um 9 Uhr den Stundengrenzwert um 31 µg pro m3.
ex:havenkade überschreitet um 9 Uhr den Stundengrenzwert um 14 µg pro m3.
ex:havenkade überschreitet um 10 Uhr den Stundengrenzwert um 2 µg pro m3.

% Abfrage Anzahlen
ex:stationsplein überschreitet den Stundengrenzwert 2 Mal.
ex:parkweg überschreitet den Stundengrenzwert 0 Mal.
ex:havenkade überschreitet den Stundengrenzwert 2 Mal.

% Abfrage Höchstwerte
ex:stationsplein misst höchstens 231 µg pro m3.
ex:parkweg misst höchstens 81 µg pro m3.
ex:havenkade misst höchstens 214 µg pro m3.

% Abfrage fehlend
ex:stationsplein hat keine Messung um 10 Uhr wegen Wartung.
ex:parkweg hat keine Messung um 9 Uhr wegen unbekannt.
```

```js
struct('le:answer', 'Anzahlen', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'fehlend', iri('https://example.org/lucht/parkweg'), 9, 'unbekannt')
```

## Was der Beweis zeigt

Der Bericht gibt `verdict('checked')`. Jede Antwort beruht auf der Map, wie
eyemind sie aus den Turtle-Daten liest. Die Anzahl und das Maximum sammeln
alle Stunden aus vollständigen Tabellen.

## Ausprobieren

```sh
node bin/eyemind.js examples/nitrogen-dioxide-de.le examples/data/nitrogen-dioxide-de.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-de-le.jsonld examples/nitrogen-dioxide-de.le examples/data/nitrogen-dioxide-de.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-de.le examples/data/nitrogen-dioxide-de.ttl
```

Fügen Sie `9` zu den Wartungsstunden von `ex:parkweg` hinzu. Die fehlende
Messung um 9 Uhr ist dann durch die Wartung erklärt.
