// LE-SPEC 7. Negation. Negation.

conformance("LE: a local variable under negation ranges over every possible value", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a parcel* is waiting, *a parcel* reached *a place*, *a parcel* is undelivered.",
    "the knowledge base demo includes:",
    "a parcel is undelivered if the parcel is waiting and it is not the case that the parcel reached a place.",
    "box is waiting.",
    "crate is waiting.",
    "box reached depot.",
    "query q is: which parcel is undelivered.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "crate is undelivered.",
  ]),
])

conformance("LE: an open negated variable is existential", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is free.",
    "the knowledge base demo includes:",
    "a bird is free if it is not the case that the bird nests.",
    "wren nests.",
    "query q is: which bird is free.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
  ]),
])

conformance("LE: a bound negated variable tests that value", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is free.",
    "the knowledge base demo includes:",
    "a bird is free if it is not the case that the bird nests.",
    "wren nests.",
    "query q is: tern is free.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern is free.",
  ]),
])

conformance("LE: acyclic data can pass through a recursive negation", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a bird* settles, *a bird* watches *a rival*.",
    "the knowledge base demo includes:",
    "a bird settles if the bird watches a rival and it is not the case that the rival settles.",
    "tern watches gull.",
    "gull watches wren.",
    "query q is: which bird settles.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "gull settles.",
  ]),
])

conformance("LE: source-scoped proof excludes unsourced and inadmissible scenario facts", [
  spec("LE-SPEC.7"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a claim* is accepted, *a claim* is reported.",
    "the knowledge base demo includes:",
    "a claim is accepted if the claim is reported according to verified.",
    "field log is admissible under verified.",
    "claim1 is reported.",
    "scenario check is:",
    "    claim2 is reported, according to field log.",
    "    claim3 is reported, according to draft.",
    "    claim4 is reported.",
    "query q is: which claim is accepted.",
  ]),
  stderr("empty"),
  stdout([
    "% query q with scenario check",
    "claim1 is accepted.",
    "claim2 is accepted.",
  ]),
])

conformance("LE: a sentence that follows from every alternative is certain, and an open one has a case without it", [
  spec("LE-SPEC.7.1"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a car* is a vehicle. *a car* is green. *a car* is blue. *a car* is beautiful.",
    "the knowledge base beetle includes:",
    "beetle is a vehicle.",
    "a car is green or the car is blue if the car is a vehicle.",
    "a car is beautiful if the car is green or the car is blue.",
    "query sure is: it is certain that which car is beautiful.",
    "query open is: it is open whether which car is green, as in which case.",
    "query closed is: it is open whether beetle is beautiful.",
  ]),
  stderr("empty"),
  stdout([
    "% query sure",
    "it is certain that beetle is beautiful.",
    "",
    "% query open",
    "it is open whether beetle is green, as in [beetle is beautiful, beetle is blue, it is never the case that beetle is green].",
    "",
    "% query closed",
    "% no answers",
  ]),
])

conformance("LE: a sentence that is never the case rules out what leads to it", [
  spec("LE-SPEC.7.1"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a car* is a vehicle. *a car* is green. *a car* is blue. *a car* is beautiful.",
    "the knowledge base beetle includes:",
    "beetle is a vehicle.",
    "a car is green or the car is blue if the car is a vehicle.",
    "a car is beautiful if the car is blue.",
    "it is never the case that beetle is beautiful.",
    "query q is: it is certain that which car is green and it is never the case that the car is blue.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "it is certain that beetle is green and it is never the case that beetle is blue.",
  ]),
])

conformance("LE: a query about a sentence that a case decides says certain or open", [
  spec("LE-SPEC.7.1"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a car* is a vehicle. *a car* is green. *a car* is blue. *a car* is beautiful.",
    "the knowledge base beetle includes:",
    "beetle is a vehicle.",
    "a car is green or the car is blue if the car is a vehicle.",
    "query q is: beetle is green.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: a Dutch document reasons by cases in Dutch", [
  spec("LE-SPEC.7.1"),
  args("program.le"),
  file("program.le", [
    "de doeltaal is: prolog.",
    "de sjablonen zijn: *een ding* is een auto. *een ding* is groen. *een ding* is blauw.",
    "de kennisbank k bevat:",
    "de Kever is een auto.",
    "een ding X is groen of X is blauw als X een auto is.",
    "het is nooit zo dat de Kever blauw is.",
    "vraag q is: het staat vast dat welk ding groen is.",
    "vraag r is: het is open of welk ding blauw is, zoals in welk geval.",
  ]),
  stderr("empty"),
  stdout([
    "% vraag q",
    "het staat vast dat de Kever groen is.",
    "",
    "% vraag r",
    "het is open of de Kever blauw is, zoals in [de Kever is groen, het is nooit zo dat de Kever blauw is].",
  ]),
])
