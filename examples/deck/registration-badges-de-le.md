# Besucherausweise

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Die Frage

Welchen Ausweis erhält jede registrierte Person? Wer trägt Bobs Ausweis?

## Intuitive Antwort

Alice erhält den Ausweis von Alice und Bob den von Bob. Der Ausweis wird aus dem Namen gemacht, wie ein Namensschild
auf einer Tagung. Man liest also darauf, wem er gehört, und nie erhalten zwei Personen denselben. Bobs Ausweis trägt
deshalb Bob und sonst niemand.

## Historischer Hintergrund

Der norwegische Logiker Thoralf Skolem veröffentlichte 1920 einen
einflussreichen Beweis über die Logik erster Stufe. Sein Name lebt in der
Skolemisierung fort: Statt „es gibt einen Ausweis“ steht dort ein Name, der
aus dem Wert gebildet ist, von dem der Ausweis abhängt. Hier ist das der
Name des Besuchers. So bekommt jeder Besucher einen eigenen Ausweis.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Was wir eyemind mitteilen

Alice und Bob sind registriert. Die Regel bildet ihre Ausweise aus dem Kennzeichen badge und dem jeweiligen Namen.

## Was eyemind folgert

```text
Alice trägt den Ausweis [badge, Alice].
Bob trägt den Ausweis [badge, Bob].
Bob trägt den Ausweis [badge, Bob].
```

## Was der Beweis zeigt

Das Urteil **checked** bestätigt beide Ausweise und ordnet Bob seinen Ausweis zu. Alice hat keinen blauen Ausweis.

## Ausprobieren

```sh
node bin/eyemind.js examples/registration-badges-de.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-de-le.jsonld examples/registration-badges-de.le
```
