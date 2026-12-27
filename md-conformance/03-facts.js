// MD-SPEC 3. Facts.

conformance("MD: names and quoted strings", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| \"Bob, Jr\" |",
    "| Ted |",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| \"Bob, Jr\" |", "| Ted |"]),
])

conformance("MD: duplicate labels", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| X | X |",
    "| --- | --- |",
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: row too wide", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
    "| Carol | D |",
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: missing separator", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| Bob |",
    "| Alice |",
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: no variable in a table", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| ?who |",
    "| Alice |",
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: empty table", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "No answers."]),
])

conformance("MD: plain text needs no quotes", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| Blue tit |",
    "| Zoë |",
    "| 17:36 |",
    "## Questions",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(?x)", "", "| x |", "| --- |", "| 17:36 |", "| Blue tit |", "| Zoë |"]),
])

conformance("MD: a run of spaces is one space", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| Blue   tit |",
    "| \"Blue tit\" |",
    "## Questions",
    "- item(Blue  tit)",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(Blue  tit)", "", "Yes.", "", "### item(?x)", "", "| x |", "| --- |", "| Blue tit |"]),
])

conformance("MD: the address of a link names the thing", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### likes",
    "| C0 | C1 |",
    "| --- | --- |",
    "| [Ada](https://example.org/a) | Tea |",
    "### lives",
    "| C0 | C1 |",
    "| --- | --- |",
    "| [A. Lovelace](https://example.org/a) | London |",
    "## Rules",
    "### both(?who, ?drink, ?town)",
    "- likes(?who, ?drink)",
    "- lives(?who, ?town)",
    "## Questions",
    "- both(?who, ?drink, ?town)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### both(?who, ?drink, ?town)", "", "| who | drink | town |", "| --- | --- | --- |", "| [Ada](https://example.org/a) | Tea | London |"]),
])

conformance("MD: a link differs from its label and address as text", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| [Ada](https://example.org/a) |",
    "## Questions",
    "- item(Ada)",
    "- item(\"https://example.org/a\")",
    "- item(<https://example.org/a>)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(Ada)", "", "No.", "", "### item(\"https://example.org/a\")", "", "No.", "", "### item(<https://example.org/a>)", "", "Yes."]),
])

conformance("MD: decimals are numbers apart from integers and text", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| 2.50 |",
    "| 25e-1 |",
    "| 2 |",
    "| 2.0 |",
    "| \"2.0\" |",
    "## Questions",
    "- item(2.5)",
    "- item(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(2.5)", "", "Yes.", "", "### item(?x)", "", "| x |", "| --- |", "| 2.0 |", "| 2 |", "| 2.5 |", "| \"2.0\" |"]),
])

conformance("MD: a decimal comma needs quotes", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| 3,5 |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a bare address is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| https://example.org/a |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: emphasis in a value is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| **Ada** |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a link to another scheme is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| [Ada](javascript:alert) |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a missing comma before a variable is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| Ada ?x |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a local link names one thing in its file", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### box",
    "| C0 | C1 |",
    "| --- | --- |",
    "| [red box](#b1) | Pen |",
    "| [the box](#b1) | Ink |",
    "| [red box](#b2) | Cap |",
    "## Questions",
    "- box([it](#b1), ?what)",
    "- box(\"#b1\", ?what)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### box([it](#b1), ?what)", "", "| what |", "| --- |", "| Ink |", "| Pen |", "", "### box(\"#b1\", ?what)", "", "No answers."]),
])

conformance("MD: a local name in two files names two things", [
  spec("MD-SPEC.3"),
  args("p0.md p1.md"),
  file("p0.md", [
    "## Facts",
    "### left",
    "| C0 |",
    "| --- |",
    "| [box](#b) |",
    "## Questions",
    "- both(?x)",
    "- left(?x)",
    "- right(?x)",
  ]),
  file("p1.md", [
    "## Facts",
    "### right",
    "| C0 |",
    "| --- |",
    "| [box](#b) |",
    "## Rules",
    "### both(?x)",
    "- left(?x)",
    "- right(?x)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### both(?x)", "", "No answers.", "", "### left(?x)", "", "| x |", "| --- |", "| [box](p0.md#b) |", "", "### right(?x)", "", "| x |", "| --- |", "| [box](p1.md#b) |"]),
])

conformance("MD: an empty local name is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| [box](#) |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a link into another file is refused", [
  spec("MD-SPEC.3"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| [box](p1.md#b) |",
    "## Questions",
    "- item(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
