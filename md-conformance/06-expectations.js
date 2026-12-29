// MD-SPEC 6. Expectations.

conformance("MD: presence and absence", [
  spec("MD-SPEC.6"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(Bob)",
    "- member(Alice)",
    "## Questions",
    "- member(?who)",
    "## Expectations",
    "- [x] member(Alice)",
    "- [ ] member(Eve)",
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

conformance("MD: unexpected presence", [
  spec("MD-SPEC.6"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(Bob)",
    "- member(Alice)",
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
    "- member(Bob)",
    "- member(Alice)",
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
    "- member(Bob)",
    "- member(Alice)",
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
    "- member(Bob)",
    "- member(Alice)",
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
    "- item([Ada](https://example.org/a))",
    "## Questions",
    "- item(?x)",
    "## Expectations",
    "- [x] item([her](https://example.org/a))",
    "- [ ] item(Ada)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### item(?x)",
    "",
    "- item([Ada])",
    "",
    "[Ada]: https://example.org/a",
  ]),
])

conformance("MD: expectations about every case", [
  spec("MD-SPEC.6"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- car(beetle)",
    "## Rules",
    "### green(?c) or blue(?c)",
    "- car(?c)",
    "### seen(?c)",
    "- green(?c)",
    "### seen(?c)",
    "- blue(?c)",
    "## Questions",
    "- certain seen(beetle)",
    "## Expectations",
    "- [x] certain seen(beetle)",
    "- [ ] certain green(beetle)",
    "- [x] open green(beetle)",
    "- [ ] open seen(beetle)",
  ]),
  stderr("empty"),
  stdout(["## Answers", "", "### certain seen(beetle)", "", "Yes."]),
])

conformance("MD: an expected certainty that is open fails", [
  spec("MD-SPEC.6"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- car(beetle)",
    "## Rules",
    "### green(?c) or blue(?c)",
    "- car(?c)",
    "## Questions",
    "- open green(beetle)",
    "## Expectations",
    "- [x] certain green(beetle)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])
