// MD-SPEC 5. Answers.

conformance("MD: sorted distinct rows", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(Bob)",
    "- member(Alice)",
    "- member(Bob)",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### member(?who)",
    "",
    "- member(Alice)",
    "- member(Bob)",
  ]),
])

conformance("MD: ground questions", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(Bob)",
    "- member(Alice)",
    "## Questions",
    "- member(Alice)",
    "- member(Eve)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(Alice)", "", "Yes.", "", "### member(Eve)", "", "No."]),
])

conformance("MD: a repeated variable", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- same(A, A)",
    "- same(A, B)",
    "## Questions",
    "- same(?x, ?x)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### same(?x, ?x)",
    "",
    "- same(A, A)",
  ]),
])

conformance("MD: numeric sorting", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(10)",
    "- member(2)",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### member(?who)",
    "",
    "- member(2)",
    "- member(10)",
  ]),
])

conformance("MD: quotes where a string would read differently", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- item(\"16\")",
    "- item(\"a  b\")",
    "- item(\"Ghent, Belgium\")",
    "- item(Ghent)",
    "## Questions",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### item(?x)",
    "",
    "- item(\"16\")",
    "- item(Ghent)",
    "- item(\"Ghent, Belgium\")",
    "- item(\"a  b\")",
  ]),
])

conformance("MD: a link without a label and quoted link syntax", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- item(<https://example.org/a>)",
    "- item(\"[x](https://example.org/a)\")",
    "## Questions",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### item(?x)",
    "",
    "- item(\"\\[x\\](https://example.org/a)\")",
    "- item(<https://example.org/a>)",
  ]),
])

conformance("MD: text that looks like an introduced thing stays apart", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- person(\"*p 1*\")",
    "## Rules",
    "### has(?x, ?p) if",
    "- person(?x)",
    "- some ?p",
    "## Questions",
    "- has(?x, ?p)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### has(?x, ?p)",
    "",
    "- has(\"\\*p 1\\*\", *p 1*)",
  ]),
])

conformance("MD: a label of two things keeps its links", [
  spec("MD-SPEC.5"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a([Ann](https://example.org/1), [Bo](https://example.org/3))",
    "- a([ann](https://example.org/2), [Bo](https://example.org/3))",
    "## Questions",
    "- a(?x, ?y)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### a(?x, ?y)",
    "",
    "- a([Ann](https://example.org/1), [Bo])",
    "- a([ann](https://example.org/2), [Bo])",
    "",
    "[Bo]: https://example.org/3",
  ]),
])

conformance("MD: a link that would read as a checked box stays whole", [
  spec("MD-SPEC.5"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a([x](https://example.org/1), [X y](https://example.org/2))",
    "## Questions",
    "- a(?x, ?y)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### a(?x, ?y)",
    "",
    "- a([x](https://example.org/1), [X y])",
    "",
    "[X y]: https://example.org/2",
  ]),
])

conformance("MD: the answer to each message has its own definitions", [
  spec("MD-SPEC.5"),
  args("--stream-messages p.md m.trig"),
  file("p.md", [
    "## Data",
    "- a(?x, ?y) is <https://example.org/a>",
    "## Questions",
    "- a(?x, ?y)",
    "",
    "[Ann]: https://example.org/ann",
  ]),
  file("m.trig", [
    "VERSION \"1.2-messages\"",
    "<https://example.org/ann> <https://example.org/a> 1 .",
    "MESSAGE",
    "<https://example.org/ann> <https://example.org/a> 2 .",
  ]),
  stderr("empty"),
  stdout([
    "# Message 1",
    "",
    "## Answers",
    "",
    "### a(?x, ?y)",
    "",
    "- a([Ann], 1)",
    "",
    "[Ann]: https://example.org/ann",
    "",
    "# Message 2",
    "",
    "## Answers",
    "",
    "### a(?x, ?y)",
    "",
    "- a([Ann], 2)",
    "",
    "[Ann]: https://example.org/ann",
  ]),
])
