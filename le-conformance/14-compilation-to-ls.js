// LE-SPEC 14. Compilation to LS. Compilation to LS: recursion, fixpoints and tabling.

conformance("LE: positive recursion reaches a fixpoint through a cycle", [
  spec("LE-SPEC.14"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a station* links to *a destination*, *a station* reaches *a destination*.",
    "the knowledge base demo includes:",
    "a station reaches a destination if the station links to the destination.",
    "a station reaches a destination if the station links to a next station and the next station reaches the destination.",
    "alpha links to beta.",
    "beta links to alpha.",
    "beta links to gamma.",
    "query q is: alpha reaches gamma.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "alpha reaches gamma.",
  ]),
])

conformance("LE: call-dependent recursion counts down", [
  spec("LE-SPEC.14"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a number* can count down.",
    "the knowledge base demo includes:",
    "0 can count down.",
    "a number N can count down if N > 0 and M = N - 1 and M can count down.",
    "query q is: 3 can count down.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "3 can count down.",
  ]),
])

conformance("LE: tabling ends a left-recursive rule on a cyclic graph", [
  spec("LE-SPEC.14"),
  args("--tabling program.le"),
  file("program.le", [
    "the templates are:",
    "  *a place* connects to *an other place* at *a cost*.",
    "  *a place* reaches *an other place* at *a cost*.",
    "the knowledge base routes includes:",
    "  amsterdam connects to brussels at 2.",
    "  brussels connects to paris at 3.",
    "  paris connects to amsterdam at 4.",
    "  brussels connects to amsterdam at 2.",
    "  a place reaches an other place at a cost",
    "    if the place connects to the other place at the cost.",
    "  a place reaches an other place at a cost",
    "    if the place reaches a third place at an earlier cost",
    "    and the third place connects to the other place at a step cost",
    "    and the cost = the earlier cost + the step cost",
    "    and the cost =< 12.",
    "query paris is:",
    "  amsterdam reaches paris at which cost.",
  ]),
  stderr("empty"),
  stdout([
    "% query paris",
    "amsterdam reaches paris at 5.",
    "amsterdam reaches paris at 9.",
  ]),
])

conformance("LE: eyemind output writes the answer relation and its query variables", [
  spec("LE-SPEC.14, LE-SPEC.15"),
  args("--to eyemind program.le"),
  file("program.le", [
    "the templates are: *a bird* migrates.",
    "the knowledge base demo includes: tern migrates.",
    "query q is: which bird migrates.",
  ]),
  stderr("empty"),
  stdout([
    "// Answers: each instance of a query() that holds.",
    "struct('le:answer', 'q', 'tern')",
  ]),
])
