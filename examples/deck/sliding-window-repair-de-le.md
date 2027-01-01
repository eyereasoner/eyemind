# Konfliktauflösung im gleitenden Fenster

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Die Frage

Welche Nachrichten treten ins Fenster ein oder fallen heraus? Wann steht der Zustand der Tür fest?

## Intuitive Antwort

Die Nachrichten 5 und 6 treten ein, 2 und 3 fallen heraus, und ab 5 ist die Tür geschlossen. Das Fenster zeigt drei
Nachrichten. Kommt eine neue, fällt die älteste heraus. Widersprechen sie sich, gewinnt die mit der höchsten
Priorität. Sind sie gleich stark, wie bei 4, rät das System nicht. Es sagt, dass es das noch nicht weiß.

## Historischer Hintergrund

Um 2003 entstanden Systeme wie Aurora, die Fragen über ständig eintreffende
Daten beantworten. Ein solcher Strom hat kein Ende, also betrachtet das
System immer nur einen Teil davon. Ein gleitendes Fenster ist ein solcher
Teil. Die neueste Nachricht kommt hinzu, die älteste fällt weg. Diese
Türüberwachung merkt sich so die letzten drei Nachrichten.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Was wir eyemind mitteilen

Ein Fenster enthält drei Nachrichten. Alle Zustände mit höchster Priorität bleiben möglich. Bei Gleichstand bleibt das Urteil offen.

## Was eyemind folgert

```text
Fenster 5 kennzeichnet Nachricht 5 als eingetreten.
Fenster 6 kennzeichnet Nachricht 6 als eingetreten.
Fenster 5 kennzeichnet Nachricht 2 als verfallen.
Fenster 6 kennzeichnet Nachricht 3 als verfallen.
Fenster 4 hat widersprüchliche Meldungen.
Fenster 5 hat widersprüchliche Meldungen.
Fenster 5 hat das Urteil geschlossen.
Fenster 6 hat das Urteil geschlossen.
Fenster 4 hat das Urteil unentschieden.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt den Gleichstand in Fenster 4, die geschlossene Tür ab Fenster 5 und den Verfall der offenen Meldung in Fenster 6.

## Ausprobieren

```sh
node bin/eyemind.js examples/sliding-window-repair-de.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-de-le.jsonld examples/sliding-window-repair-de.le
```
