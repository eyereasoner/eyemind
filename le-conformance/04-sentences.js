// LE-SPEC 4. Sentences. Sentences, names, articles and variables.

conformance("LE: quoted punctuation and parenthesized words in names", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* names *a thing*.",
    "the knowledge base demo includes:",
    "branch names Core Statistical Areas (Branch).",
    "clock names \"Ready? Yes.\".",
    "query q is: which code names which thing.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "branch names Core Statistical Areas (Branch).",
    "clock names Ready? Yes..",
  ]),
])

conformance("LE: constants supply values", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* costs *an amount*.",
    "the knowledge base demo includes:",
    "the constants are: the fee is 7.",
    "the knowledge base demo includes: parcel costs the fee.",
    "query q is: parcel costs which amount.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "parcel costs 7.",
  ]),
])

conformance("LE: a definite description without a variable is a name", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* goes to *a place*.",
    "the knowledge base demo includes:",
    "parcel goes to the depot.",
    "query q is: parcel goes to which place.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "parcel goes to the depot.",
  ]),
])

conformance("LE: an introduced ID is reused at both places", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* greets *a bird*, *a bird* greets itself.",
    "the knowledge base demo includes:",
    "wren greets wren.",
    "tern greets gull.",
    "a bird T greets itself if T greets T.",
    "query q is: which bird greets itself.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "wren greets itself.",
  ]),
])

conformance("LE: an explicit variable can carry a rule value", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* covers *a distance* km, *a bird* flies far.",
    "the knowledge base demo includes:",
    "tern covers 90 km.",
    "a bird flies far if the bird covers *a distance* km and the distance > 50.",
    "query q is: which bird flies far.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern flies far.",
  ]),
])

conformance("LE: a lone which is a variable", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* weighs *a number* kg.",
    "the knowledge base demo includes:",
    "parcel weighs 2 kg.",
    "query q is: parcel weighs which kg.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "parcel weighs 2 kg.",
  ]),
])

conformance("LE: reject a sentence with no matching template", [
  spec("LE-SPEC.4"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "query q is: tern swims.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: an indefinite pronoun in a fact states one witness and needs no noun", [
  spec("LE-SPEC.4, LE-SPEC.5"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a person* likes *a thing*.",
    "    *a person* is happy.",
    "the knowledge base demo includes:",
    "someone likes cats.",
    "a person is happy if the person likes cats.",
    "query q is: 42 likes cats.",
    "query w is: who is happy.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
    "",
    "% query w",
    "someone is happy.",
  ]),
])

conformance("LE: an inline not negates a condition, and another person is an other person", [
  spec("LE-SPEC.4, LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are:",
    "    *a person* is a citizen,",
    "    *a person* is a parent of *a person*,",
    "    the contrary is shown for *a person*,",
    "    *a person* is eligible.",
    "the knowledge base demo includes:",
    "a person is eligible",
    "    if the person is a parent of another person",
    "    and the other person is not a citizen",
    "    and the contrary is not shown for the person.",
    "Ann is a parent of Bob.",
    "Cy is a parent of Dee.",
    "Dee is a citizen.",
    "Eve is a parent of Fay.",
    "the contrary is shown for Eve.",
    "query q is: which person is eligible.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "Ann is eligible.",
  ]),
])

conformance("LE: explicit variables are values of comparisons, formulas and built-in templates", [
  spec("LE-SPEC.4, LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* weighs *a number*, *a box* is heavy, *a box* is light.",
    "the knowledge base demo includes:",
    "alpha weighs 4.",
    "beta weighs 5.",
    "*a box* is heavy if *the box* weighs *a weight* and *the weight* * 2 > *the weight* + 4.",
    "*a box* is light if *the box* weighs *a weight* and *the weight* is less than 5.",
    "query heavy is: which box is heavy.",
    "query light is: which box is light.",
  ]),
  stderr("empty"),
  stdout([
    "% query heavy",
    "beta is heavy.",
    "",
    "% query light",
    "alpha is light.",
  ]),
])

// Generated by tools/le-conformance-cases.js from LE-SPEC expectations.

conformance("term in a template place: robin", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes robin.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes robin."]),
])

conformance("term in a template place: North Wing", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes North Wing.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes North Wing."]),
])

conformance("term in a template place: São Paulo", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes São Paulo.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes São Paulo."]),
])

conformance("term in a template place: Niño", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Niño.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Niño."]),
])

conformance("term in a template place: Côte d’Azur", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Côte d’Azur.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Côte d’Azur."]),
])

conformance("term in a template place: Łódź", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Łódź.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Łódź."]),
])

conformance("term in a template place: Κρήτη", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Κρήτη.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Κρήτη."]),
])

conformance("term in a template place: JE-201", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes JE-201.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes JE-201."]),
])

conformance("term in a template place: route_7", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes route_7.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes route_7."]),
])

conformance("term in a template place: GST", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes GST.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes GST."]),
])

conformance("term in a template place: UK", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes UK.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes UK."]),
])

conformance("term in a template place: the UK", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes the UK.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes the UK."]),
])

