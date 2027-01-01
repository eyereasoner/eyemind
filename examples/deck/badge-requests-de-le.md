# Zutrittsanfragen im Jelly-Strom

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-de.le) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-de.ttl) · [Daten](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-de.jelly) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-de.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Die Frage

Welche Anfragen erlauben den Zutritt zur gewünschten Abteilung?

## Intuitive Antwort

Die erste und die dritte. Jede Anfrage wird für sich betrachtet. Hat diese Person mindestens die Stufe, die diese Tür
verlangt? Wenn nicht, bleibt die Tür zu. Was eine Tür verlangt, steht auf einer Liste an der Wand, und die bleibt für
jede Anfrage hängen.

## Historischer Hintergrund

Am 14. August 1973 erhielt Charles A. Walton ein US-Patent für ein System,
in dem ein Detektor einen nahen Gegenstand erkennt, ohne ihn zu berühren.
Das Patent nennt Schlösser und Schlüssel als Anwendung. Ein Ausweisleser an
einer Tür ist ein solcher Detektor. Er sagt nur, wer davorsteht. Ob die Tür
aufgeht, entscheiden die Regeln.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Was wir eyemind mitteilen

Eine Anfrage wird bewilligt, wenn die Stufe des Ausweises mindestens die geforderte Stufe erreicht. Die Anforderungen gelten bei jeder Nachricht.

## Was eyemind folgert

Die Anfragen von Alice und Dave werden bewilligt. Die von Bob und Erin werden abgelehnt.

```text
ex:request1 wird bewilligt.
ex:request2 wird abgelehnt.
ex:request3 wird bewilligt.
ex:request4 wird abgelehnt.
```

## Ausprobieren

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-de.le examples/data/badge-requests-de.ttl examples/data/badge-requests-de.jelly
```
