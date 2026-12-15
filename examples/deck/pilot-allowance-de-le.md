# Testfall zum Einkommenszuschuss

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Die Frage

Wie hoch ist der Zuschuss unterhalb der Einkommensgrenze? Was passiert genau an der Grenze?

## Historischer Hintergrund

Das niederländische Teilhabegesetz von 2015 sieht eine Aufstockung des Einkommens bis zum sozialen Minimum vor. Das fiktive Programm veranschaulicht die Rechnung mit einer festen Grenze. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Was wir eyemind mitteilen

Die Grenze beträgt 200000 Eurocent. Einkommen und Zuschuss stehen in Hundertstel Eurocent im Programm, damit die Subtraktion exakt bleibt.

## Was eyemind folgert

```text
Testantrag erhält das Urteil bewilligt.
Grenzfall erhält das Urteil abgelehnt.
Testantrag erhält einen Zuschuss von 1234568 Hundertstel Eurocent.
Grenzfall erhält einen Zuschuss von 0 Hundertstel Eurocent.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt 12345,68 Eurocent für den Testantrag und einen Zuschuss von null an der Grenze.

## Ausprobieren

```sh
node bin/eyemind.js examples/pilot-allowance-de.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-de-le.jsonld examples/pilot-allowance-de.le
```
