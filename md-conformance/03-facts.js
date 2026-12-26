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
