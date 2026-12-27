// MD-SPEC 6. Expectations.

conformance("MD: presence and absence", [
  spec("MD-SPEC.6"),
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
    "## Expectations",
    "- [x] member(Alice)",
    "- [ ] member(Eve)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### member(?who)", "", "| who |", "| --- |", "| Alice |", "| Bob |"]),
])

conformance("MD: unexpected presence", [
  spec("MD-SPEC.6"),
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
    "## Expectations",
    "- [ ] member(Alice)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: unexpected absence", [
  spec("MD-SPEC.6"),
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
    "## Expectations",
    "- [X] member(Eve)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: ground checks only", [
  spec("MD-SPEC.6"),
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
    "## Expectations",
    "- [x] member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a box is required", [
  spec("MD-SPEC.6"),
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
    "## Expectations",
    "- member(Bob)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a link in an expectation", [
  spec("MD-SPEC.6"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### item",
    "| C0 |",
    "| --- |",
    "| [Ada](https://example.org/a) |",
    "## Questions",
    "- item(?x)",
    "## Expectations",
    "- [x] item([her](https://example.org/a))",
    "- [ ] item(Ada)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### item(?x)", "", "| x |", "| --- |", "| [Ada](https://example.org/a) |"]),
])
