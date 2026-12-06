conformance("Português Lógico: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "a linguagem alvo é: prolog.",
    "os modelos são: *uma fruta* pesa *um peso*.",
    "a base de conhecimento teste inclui:",
    "Kiwi pesa 1.250,5.",
    "consulta peso é: Kiwi pesa qual peso.",
  ]),
  stderr("empty"),
  stdout(["% consulta peso", "Kiwi pesa 1250,5."]),
])

conformance("Español Lógico: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "el lenguaje objetivo es: prolog.",
    "las plantillas son: *una fruta* pesa *un peso*.",
    "la base de conocimiento prueba incluye:",
    "Kiwi pesa 1.250,5.",
    "consulta peso es: Kiwi pesa qué peso.",
  ]),
  stderr("empty"),
  stdout(["% consulta peso", "Kiwi pesa 1250,5."]),
])

conformance("Français Logique: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "la langue cible est: prolog.",
    "les modèles sont: *un fruit* pèse *un poids*.",
    "la base de connaissances essai comprend:",
    "Kiwi pèse 1.250,5.",
    "requête poids est: Kiwi pèse quel poids.",
  ]),
  stderr("empty"),
  stdout(["% requête poids", "Kiwi pèse 1250,5."]),
])

conformance("Italiano Logico: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "il linguaggio obiettivo è: prolog.",
    "i modelli sono: *un frutto* pesa *un peso*.",
    "la base di conoscenza prova include:",
    "Kiwi pesa 1.250,5.",
    "interrogazione peso è: Kiwi pesa quale peso.",
  ]),
  stderr("empty"),
  stdout(["% interrogazione peso", "Kiwi pesa 1250,5."]),
])

conformance("Logisches Deutsch: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "Die Zielsprache ist: prolog.",
    "Die Vorlagen sind: *eine Frucht* wiegt *ein Gewicht*.",
    "Die Wissensbasis Versuch enthält:",
    "Kiwi wiegt 1.250,5.",
    "Abfrage Gewicht ist: Kiwi wiegt welches Gewicht.",
  ]),
  stderr("empty"),
  stdout(["% Abfrage Gewicht", "Kiwi wiegt 1250,5."]),
])

conformance("Logisch Nederlands: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.documents, LE-SPEC.output"),
  args("program.le"),
  file("program.le", [
    "de doeltaal is: prolog.",
    "de sjablonen zijn: *een vrucht* weegt *een gewicht*.",
    "de kennisbank proef bevat:",
    "Kiwi weegt 1,250.5.",
    "vraag gewicht is: Kiwi weegt welk gewicht.",
  ]),
  stderr("empty"),
  stdout(["% vraag gewicht", "Kiwi weegt 1250.5."]),
])
