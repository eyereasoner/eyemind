conformance("Português Lógico: a .le language declaration selects syntax and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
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
  spec("LE-SPEC.2, LE-SPEC.15"),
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
  spec("LE-SPEC.2, LE-SPEC.15"),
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
  spec("LE-SPEC.2, LE-SPEC.15"),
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
  spec("LE-SPEC.2, LE-SPEC.15"),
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
  spec("LE-SPEC.2, LE-SPEC.15"),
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

conformance("Svenska Logiskt: a .le language declaration selects syntax, references and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
  args("program.le"),
  file("program.le", [
    "målspråket är: prolog.",
    "mallarna är: *en frukt* väger *en vikt*. *en frukt* är tung.",
    "kunskapsbasen test innehåller:",
    "en frukt är tung om frukten väger en vikt och vikten > 2.",
    "Kiwi väger 2,5.",
    "Lime väger 1,5.",
    "fråga tung är: vilken frukt är tung.",
  ]),
  stderr("empty"),
  stdout(["% fråga tung", "Kiwi är tung."]),
])

conformance("Dansk Logisk: a .le language declaration selects syntax, references and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
  args("program.le"),
  file("program.le", [
    "målsproget er: prolog.",
    "skabelonerne er: *en frugt* vejer *en vægt*. *en frugt* er tung.",
    "vidensbasen test indeholder:",
    "en frugt er tung hvis frugten vejer en vægt og vægten > 2.",
    "Kiwi vejer 2,5.",
    "Lime vejer 1,5.",
    "forespørgsel tung er: hvilken frugt er tung.",
  ]),
  stderr("empty"),
  stdout(["% forespørgsel tung", "Kiwi er tung."]),
])

conformance("Norsk Logisk: a .le language declaration selects syntax, references and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
  args("program.le"),
  file("program.le", [
    "målspråket er: prolog.",
    "malene er: *en frukt* veier *en vekt*. *en frukt* er tung.",
    "kunnskapsbasen test inneholder:",
    "en frukt er tung hvis frukten veier en vekt og vekten > 2.",
    "Kiwi veier 2,5.",
    "Lime veier 1,5.",
    "spørring tung er: hvilken frukt er tung.",
  ]),
  stderr("empty"),
  stdout(["% spørring tung", "Kiwi er tung."]),
])

conformance("Λογικά Ελληνικά: a .le language declaration selects syntax, references and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
  args("program.le"),
  file("program.le", [
    "η γλώσσα-στόχος είναι: prolog.",
    "τα πρότυπα είναι: *ένα φρούτο* ζυγίζει *ένα βάρος*. *ένα φρούτο* είναι βαρύ.",
    "η βάση γνώσης test περιλαμβάνει:",
    "ένα φρούτο είναι βαρύ αν το φρούτο ζυγίζει ένα βάρος και το βάρος > 2.",
    "Ακτινίδιο ζυγίζει 2,5.",
    "Λάιμ ζυγίζει 1,5.",
    "ερώτημα βαρύ είναι: ποιο φρούτο είναι βαρύ.",
  ]),
  stderr("empty"),
  stdout(["% ερώτημα βαρύ", "Ακτινίδιο είναι βαρύ."]),
])

conformance("Logiczny Polski: a .le language declaration selects syntax, references and answers", [
  spec("LE-SPEC.2, LE-SPEC.15"),
  args("program.le"),
  file("program.le", [
    "językiem docelowym jest: prolog.",
    "szablony są: *pewien owoc* waży *pewna waga*. *pewien owoc* jest ciężki.",
    "baza wiedzy test zawiera:",
    "pewien owoc jest ciężki jeżeli ten owoc waży pewna waga i ta waga > 2.",
    "Kiwi waży 2,5.",
    "Limonka waży 1,5.",
    "zapytanie ciężki jest: który owoc jest ciężki.",
  ]),
  stderr("empty"),
  stdout(["% zapytanie ciężki", "Kiwi jest ciężki."]),
])
