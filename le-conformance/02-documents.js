// LE-SPEC 2. Documents. Documents, sections, target languages and their first sentences.

conformance("LE: section order and the predicates and contract headers", [
  spec("LE-SPEC.2"),
  args("program.le"),
  file("program.le", [
    "query q is: which bird migrates.",
    "the target language is: prolog.",
    "the contract migration states that: swallow migrates.",
    "the predicates are: *a bird* migrates.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "swallow migrates.",
  ]),
])

conformance("LE: comments and multiline sentences", [
  spec("LE-SPEC.2"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* builds *a nest*.",
    "the knowledge base migration includes:",
    "# A whole line of comment.",
    "swallow /* this is not part of the name */ builds",
    "    \"a mud nest\". % trailing comment",
    "query q is: swallow builds which nest.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "swallow builds a mud nest.",
  ]),
])

conformance("LE: relative LE resources contribute definitions only", [
  spec("LE-SPEC.2"),
  args("lib/main.le"),
  file("lib/main.le", [
    "the knowledge base migration includes these resources:",
    "    rules.",
    "query q is: which bird flies.",
  ]),
  file("lib/rules.le", [
    "the templates are: *a bird* flies.",
    "the knowledge base birds includes: wren flies.",
    "scenario excluded is: robin flies.",
    "query excluded is: which bird flies.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "wren flies.",
  ]),
])

conformance("LE: scenario resources contribute their queries and local facts", [
  spec("LE-SPEC.2"),
  args("main.le"),
  file("main.le", [
    "the templates are: *a bird* flies.",
    "the knowledge base migration includes these scenarios:",
    "    observations.",
  ]),
  file("observations.le", [
    "scenario spring is: robin flies.",
    "query q is: which bird flies.",
  ]),
  stderr("empty"),
  stdout([
    "% query q with scenario spring",
    "robin flies.",
  ]),
])

conformance("LE: two LE inputs share templates and rules", [
  spec("LE-SPEC.2"),
  args("templates.le birds.le"),
  file("templates.le", ["the templates are: *a bird* is winged, *a bird* flies."]),
  file("birds.le", [
    "the knowledge base migration includes:",
    "wren is winged.",
    "a bird flies if the bird is winged.",
    "query q is: which bird flies.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "wren flies.",
  ]),
])

conformance("LE: case-insensitive template words", [
  spec("LE-SPEC.2"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "the knowledge base demo includes:",
    "wren MIGRATES.",
    "query q is: which bird migrates.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "wren migrates.",
  ]),
])

conformance("LE: a web address at sentence end is a name", [
  spec("LE-SPEC.2, LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a file* has address *an address*.",
    "the knowledge base demo includes:",
    "map has address https://example.org/a::b.",
    "query q is: map has address which address.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "map has address https://example.org/a::b.",
  ]),
])

conformance("LE: a date with a time is a name", [
  spec("LE-SPEC.2, LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a map* has timestamp *a timestamp*.",
    "the knowledge base demo includes:",
    "map has timestamp 2018-06-29:00:00.",
    "map has timestamp 2018-06-29T10:30:00Z.",
    "query q is: map has timestamp which timestamp.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "map has timestamp 2018-06-29:00:00.",
    "map has timestamp 2018-06-29T10:30:00Z.",
  ]),
])

conformance("LE: reject a sentence with no full stop", [
  spec("LE-SPEC.2"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "the knowledge base migration includes: tern migrates",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: embedded Prolog joins facts defined in a Prolog resource", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: routes.pl.",
    "the templates are: *a site* is reached from *a place*.",
    "the knowledge base demo includes:",
    "a site is reached from a place if prolog route(the place, the site).",
    "query q is: which site is reached from east.",
  ]),
  file("routes.pl", [
    "leg(east, bridge).",
    "leg(bridge, depot).",
    "route(A, B) :- leg(A, X), leg(X, B).",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "depot is reached from east.",
  ]),
])

conformance("LE: a Prolog resource sums with an aggregate and leaves its directives out", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: stock.pl.",
    "the templates are: *a shop* stocks *a number* items.",
    "the knowledge base demo includes:",
    "a shop stocks a number items if prolog total(the shop, the number).",
    "query north is: north stocks which number items.",
    "query south is: south stocks which number items.",
  ]),
  file("stock.pl", [
    ":- dynamic item/3.",
    "item(north, apples, 4).",
    "item(north, pears, 6).",
    "item(south, apples, 3).",
    "total(Shop, N) :- aggregate_all(sum(Q), item(Shop, _, Q), N).",
  ]),
  stderr("empty"),
  stdout([
    "% query north",
    "north stocks 10 items.",
    "",
    "% query south",
    "south stocks 3 items.",
  ]),
])

conformance("LE: a Prolog resource rule computes with is and negates with \\+", [
  spec("LE-SPEC.2, LE-SPEC.8"),
  args("program.le"),
  file("program.le", [
    "the knowledge base demo includes these resources: prices.pl.",
    "the templates are: *an item* is offered at *a number*.",
    "the knowledge base demo includes:",
    "an item is offered at a number if prolog offer(the item, the number).",
    "query q is: which item is offered at which number.",
  ]),
  file("prices.pl", [
    "price(tea, 3).",
    "price(cake, 5).",
    "sold_out(cake).",
    "offer(Item, Total) :- price(Item, P), \\+ sold_out(Item), Total is P * 2 + 1.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tea is offered at 7.",
  ]),
])

conformance("LE: a Prolog resource cannot use fresh/1", [
  spec("LE-SPEC.2"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the knowledge base demo includes these resources: witness.pl.",
    "the templates are: the rule holds.",
    "the knowledge base demo includes: the rule holds.",
  ]),
  file("witness.pl", [
    "voucher(V) :- fresh(V).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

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

conformance("Logisk svenska: a .le language declaration selects syntax, references and answers", [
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

conformance("Logisk dansk: a .le language declaration selects syntax, references and answers", [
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

// Generated by tools/le-conformance-cases.js from LE-SPEC expectations.

conformance("reject missing period on a query", [
  spec("LE-SPEC.2"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* nests.",
    "query q is: tern nests",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("reject text before the first section", [
  spec("LE-SPEC.2"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "tern nests.",
    "the templates are: *a bird* nests.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
