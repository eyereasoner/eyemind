# Konfliktauflösung im gleitenden Fenster

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Die Frage

Welche Nachrichten treten ins Fenster ein oder fallen heraus? Wann steht der Zustand der Tür fest?

## Historischer Hintergrund

Bei der Verarbeitung von Datenströmen halten Fenster aktuelle Daten vor. In diesem Beispiel wird die Größe in Nachrichten gemessen. [Historische Quelle](https://en.wikipedia.org/wiki/Data_stream_management_system)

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
