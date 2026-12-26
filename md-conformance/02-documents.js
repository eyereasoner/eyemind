// MD-SPEC 2. Documents.

conformance("MD: prose comments and fences", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "# People",
    "Text.",
    "<!--",
    "## Questions",
    "- member(?who)",
    "-->",
    "~~~md",
    "## Questions",
    "- member(?who)",
    "~~~",
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
    "## Questions",
    "- member(?who)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| Alice |", "| Bob |"]),
])

conformance("MD: files form one program", [
  spec("MD-SPEC.2"),
  args("p0.md p1.md"),
  file("p0.md", [
    "## Questions",
    "- member(?who)",
  ]),
  file("p1.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| Alice |", "| Bob |"]),
])

conformance("MD: a question is required", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: an unclosed fence", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### member",
    "| Name |",
    "| --- |",
    "| Bob |",
    "| Alice |",
    "## Questions",
    "- member(?who)",
    "",
    "```",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a question needs a relation", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
