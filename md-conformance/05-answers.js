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
