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
    "- member(Bob)",
    "- member(Alice)",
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

conformance("MD: text after a comment in a section", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "<!-- new --> - member(Bob)",
    "- member(Alice)",
    "## Questions",
    "- member(?who)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: comments on a line and text after one outside the sections", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "<!-- a --> Welcome.",
    "## Facts",
    "<!-- - member(Bob) --> <!-- b -->",
    "- member(Alice)",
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
  ]),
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
    "- member(Bob)",
    "- member(Alice)",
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

conformance("MD: a question is required", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- member(Bob)",
    "- member(Alice)",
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
    "- member(Bob)",
    "- member(Alice)",
    "",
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

conformance("MD: a numbered condition is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "1. ?x = ?y",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a bullet without a space is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "-?x = ?y",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: an indented bullet is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "    - ?x = ?y",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: text directly after a bullet is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y * 2",
    "  / 2",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: an indented line directly after a bullet is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y * 2",
    "      / 2",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a table of facts is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "### n",
    "| A | B |",
    "| --- | --- |",
    "| 1 | 2 |",
    "## Questions",
    "- n(?x, ?y)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: an indented fact is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "    - n(3, 4)",
    "## Questions",
    "- n(?x, ?y)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a table among rules is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "",
    "| 1 | 2 |",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a singular title is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rule",
    "### r(?x)",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a title in lower case is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## facts",
    "### n",
    "| C0 | C1 |",
    "| --- | --- |",
    "| 1 | 2 |",
    "| 2 | 2 |",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "## Questions",
    "- r(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a title at another level is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "# Facts",
    "### n",
    "| C0 |",
    "| --- |",
    "| 1 |",
    "## Questions",
    "- n(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a misspelt title is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "## Questions",
    "- r(?x)",
    "## Expecations",
    "- [x] r(9)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: an underlined title is refused", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "## Questions",
    "- r(?x)",
    "",
    "Expectations",
    "---",
    "",
    "- [x] r(9)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: emphasis, rulers and separate paragraphs are prose", [
  spec("MD-SPEC.2"),
  args("p0.md"),
  file("p0.md", [
    "# Factory",
    "",
    "## Facts",
    "- n(1, 2)",
    "- n(2, 2)",
    "",
    "## Rules",
    "### r(?x) if",
    "- n(?x, ?y)",
    "- ?x = ?y",
    "",
    "*Note* that `a | b` is code.",
    "",
    "---",
    "",
    "**2** remains.",
    "",
    "## Ruler",
    "",
    "1. This list is outside a logical section.",
    "## Questions",
    "- r(?x)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### r(?x)",
    "",
    "- r(2)",
  ]),
])

conformance("MD: a denial under Questions is a misplaced rule", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- broke(Noor)",
    "## Questions",
    "- broke(?who)",
    "### never broke(Sam)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a rule head under Expectations is misplaced", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a(1)",
    "## Questions",
    "- a(?x)",
    "## Expectations",
    "- [x] a(1)",
    "### b(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: alternatives under Facts are a misplaced rule", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a(1)",
    "### broke(Noor) or broke(Sam)",
    "## Questions",
    "- a(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a comparison of an unknown amount under Facts is a misplaced rule", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a(1)",
    "### price(switch) <= 12",
    "## Questions",
    "- a(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: a rule head at level four", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "- a(1)",
    "## Rules",
    "### b(?x) if",
    "- a(?x)",
    "#### never b(2)",
    "## Questions",
    "- b(?x)",
  ]),
  exit(1),
  stderr("nonempty"),
  stdout([]),
])

conformance("MD: headings of copied answers and other titles stay prose", [
  spec("MD-SPEC.2"),
  args("p.md"),
  file("p.md", [
    "## Facts",
    "### a(?x)",
    "- a(1)",
    "### Loans (2027)",
    "## Questions",
    "### What we ask",
    "- a(?x)",
  ]),
  stderr("empty"),
  stdout([
    "## Answers",
    "",
    "### a(?x)",
    "",
    "- a(1)",
  ]),
])
