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
