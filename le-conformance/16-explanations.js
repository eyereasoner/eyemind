// LE-SPEC 16. Explanations. Explanations of answers from their checked proofs.

conformance("LE: an explanation follows each relation back to its premises", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  file("program.le", [
    "the templates are: *a bird* has feathers, *a bird* is winged, *a bird* migrates.",
    "the knowledge base demo includes:",
    "tern has feathers.",
    "a bird is winged if the bird has feathers.",
    "a bird migrates if the bird is winged.",
    "query q is: which bird migrates.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern migrates",
    "    because tern is winged",
    "        because tern has feathers.",
  ]),
])

conformance("LE: an explanation displays the negated condition", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  file("program.le", [
    "the templates are: *a bird* nests, *a bird* is tagged, *a bird* is unmarked.",
    "the knowledge base demo includes:",
    "tern nests.",
    "a bird is unmarked if the bird nests and it is not the case that the bird is tagged.",
    "query q is: which bird is unmarked.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "tern is unmarked",
    "    because tern nests",
    "    and it is not the case that tern is tagged.",
  ]),
])

conformance("LE: an explanation preserves a grouped divisor", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes: the result is a number N if N = 12 / (2 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 2",
    "    because 2 = 12 / (2 + 4).",
  ]),
])

conformance("LE: an unanswered query has no explanation", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "query q is: which bird migrates.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
  ]),
])

conformance("LE: answers resting on assumptions cannot be explained", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  exit(1),
  file("program.le", [
    "the templates are: the lamp is on; assumable.",
    "query q is: the lamp is on.",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("LE: flip queries cannot be explained", [
  spec("LE-SPEC.16"),
  args("--explain program.le"),
  exit(1),
  file("program.le", [
    "the templates are: *a bird* nests; judged.",
    "scenario field is: tern is a bird.",
    "query q is: which minimal change to the scenario makes it the case that tern nests.",
  ]),
  stderr("nonempty"),
  stdout([]),
])