conformance("term in a template place: the north gate", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes the north gate.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes the north gate."]),
])

conformance("term in a template place: the depot", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes the depot.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes the depot."]),
])

conformance("term in a template place: \"line, branch\"", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes \"line, branch\".",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes line, branch."]),
])

conformance("term in a template place: \"a place\"", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes \"a place\".",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes a place."]),
])

conformance("term in a template place: \"Q1\"", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes \"Q1\".",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Q1."]),
])

conformance("term in a template place: \"North: annex\"", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes \"North: annex\".",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes North: annex."]),
])

conformance("term in a template place: 'the front gate'", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 'the front gate'.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes the front gate."]),
])

conformance("term in a template place: Core Statistical Areas (Branch)", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Core Statistical Areas (Branch).",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Core Statistical Areas (Branch)."]),
])

conformance("term in a template place: Campus (North Wing)", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes Campus (North Wing).",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes Campus (North Wing)."]),
])

conformance("term in a template place: https://example.org/a::b", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes https://example.org/a::b.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes https://example.org/a::b."]),
])

conformance("term in a template place: https://example.org/map?layer=roads", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes https://example.org/map?layer=roads.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes https://example.org/map?layer=roads."]),
])

conformance("term in a template place: https://example.org/a/b%20c", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes https://example.org/a/b%20c.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes https://example.org/a/b%20c."]),
])

conformance("term in a template place: 2018-06-29:00:00", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 2018-06-29:00:00.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 2018-06-29:00:00."]),
])

conformance("term in a template place: 2024-02-29T23:59:59Z", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 2024-02-29T23:59:59Z.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 2024-02-29T23:59:59Z."]),
])

conformance("term in a template place: 2021-10-09", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 2021-10-09.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 2021-10-09."]),
])

conformance("term in a template place: 1,234,567", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 1,234,567.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 1234567."]),
])

conformance("term in a template place: -42", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes -42.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes -42."]),
])

conformance("term in a template place: 1.25", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 1.25.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 1.25."]),
])

conformance("term in a template place: 0.0", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes 0.0.",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes 0.0."]),
])

conformance("term in a template place: [east, west]", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes [east, west].",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes [east, west]."]),
])

conformance("term in a template place: [[room, hall], []]", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a code* denotes *a value*.",
    "the knowledge base test includes:",
    "mark denotes [[room, hall], []].",
    "query q is: mark denotes which value.",
  ]),
  stderr("empty"),
  stdout(["% query q","mark denotes [[room, hall], []]."]),
])

conformance("variable sharing: a bird / the bird", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "a bird is settled if the bird perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: an animal / the animal", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "an animal is settled if the animal perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: some bird / the bird", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "some bird is settled if the bird perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: a royal blue bird / the royal blue bird", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "a royal blue bird is settled if the royal blue bird perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: a bird T1 / T1", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "a bird T1 is settled if T1 perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: a bird BIRD / BIRD", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "a bird BIRD is settled if BIRD perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: T1 / T1", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "T1 is settled if T1 perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: *a bird* / the bird", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "*a bird* is settled if the bird perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("variable sharing: *an animal* / *an animal*", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* perches on *a place*, *a bird* is settled.",
    "the knowledge base test includes:",
    "tern perches on ledge.",
    "*an animal* is settled if *an animal* perches on ledge.",
    "query q is: which bird is settled.",
  ]),
  stderr("empty"),
  stdout(["% query q","tern is settled."]),
])

conformance("lone question word: which", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: the marker is *a name*.",
    "the knowledge base test includes:",
    "the marker is landing.",
    "query q is: the marker is which.",
  ]),
  stderr("empty"),
  stdout(["% query q","the marker is landing."]),
])

conformance("lone question word: what", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: the marker is *a name*.",
    "the knowledge base test includes:",
    "the marker is landing.",
    "query q is: the marker is what.",
  ]),
  stderr("empty"),
  stdout(["% query q","the marker is landing."]),
])

conformance("lone question word: who", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: the marker is *a name*.",
    "the knowledge base test includes:",
    "the marker is landing.",
    "query q is: the marker is who.",
  ]),
  stderr("empty"),
  stdout(["% query q","the marker is landing."]),
])

conformance("lone question word: when", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: the marker is *a name*.",
    "the knowledge base test includes:",
    "the marker is landing.",
    "query q is: the marker is when.",
  ]),
  stderr("empty"),
  stdout(["% query q","the marker is landing."]),
])

conformance("lone question word: where", [
  spec("LE-SPEC.4"),
  args("program.le"),
  file("program.le", [
    "the templates are: the marker is *a name*.",
    "the knowledge base test includes:",
    "the marker is landing.",
    "query q is: the marker is where.",
  ]),
  stderr("empty"),
  stdout(["% query q","the marker is landing."]),
])

conformance("reject missing declaration", [
  spec("LE-SPEC.4"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* nests.",
    "query q is: tern swims.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("reject broken list brackets", [
  spec("LE-SPEC.4"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bag* contains *a list*.",
    "query q is: bag contains [bread, cheese.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
