# Diamanteigenschaft

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Die Frage

Welche Graphen haben nach Hinzufügen der Schleifen die Diamanteigenschaft?

## Intuitive Antwort

Die vereinte Verzweigung und die einzelne Kante, die offene Verzweigung nicht. Zwei Freunde trennen sich an einer
Kreuzung. Können sie sich nach je einem weiteren Schritt wieder treffen? Mit einer Schleife darf man auch stehen
bleiben. Das hilft, wenn es nur einen Weg gab, denn wer schon da ist, kann warten. Es hilft nicht, wenn zwei Wege
auseinanderlaufen.

## Historischer Hintergrund

Bezem formalisierte in Isabelle, dass die reflexive Hülle die Diamanteigenschaft erhält. Hier prüfen wir drei konkrete endliche Graphen. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Was wir eyemind mitteilen

Zwei Schritte ab einem Knoten müssen mit je einem weiteren Schritt zu einem gemeinsamen Knoten führen können. Die Hülle ergänzt für jeden Knoten eine Schleife.

## Was eyemind folgert

```text
ursprünglich hat das Diamanturteil erfüllt.
reflexive Hülle hat das Diamanturteil erfüllt.
links und rechts treffen sich bei Spitze in reflexive Hülle.
reflexive Hülle hat das Diamanturteil erfüllt.
ursprünglich hat das Diamanturteil verletzt.
ursprünglich hat das Diamanturteil verletzt.
reflexive Hülle hat das Diamanturteil verletzt.
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt, dass die Hülle eine einzelne Kante repariert und die vereinte Verzweigung erhält. Die offene Verzweigung bleibt offen.

## Ausprobieren

```sh
node bin/eyemind.js examples/diamond-property-de.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-de-le.jsonld examples/diamond-property-de.le
```
