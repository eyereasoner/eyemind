# Mobilitätsdossiers

*Ein Beurteilungsmodell für einen Behindertenparkplatz und einen EU-Behindertenausweis.*

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## Die Frage

Welche Mobilitätspunktzahlen enthält jedes Dossier? Für welche Leistung ist
das Dossier nach den Demoregeln berechtigt? Welche verlangte Punktzahl fehlt?

## Intuitive Antwort

Jedes Dossier hat seine eigenen Punktzahlen, und sie entscheiden, welche Leistung passt. Eine Leistung ist eine Liste
von Anforderungen, jede mit einem Mindestwert. Legen Sie das Dossier neben die Liste. Ist eine Punktzahl zu niedrig,
lautet die Antwort nein. *Fehlt* eine Punktzahl, ist das kein Nein, sondern „unvollständig“, und es steht dabei,
welche noch gebraucht wird.

## Historischer Hintergrund

Eine EU-Empfehlung von 1998 legte die Grundlage für die gegenseitige
Anerkennung von Parkausweisen für Menschen mit Behinderungen. Die Richtlinie
(EU) 2024/2841 führte einen Europäischen Behindertenausweis und einen
erneuerten Europäischen Parkausweis ein. Die Demo verwendet fiktive
Punktzahlen und Schwellen, um zu zeigen, wie ein Beurteilungsmodell mehrere
Leistungen behandeln kann.
[Richtlinie (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Was wir eyemind mitteilen

Jedes Szenario enthält ein fiktives Dossier mit höchstens einer Punktzahl je
Bereich. Die Kriterien verbinden eine Leistung mit einem Bereich und einer
Mindestpunktzahl. Die Leistungen und ihre Anforderungen sind Fakten, sodass
dieselben Regeln eine weitere Leistung beurteilen können, sobald man Kriterien
für sie hinzufügt. Die Dossiers, Punktzahlen und Schwellen sind für die Demo
erfunden.

| Bereich | Behindertenparkplatz | EU-Behindertenausweis |
| --- | ---: | ---: |
| Gehstrecke | 3 | |
| Selbständige Fortbewegung | 2 | 2 |
| Nutzung von Verkehrsmitteln | | 2 |

Ein Dossier ist unvollständig, sobald eine verlangte Punktzahl fehlt. Bei
einem vollständigen Dossier genügt eine Punktzahl unter der Schwelle für das
Urteil `nicht berechtigt`. Erreichen alle verlangten Punktzahlen die Schwelle,
lautet das Urteil `berechtigt`.

## Was eyemind folgert

```text
% Abfrage Punktzahlen im Szenario dossier-Milan
dossier-Milan hat für Gehstrecke eine Punktzahl von 4.
dossier-Milan hat für selbständige Fortbewegung eine Punktzahl von 3.

% Abfrage Beurteilung im Szenario dossier-Milan
dossier-Milan erhält für EU-Behindertenausweis das Urteil unvollständig.
dossier-Milan erhält für Behindertenparkplatz das Urteil berechtigt.

% Abfrage fehlende-Punktzahlen im Szenario dossier-Milan
dossier-Milan hat für EU-Behindertenausweis keine Punktzahl für Nutzung von Verkehrsmitteln.
```

## Was der Beweis zeigt

Der Bericht meldet **checked**. Der Beweis belegt die Punktzahlen, Urteile und
fehlenden Angaben, die aus den eingegebenen Demokriterien und Szenarien folgen.

## Ausprobieren

```sh
node bin/eyemind.js examples/mobility-dossiers-de.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-de-le.jsonld examples/mobility-dossiers-de.le
```
