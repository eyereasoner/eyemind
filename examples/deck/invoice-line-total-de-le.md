# Rechnungssumme

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Die Frage

Wie hoch ist der Gesamtbetrag von Rechnung-A?

## Intuitive Antwort

Es sind 5,80 Euro: 2,35 und 2,35 und 1,10. Zwei Zeilen haben denselben Betrag, aber es sind zwei Zeilen. Schriebe man
jeden Betrag nur einmal auf, käme zu wenig heraus. An der Kasse zahlt man zwei gleiche Brote auch zweimal.

## Historischer Hintergrund

Peppol begann im Mai 2008 als europäisches Projekt von elf Ländern, damit
ein Unternehmen auch mit einer Behörde in einem anderen Land elektronisch
Geschäfte machen kann. Die Regeln für Rechnungen legen fest, wie die Beträge
zusammenhängen. Die Summe der Positionen ist die Summe ihrer Nettobeträge,
und genau sie berechnet dieses Beispiel.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Was wir eyemind mitteilen

Die Rechnung enthält zwei Positionen zu 2,35 Euro und eine zu 1,1 Euro. Jeder Positionsbetrag geht in die Summe ein.

## Was eyemind folgert

Drei Positionen, davon zwei mit gleichem Betrag, ergeben genau 5,8 Euro.

```text
Rechnung-A ergibt 5,8 Euro.
```

## Was der Beweis zeigt

Der Beweis sammelt alle drei Beträge. Die beiden Positionen zu 2,35 Euro gehen getrennt in die Summe ein. Der Prüfer bestätigt die Antworten zum Programm mit dem Ergebnis **checked**.

## Ausprobieren

Führe das Programm aus und prüfe den gespeicherten Beweis.

```sh
node bin/eyemind.js examples/invoice-line-total-de.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-de-le.jsonld examples/invoice-line-total-de.le
```
