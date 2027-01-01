# Wege durchs Museum

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Die Frage

Erreicht Alex mit einer Tageskarte auf jedem Weg die Ausstellung?

## Intuitive Antwort

Ja, solange alle Türen offen sind. Denken Sie von der Ausstellung aus zurück. Aus jedem der drei Räume am Ende kommt
man hinein. Der Innenhof und die Galerie führen nur zu diesen Räumen, also sind auch sie gut. Dann ist es auch der
Eingang, wie man auch geht. Schließt eine Tür, ist es nicht mehr sicher: Vielleicht kommt man noch hin, aber
versprochen ist es nicht.

## Historischer Hintergrund

Gentzen formalisierte den Beweis durch Fallunterscheidung. Hier ist der Zugang gesichert, wenn jeder mögliche Weg zur Ausstellung führt. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Was wir eyemind mitteilen

Innenhof und Galerie führen beide zum Westsaal. Der Innenhof führt auch zum Ostsaal und die Galerie zum Atrium.

## Was eyemind folgert

```text
Eingang führt zu Innenhof oder zu Galerie.
Innenhof führt zu Ostsaal oder zu Westsaal.
Galerie führt zu Westsaal oder zu Atrium.
alex erreicht die Ausstellung auf jedem Weg.
Eingang führt zu Innenhof oder zu Galerie.
Innenhof führt zu Ostsaal oder zu Westsaal.
Galerie führt zu Westsaal oder zu Atrium.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt den Zugang, solange alle drei Säle eine offene Tür haben. Bei verschlossener Atriumtür entfällt die Garantie.

## Ausprobieren

```sh
node bin/eyemind.js examples/museum-routes-de.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-de-le.jsonld examples/museum-routes-de.le
```
