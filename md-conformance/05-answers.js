// MD-SPEC 5. Answers.

conformance("MD: sorted distinct rows", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
    "| Bob |",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| Alice |", "| Bob |"]),
])

conformance("MD: ground questions", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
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
    "### same",
    "| X | Y |",
    "| --- | --- |",
    "| A | A |",
    "| A | B |",
    "## Questions",
    "- same(?x, ?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### same(?x, ?x)", "", "| x |", "| --- |", "| A |"]),
])

conformance("MD: numeric sorting", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| 10 |",
    "| 2 |",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| 2 |", "| 10 |"]),
])

conformance("MD: quotes where a string would read differently", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| \"16\" |",
    "| \"a  b\" |",
    "| \"Ghent, Belgium\" |",
    "| Ghent |",
    "## Questions",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(?x)", "", "| x |", "| --- |", "| \"16\" |", "| Ghent |", "| \"Ghent, Belgium\" |", "| \"a  b\" |"]),
])

conformance("MD: a link without a label and quoted link syntax", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| <https://example.org/a> |",
    "| \"[x](https://example.org/a)\" |",
    "## Questions",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(?x)", "", "| x |", "| --- |", "| \"\\[x\\](https://example.org/a)\" |", "| <https://example.org/a> |"]),
])

conformance("MD: text that looks like an introduced thing stays apart", [
  spec("MD-SPEC.5"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### person",
    "| C0 |",
    "| --- |",
    "| \"*p 1*\" |",
    "## Rules",
    "### has(?x, ?p)",
    "- person(?x)",
    "- some ?p",
    "## Questions",
    "- has(?x, ?p)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### has(?x, ?p)", "", "| x | p |", "| --- | --- |", "| \"\\*p 1\\*\" | *p 1* |"]),
])
