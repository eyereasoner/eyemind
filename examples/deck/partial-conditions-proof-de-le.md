# Teilbedingungen mit Beweis in Logischem Deutsch

[Programm](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-de.le) · [Antworten](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-de.le) · [Beweis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-de-le.jsonld) · [Prüfbericht](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-de-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-de-le)

[Alle Sprachfassungen](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## Die Frage

Für einen fiktiven Ermäßigungspass muss man am 1. Juli 2026 älter als 65
sein und 2025 weniger als 20.000 € verdient haben. Kann man das nachweisen
und dabei seine Privatsphäre wahren?

## Historischer Hintergrund

Mit einem Zero-Knowledge-Beweis kann Bo dem Prüfer zeigen, dass eine
Bedingung erfüllt ist, ohne sein Geburtsdatum oder sein Einkommen
preiszugeben. Die Altersprüfung ist auch ein Beispiel im W3C-Leitfaden.
[W3C über Prädikatbeweise](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Was wir eyemind mitteilen

Ada gibt eyemind ihr Geburtsdatum und ihr Einkommen. Bo gibt einem Prüfer
zwei Beweise. eyemind erhält für Bo nur die zwei Bestätigungen. Die Demo
verwendet dafür fiktive Testfakten.

Jede Bedingung hat einen Namen. Dieselbe Passregel fragt bei Ada und Bo, ob
beide Bedingungen nachgewiesen sind. Je Bedingung darf der Nachweis eine
Berechnung oder eine Bestätigung sein.

## Was eyemind folgert

Ada und Bo erfüllen beide die Bedingungen. Die Antworten nennen bei Ada die
verwendeten Angaben und bei Bo die zwei Bestätigungen.

```text
Antrag-Ada von Ada belegt älter-als-65 durch Geburtsdatum.
Antrag-Ada von Ada belegt Einkommen-unter-Grenze durch Einkommensangabe.
Antrag-Bo von Bo belegt älter-als-65 durch Beweisbestätigung.
Antrag-Bo von Bo belegt Einkommen-unter-Grenze durch Beweisbestätigung.
Antrag-Ada von Ada erfüllt die Bedingungen für den Ermäßigungspass.
Antrag-Bo von Bo erfüllt die Bedingungen für den Ermäßigungspass.
```

## Was der Beweis zeigt

Der Bericht gibt `verdict('checked')`. eyemind prüft die Berechnungen für Ada
und ob die Bestätigungen für Bo zu seinem Antrag und den zwei Prüfungen
passen. Die kryptografische Prüfung gehört zum externen Prüfer.

## Ausprobieren

```sh
node bin/eyemind.js examples/partial-conditions-proof-de.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-de-le.jsonld examples/partial-conditions-proof-de.le
```

Entfernen Sie die Einkommensbestätigung für Bo. Dann erfüllt nur noch Ada
die Bedingungen.
