// LE-SPEC 9. Arithmetic, Comparisons and Built-in Templates. Arithmetic, comparisons, built-in templates, functions and the calendar.

conformance("LE: a formula waits for a later condition to bind its terms", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", ["the templates are: *a thing* costs *an amount*. *a thing* has total *an amount*.", "the knowledge base demo includes:", "tea costs 3.", "a thing has total a total if the total = an amount + 1 and the thing costs the amount.", "query q is: which thing has total which amount."]),
  stderr("empty"),
  stdout(["% query q", "tea has total 4."]),
])

conformance("LE: decimal arithmetic waits for a later condition to bind its terms", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", ["the templates are: *a thing* costs *an amount*. *a thing* has total *an amount*.", "the knowledge base demo includes:", "tea costs 3.5.", "a thing has total a total if the total = an amount + 1.25 and the thing costs the amount.", "query q is: which thing has total which amount."]),
  stderr("empty"),
  stdout(["% query q", "tea has total 4.75."]),
])

conformance("LE: a comparison waits for a later condition to bind its terms", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", ["the templates are: *a thing* costs *an amount*. *a thing* is dear.", "the knowledge base demo includes:", "tea costs 3.", "cake costs 7.", "a thing is dear if an amount > 5 and the thing costs the amount.", "query q is: which thing is dear."]),
  stderr("empty"),
  stdout(["% query q", "cake is dear."]),
])

conformance("LE: multiplication binds more tightly than addition", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = 2 + 3 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 14.",
  ]),
])

conformance("LE: parentheses change the order of operations", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = (2 + 3) * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 20.",
  ]),
])

conformance("LE: equal-precedence subtraction evaluates left to right", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = 20 - 8 - 3.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 9.",
  ]),
])

conformance("LE: whole quotients are integers", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = 18 / 6.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 3.",
  ]),
])

conformance("LE: non-whole quotients are floats", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = 7 / 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 3.5.",
  ]),
])

conformance("LE: floor division of a negative dividend rounds downward", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = (0 - 7) // 3.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is -3.",
  ]),
])

conformance("LE: the remainder has the sign of the divisor", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = (0 - 7) mod 3.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 2.",
  ]),
])

conformance("LE: thousands separators do not affect exact integers", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = 9,007,199,254,740,992 + 1.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 9007199254740993.",
  ]),
])

conformance("LE: a unary minus applies to the parenthesized formula", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = -(2 + 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is -5.",
  ]),
])

conformance("LE: built-in arithmetic functions compose", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = round(sqrt(82)) + ceiling(1.2) + floor(2.9) + truncate(2.9) + abs(-4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "the result is 19.",
  ]),
])

conformance("LE: arithmetic comparisons compare numbers from both formulas", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a box* weighs *a number*, *a box* is heavy.",
    "the knowledge base demo includes:",
    "alpha weighs 4.",
    "beta weighs 5.",
    "a box is heavy if the box weighs a number W and W * 2 > 7 + 1.",
    "query q is: which box is heavy.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "beta is heavy.",
  ]),
])

conformance("LE: a formula over a name fails", [
  spec("LE-SPEC.9, LE-SPEC.17"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base demo includes:",
    "the result is a number N if N = barrel + 1.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
  ]),
])

conformance("LE: term equality distinguishes an integer and a float", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: equal numbers.",
    "the knowledge base demo includes:",
    "equal numbers if 2 = 2.0.",
    "query q is: equal numbers.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "% no answers",
  ]),
])

conformance("LE: arithmetic equality compares integer and float values", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: equal numbers.",
    "the knowledge base demo includes:",
    "equal numbers if 1 + 1 = 1.0 + 1.0.",
    "query q is: equal numbers.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "equal numbers.",
  ]),
])

conformance("LE: dates compare chronologically across a leap day", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: *a date* is on record, *a date* is late.",
    "the knowledge base demo includes:",
    "a date is late if the date is on record and the date is after 2024-02-29.",
    "2024-03-01 is on record.",
    "2024-02-29 is on record.",
    "2024-02-28 is on record.",
    "query q is: which date is late.",
  ]),
  stderr("empty"),
  stdout([
    "% query q",
    "2024-03-01 is late.",
  ]),
])

conformance("LE: date addition and subtraction both traverse a leap day", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: a date test.",
    "query add is: which date is 2 days after 2024-02-28.",
    "query count is: 2024-03-01 is which number days after 2024-02-28.",
    "query subtract is: 2024-03-01 is 2 days after which date.",
  ]),
  stderr("empty"),
  stdout([
    "% query add",
    "2024-03-01 is 2 days after 2024-02-28.",
    "",
    "% query count",
    "2024-03-01 is 2 days after 2024-02-28.",
    "",
    "% query subtract",
    "2024-03-01 is 2 days after 2024-02-28.",
  ]),
])

conformance("LE: minimum and maximum are built-in conditions", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: a number test.",
    "query low is: the minimum of 7 and 3 is which number.",
    "query high is: the maximum of 7 and 3 is which number.",
  ]),
  stderr("empty"),
  stdout([
    "% query low",
    "the minimum of 7 and 3 is 3.",
    "",
    "% query high",
    "the maximum of 7 and 3 is 7.",
  ]),
])

conformance("LE: list membership length reversal append and head-tail matching", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: a list test.",
    "query member is: which item is in [first, second].",
    "query length is: the length of [first, second] is which number.",
    "query reverse is: which list is the reverse of [first, second].",
    "query append is: appending [first] then [second] gives which list.",
    "query tail is: [first, second] has first as head before which rest.",
  ]),
  stderr("empty"),
  stdout([
    "% query member",
    "first is in [first, second].",
    "second is in [first, second].",
    "",
    "% query length",
    "the length of [first, second] is 2.",
    "",
    "% query reverse",
    "[second, first] is the reverse of [first, second].",
    "",
    "% query append",
    "appending [first] then [second] gives [first, second].",
    "",
    "% query tail",
    "[first, second] has first as head before [second].",
  ]),
])

// Generated by tools/le-conformance-cases.js from LE-SPEC expectations.

conformance("grouped operators: 30 + (9 + 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + (9 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 43."]),
])

conformance("unparenthesized operators: 30 + 9 + 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + 9 + 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 43."]),
])

conformance("grouped operators: 30 + (9 - 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + (9 - 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 35."]),
])

conformance("unparenthesized operators: 30 + 9 - 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + 9 - 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 35."]),
])

conformance("grouped operators: 30 + (9 * 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + (9 * 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 66."]),
])

conformance("unparenthesized operators: 30 + 9 * 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + 9 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 66."]),
])

conformance("grouped operators: 30 + (9 // 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + (9 // 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 32."]),
])

conformance("unparenthesized operators: 30 + 9 // 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + 9 // 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 32."]),
])

conformance("grouped operators: 30 + (9 mod 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + (9 mod 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 31."]),
])

conformance("unparenthesized operators: 30 + 9 mod 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 + 9 mod 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 31."]),
])

conformance("grouped operators: 30 - (9 + 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - (9 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 17."]),
])

conformance("unparenthesized operators: 30 - 9 + 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - 9 + 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 25."]),
])

conformance("grouped operators: 30 - (9 - 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - (9 - 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 25."]),
])

conformance("unparenthesized operators: 30 - 9 - 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - 9 - 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 17."]),
])

conformance("grouped operators: 30 - (9 * 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - (9 * 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -6."]),
])

conformance("unparenthesized operators: 30 - 9 * 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - 9 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -6."]),
])

conformance("grouped operators: 30 - (9 // 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - (9 // 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 28."]),
])

conformance("unparenthesized operators: 30 - 9 // 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - 9 // 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 28."]),
])

conformance("grouped operators: 30 - (9 mod 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - (9 mod 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 29."]),
])

conformance("unparenthesized operators: 30 - 9 mod 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 - 9 mod 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 29."]),
])

conformance("grouped operators: 30 * (9 + 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * (9 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 390."]),
])

conformance("unparenthesized operators: 30 * 9 + 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * 9 + 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 274."]),
])

conformance("grouped operators: 30 * (9 - 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * (9 - 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 150."]),
])

conformance("unparenthesized operators: 30 * 9 - 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * 9 - 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 266."]),
])

conformance("grouped operators: 30 * (9 * 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * (9 * 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1080."]),
])

conformance("unparenthesized operators: 30 * 9 * 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * 9 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1080."]),
])

conformance("grouped operators: 30 * (9 // 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * (9 // 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 60."]),
])

conformance("unparenthesized operators: 30 * 9 // 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * 9 // 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 67."]),
])

conformance("grouped operators: 30 * (9 mod 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * (9 mod 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 30."]),
])

conformance("unparenthesized operators: 30 * 9 mod 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 * 9 mod 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("grouped operators: 30 // (9 + 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // (9 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("unparenthesized operators: 30 // 9 + 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // 9 + 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("grouped operators: 30 // (9 - 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // (9 - 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 6."]),
])

conformance("unparenthesized operators: 30 // 9 - 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // 9 - 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("grouped operators: 30 // (9 * 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // (9 * 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("unparenthesized operators: 30 // 9 * 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // 9 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 12."]),
])

conformance("grouped operators: 30 // (9 // 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // (9 // 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 15."]),
])

conformance("unparenthesized operators: 30 // 9 // 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // 9 // 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("grouped operators: 30 // (9 mod 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // (9 mod 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 30."]),
])

conformance("unparenthesized operators: 30 // 9 mod 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 // 9 mod 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("grouped operators: 30 mod (9 + 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod (9 + 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("unparenthesized operators: 30 mod 9 + 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod 9 + 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("grouped operators: 30 mod (9 - 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod (9 - 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("unparenthesized operators: 30 mod 9 - 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod 9 - 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("grouped operators: 30 mod (9 * 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod (9 * 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 30."]),
])

conformance("unparenthesized operators: 30 mod 9 * 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod 9 * 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 12."]),
])

conformance("grouped operators: 30 mod (9 // 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod (9 // 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("unparenthesized operators: 30 mod 9 // 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod 9 // 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("grouped operators: 30 mod (9 mod 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod (9 mod 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("unparenthesized operators: 30 mod 9 mod 4", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 30 mod 9 mod 4.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("signed /: -17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.125."]),
])

conformance("signed //: -17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed mod: -17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("signed /: -17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2.125."]),
])

conformance("signed //: -17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("signed mod: -17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 17) mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("signed /: -16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed //: -16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed mod: -16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: -16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("signed //: -16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("signed mod: -16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 16) mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: -1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.125."]),
])

conformance("signed //: -1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed mod: -1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("signed /: -1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -0.125."]),
])

conformance("signed //: -1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("signed mod: -1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (0 - 1) mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("signed /: 0 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed //: 0 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed mod: 0 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: 0 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed //: 0 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed mod: 0 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 0 mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: 1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -0.125."]),
])

conformance("signed //: 1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("signed mod: 1 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -7."]),
])

conformance("signed /: 1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.125."]),
])

conformance("signed //: 1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed mod: 1 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1 mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("signed /: 16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("signed //: 16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("signed mod: 16 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: 16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed //: 16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed mod: 16 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 16 mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("signed /: 17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 / (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2.125."]),
])

conformance("signed //: 17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 // (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("signed mod: 17 by -8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 mod (0 - 8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -7."]),
])

conformance("signed /: 17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 / 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.125."]),
])

conformance("signed //: 17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 // 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("signed mod: 17 by 8", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 17 mod 8.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("numeric type and value: 9007199254740992 + 1", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740992 + 1.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 9007199254740993."]),
])

conformance("numeric type and value: 9007199254740993 - 9007199254740992", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740993 - 9007199254740992.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("numeric type and value: 9007199254740993 * 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740993 * 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 18014398509481986."]),
])

conformance("numeric type and value: 9007199254740993 mod 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740993 mod 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("numeric type and value: 9007199254740993 // 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740993 // 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4503599627370496."]),
])

conformance("numeric type and value: 9007199254740994 / 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 9007199254740994 / 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4503599627370497."]),
])

conformance("numeric type and value: 1.0 + 1", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 1.0 + 1.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.0."]),
])

conformance("numeric type and value: 3.0 / 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 3.0 / 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.5."]),
])

conformance("numeric type and value: 4.0 / 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = 4.0 / 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.0."]),
])

conformance("numeric type and value: (1 + 2.0) * 2", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = (1 + 2.0) * 2.",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 6.0."]),
])

conformance("numeric type and value: -(3 + 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = -(3 + 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -5."]),
])

conformance("numeric type and value: -(-2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = -(-2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("comparison: 1 + 0 < 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 < 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 < 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 < 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 < 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 < 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 > 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 > 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 > 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 > 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 > 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 > 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 1 + 0 <= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 <= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 <= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 <= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 <= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 <= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 =< 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 =< 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 =< 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 =< 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 =< 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 =< 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 >= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 >= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 >= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 >= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 >= 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 >= 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 1 + 0 = 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 = 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 = 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 = 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 = 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 = 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 == 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 == 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 == 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 == 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 == 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 == 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 != 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 != 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 != 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 != 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 != 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 != 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 1 + 0 is less than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is less than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 is less than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is less than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 is less than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is less than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 is greater than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is greater than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 is greater than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is greater than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 is greater than 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is greater than 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 1 + 0 is less than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is less than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 is less than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is less than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 is less than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is less than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 is greater than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is greater than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 is greater than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is greater than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 is greater than or equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is greater than or equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 1 + 0 is equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 2 + 0 is equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 3 + 0 is equal to 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is equal to 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 1 + 0 is different from 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 1 + 0 is different from 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("comparison: 2 + 0 is different from 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 + 0 is different from 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("comparison: 3 + 0 is different from 1.0 + 1.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 3 + 0 is different from 1.0 + 1.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: 2 = 2.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 = 2.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("term test: 2 == 2.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 == 2.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("term test: 2 != 2.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 != 2.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: east \\= west", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if east \\= west.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: east \\= east", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if east \\= east.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("term test: 2 \\== 2.0", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if 2 \\== 2.0.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: east \\== east", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if east \\== east.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("term test: [east, west] is different from [west, east]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if [east, west] is different from [west, east].",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: [east, west] is equal to [east, west]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if [east, west] is equal to [east, west].",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","the condition holds."]),
])

conformance("term test: east is not equal to east", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the condition holds.",
    "the knowledge base test includes:",
    "the condition holds if east is not equal to east.",
    "query q is: the condition holds.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("arithmetic function: ceiling(1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = ceiling(1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("arithmetic function: ceiling(-1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = ceiling(-1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: ceiling(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = ceiling(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("arithmetic function: floor(1.8)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = floor(1.8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: floor(-1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = floor(-1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("arithmetic function: floor(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = floor(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("arithmetic function: round(1.4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = round(1.4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: round(1.6)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = round(1.6).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("arithmetic function: round(-1.6)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = round(-1.6).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("arithmetic function: truncate(1.9)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = truncate(1.9).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: truncate(-1.9)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = truncate(-1.9).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: truncate(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = truncate(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0."]),
])

conformance("arithmetic function: integer(1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = integer(1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: integer(1.8)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = integer(1.8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("arithmetic function: integer(-1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = integer(-1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: abs(-7)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = abs(-7).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("arithmetic function: abs(3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = abs(3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("arithmetic function: abs(-1.5)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = abs(-1.5).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.5."]),
])

conformance("arithmetic function: sqrt(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sqrt(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: sqrt(4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sqrt(4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.0."]),
])

conformance("arithmetic function: sqrt(2.25)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sqrt(2.25).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.5."]),
])

conformance("arithmetic function: exp(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = exp(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.0."]),
])

conformance("arithmetic function: log(1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = log(1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: sin(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sin(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: cos(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = cos(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.0."]),
])

conformance("arithmetic function: asin(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = asin(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: acos(1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = acos(1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: pow(2 + 1, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = pow(2 + 1, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 9."]),
])

conformance("arithmetic function: div(4, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = div(4, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.0."]),
])

conformance("arithmetic function: pow(1 + div(4, 2), 1 + 1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = pow(1 + div(4, 2), 1 + 1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 9.0."]),
])

conformance("arithmetic function: add(2, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = add(2, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 5."]),
])

conformance("arithmetic function: sub(2, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sub(2, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: mul(2, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = mul(2, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 6."]),
])

conformance("arithmetic function: floordiv(-7, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = floordiv(-7, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("arithmetic function: mod(-7, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = mod(-7, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("arithmetic function: shl(3, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = shl(3, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 12."]),
])

conformance("arithmetic function: shr(12, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = shr(12, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3."]),
])

conformance("arithmetic function: xor(5, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = xor(5, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 6."]),
])

conformance("arithmetic function: and(5, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = and(5, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: or(5, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = or(5, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("arithmetic function: not(2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = not(2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("arithmetic function: neg(2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = neg(2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2."]),
])

conformance("arithmetic function: pos(-3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = pos(-3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -3."]),
])

conformance("arithmetic function: min(3, 1, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = min(3, 1, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1."]),
])

conformance("arithmetic function: max(3, 1, 2, 7)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = max(3, 1, 2, 7).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 7."]),
])

conformance("arithmetic function: round(1.25, 1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = round(1.25, 1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.3."]),
])

conformance("arithmetic function: int(-1.9)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = int(-1.9).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: trunc(-1.9)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = trunc(-1.9).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1."]),
])

conformance("arithmetic function: ceil(1.2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = ceil(1.2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2."]),
])

conformance("arithmetic function: float(3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = float(3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3.0."]),
])

conformance("arithmetic function: isqrt(18)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = isqrt(18).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 4."]),
])

conformance("arithmetic function: log(1, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = log(1, 2).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: log2(8)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = log2(8).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3.0."]),
])

conformance("arithmetic function: log10(100)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = log10(100).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 2.0."]),
])

conformance("arithmetic function: tan(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = tan(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: atan(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = atan(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: atan2(0, 1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = atan2(0, 1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: sinh(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = sinh(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: cosh(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = cosh(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 1.0."]),
])

conformance("arithmetic function: tanh(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = tanh(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: hypot(0, 0, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = hypot(0, 0, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 3.0."]),
])

conformance("arithmetic function: degrees(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = degrees(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: radians(0)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = radians(0).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 0.0."]),
])

conformance("arithmetic function: fmod(-7, 3)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = fmod(-7, 3).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -1.0."]),
])

conformance("arithmetic function: copysign(2, -1)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = copysign(2, -1).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is -2.0."]),
])

conformance("arithmetic function: gcd(24, 18, 30)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = gcd(24, 18, 30).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 6."]),
])

conformance("arithmetic function: lcm(2, 3, 4)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is a number N if N = lcm(2, 3, 4).",
    "query q is: the result is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the result is 12."]),
])

conformance("calendar end: 1899-12-31 to 1900-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 1899-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-01-01 is 1 day after 1899-12-31."]),
])

conformance("calendar start: 1899-12-31 to 1900-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-01-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-01-01 is 1 day after 1899-12-31."]),
])

conformance("calendar distance: 1899-12-31 to 1900-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-01-01 is which number day after 1899-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-01-01 is 1 day after 1899-12-31."]),
])

conformance("calendar end: 1900-02-28 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 1900-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 1 day after 1900-02-28."]),
])

conformance("calendar start: 1900-02-28 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-03-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 1 day after 1900-02-28."]),
])

conformance("calendar distance: 1900-02-28 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-03-01 is which number day after 1900-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 1 day after 1900-02-28."]),
])

conformance("calendar end: 1900-02-27 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 2 days after 1900-02-27.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 2 days after 1900-02-27."]),
])

conformance("calendar start: 1900-02-27 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-03-01 is 2 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 2 days after 1900-02-27."]),
])

conformance("calendar distance: 1900-02-27 to 1900-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1900-03-01 is which number days after 1900-02-27.",
  ]),
  stderr("empty"),
  stdout(["% query q","1900-03-01 is 2 days after 1900-02-27."]),
])

conformance("calendar end: 1999-12-31 to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 1999-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is 1 day after 1999-12-31."]),
])

conformance("calendar start: 1999-12-31 to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is 1 day after 1999-12-31."]),
])

conformance("calendar distance: 1999-12-31 to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is which number day after 1999-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is 1 day after 1999-12-31."]),
])

conformance("calendar end: 2000-02-28 to 2000-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2000-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-02-29 is 1 day after 2000-02-28."]),
])

conformance("calendar start: 2000-02-28 to 2000-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-02-29 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-02-29 is 1 day after 2000-02-28."]),
])

conformance("calendar distance: 2000-02-28 to 2000-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-02-29 is which number day after 2000-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-02-29 is 1 day after 2000-02-28."]),
])

conformance("calendar end: 2000-02-29 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2000-02-29.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 1 day after 2000-02-29."]),
])

conformance("calendar start: 2000-02-29 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-03-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 1 day after 2000-02-29."]),
])

conformance("calendar distance: 2000-02-29 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-03-01 is which number day after 2000-02-29.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 1 day after 2000-02-29."]),
])

conformance("calendar end: 2000-02-28 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 2 days after 2000-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 2 days after 2000-02-28."]),
])

conformance("calendar start: 2000-02-28 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-03-01 is 2 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 2 days after 2000-02-28."]),
])

conformance("calendar distance: 2000-02-28 to 2000-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-03-01 is which number days after 2000-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-03-01 is 2 days after 2000-02-28."]),
])

conformance("calendar end: 2099-12-31 to 2100-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2099-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-01-01 is 1 day after 2099-12-31."]),
])

conformance("calendar start: 2099-12-31 to 2100-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2100-01-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-01-01 is 1 day after 2099-12-31."]),
])

conformance("calendar distance: 2099-12-31 to 2100-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2100-01-01 is which number day after 2099-12-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-01-01 is 1 day after 2099-12-31."]),
])

conformance("calendar end: 2100-02-28 to 2100-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2100-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-03-01 is 1 day after 2100-02-28."]),
])

conformance("calendar start: 2100-02-28 to 2100-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2100-03-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-03-01 is 1 day after 2100-02-28."]),
])

conformance("calendar distance: 2100-02-28 to 2100-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2100-03-01 is which number day after 2100-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2100-03-01 is 1 day after 2100-02-28."]),
])

conformance("calendar end: 2400-02-28 to 2400-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2400-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-02-29 is 1 day after 2400-02-28."]),
])

conformance("calendar start: 2400-02-28 to 2400-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2400-02-29 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-02-29 is 1 day after 2400-02-28."]),
])

conformance("calendar distance: 2400-02-28 to 2400-02-29", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2400-02-29 is which number day after 2400-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-02-29 is 1 day after 2400-02-28."]),
])

conformance("calendar end: 2400-02-29 to 2400-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2400-02-29.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-03-01 is 1 day after 2400-02-29."]),
])

conformance("calendar start: 2400-02-29 to 2400-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2400-03-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-03-01 is 1 day after 2400-02-29."]),
])

conformance("calendar distance: 2400-02-29 to 2400-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2400-03-01 is which number day after 2400-02-29.",
  ]),
  stderr("empty"),
  stdout(["% query q","2400-03-01 is 1 day after 2400-02-29."]),
])

conformance("calendar end: 2023-04-30 to 2023-05-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2023-04-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-05-01 is 1 day after 2023-04-30."]),
])

conformance("calendar start: 2023-04-30 to 2023-05-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-05-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-05-01 is 1 day after 2023-04-30."]),
])

conformance("calendar distance: 2023-04-30 to 2023-05-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-05-01 is which number day after 2023-04-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-05-01 is 1 day after 2023-04-30."]),
])

conformance("calendar end: 2023-06-30 to 2023-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2023-06-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-07-01 is 1 day after 2023-06-30."]),
])

conformance("calendar start: 2023-06-30 to 2023-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-07-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-07-01 is 1 day after 2023-06-30."]),
])

conformance("calendar distance: 2023-06-30 to 2023-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-07-01 is which number day after 2023-06-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-07-01 is 1 day after 2023-06-30."]),
])

conformance("calendar end: 2023-07-31 to 2023-08-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2023-07-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-08-01 is 1 day after 2023-07-31."]),
])

conformance("calendar start: 2023-07-31 to 2023-08-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-08-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-08-01 is 1 day after 2023-07-31."]),
])

conformance("calendar distance: 2023-07-31 to 2023-08-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-08-01 is which number day after 2023-07-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-08-01 is 1 day after 2023-07-31."]),
])

conformance("calendar end: 2023-09-30 to 2023-10-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2023-09-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-10-01 is 1 day after 2023-09-30."]),
])

conformance("calendar start: 2023-09-30 to 2023-10-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-10-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-10-01 is 1 day after 2023-09-30."]),
])

conformance("calendar distance: 2023-09-30 to 2023-10-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-10-01 is which number day after 2023-09-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-10-01 is 1 day after 2023-09-30."]),
])

conformance("calendar end: 2023-11-30 to 2023-12-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 1 day after 2023-11-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-12-01 is 1 day after 2023-11-30."]),
])

conformance("calendar start: 2023-11-30 to 2023-12-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-12-01 is 1 day after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-12-01 is 1 day after 2023-11-30."]),
])

conformance("calendar distance: 2023-11-30 to 2023-12-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2023-12-01 is which number day after 2023-11-30.",
  ]),
  stderr("empty"),
  stdout(["% query q","2023-12-01 is 1 day after 2023-11-30."]),
])

conformance("calendar end: 2024-01-31 to 2024-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 30 days after 2024-01-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-03-01 is 30 days after 2024-01-31."]),
])

conformance("calendar start: 2024-01-31 to 2024-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-03-01 is 30 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-03-01 is 30 days after 2024-01-31."]),
])

conformance("calendar distance: 2024-01-31 to 2024-03-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-03-01 is which number days after 2024-01-31.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-03-01 is 30 days after 2024-01-31."]),
])

conformance("calendar end: 2020-02-28 to 2021-02-28", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 366 days after 2020-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2021-02-28 is 366 days after 2020-02-28."]),
])

conformance("calendar start: 2020-02-28 to 2021-02-28", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2021-02-28 is 366 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2021-02-28 is 366 days after 2020-02-28."]),
])

conformance("calendar distance: 2020-02-28 to 2021-02-28", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2021-02-28 is which number days after 2020-02-28.",
  ]),
  stderr("empty"),
  stdout(["% query q","2021-02-28 is 366 days after 2020-02-28."]),
])

conformance("calendar end: 2024-01-01 to 2025-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 366 days after 2024-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2025-01-01 is 366 days after 2024-01-01."]),
])

conformance("calendar start: 2024-01-01 to 2025-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2025-01-01 is 366 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2025-01-01 is 366 days after 2024-01-01."]),
])

conformance("calendar distance: 2024-01-01 to 2025-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2025-01-01 is which number days after 2024-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2025-01-01 is 366 days after 2024-01-01."]),
])

conformance("calendar end: 2023-01-01 to 2024-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 365 days after 2023-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-01-01 is 365 days after 2023-01-01."]),
])

conformance("calendar start: 2023-01-01 to 2024-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-01-01 is 365 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-01-01 is 365 days after 2023-01-01."]),
])

conformance("calendar distance: 2023-01-01 to 2024-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-01-01 is which number days after 2023-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-01-01 is 365 days after 2023-01-01."]),
])

conformance("calendar end: 2024-07-01 to 2024-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: which date is 0 days after 2024-07-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-07-01 is 0 days after 2024-07-01."]),
])

conformance("calendar start: 2024-07-01 to 2024-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-07-01 is 0 days after which date.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-07-01 is 0 days after 2024-07-01."]),
])

conformance("calendar distance: 2024-07-01 to 2024-07-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2024-07-01 is which number days after 2024-07-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2024-07-01 is 0 days after 2024-07-01."]),
])

conformance("calendar order: 1999-12-31 is after 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1999-12-31 is after 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 2000-01-01 is after 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is after 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 2000-01-02 is after 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-02 is after 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-02 is after 2000-01-01."]),
])

conformance("calendar order: 1999-12-31 is before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1999-12-31 is before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","1999-12-31 is before 2000-01-01."]),
])

conformance("calendar order: 2000-01-01 is before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 2000-01-02 is before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-02 is before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 1999-12-31 is after or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1999-12-31 is after or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 2000-01-01 is after or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is after or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is after or equal to 2000-01-01."]),
])

conformance("calendar order: 2000-01-02 is after or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-02 is after or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-02 is after or equal to 2000-01-01."]),
])

conformance("calendar order: 1999-12-31 is before or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1999-12-31 is before or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","1999-12-31 is before or equal to 2000-01-01."]),
])

conformance("calendar order: 2000-01-01 is before or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is before or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is before or equal to 2000-01-01."]),
])

conformance("calendar order: 2000-01-02 is before or equal to 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-02 is before or equal to 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 1999-12-31 is not before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 1999-12-31 is not before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("calendar order: 2000-01-01 is not before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-01 is not before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-01 is not before 2000-01-01."]),
])

conformance("calendar order: 2000-01-02 is not before 2000-01-01", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the calendar is ready.",
    "the knowledge base test includes:",
    "query q is: 2000-01-02 is not before 2000-01-01.",
  ]),
  stderr("empty"),
  stdout(["% query q","2000-01-02 is not before 2000-01-01."]),
])

conformance("list operation: appending [] then [] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [] then [] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [] then [] gives []."]),
])

conformance("list operation: which list is the reverse of []", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: which list is the reverse of [].",
  ]),
  stderr("empty"),
  stdout(["% query q","[] is the reverse of []."]),
])

conformance("list operation: the length of [] is which number", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: the length of [] is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the length of [] is 0."]),
])

conformance("list operation: appending [] then [west] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [] then [west] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [] then [west] gives [west]."]),
])

conformance("list operation: appending [east] then [] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [east] then [] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [east] then [] gives [east]."]),
])

conformance("list operation: which list is the reverse of [east]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: which list is the reverse of [east].",
  ]),
  stderr("empty"),
  stdout(["% query q","[east] is the reverse of [east]."]),
])

conformance("list operation: the length of [east] is which number", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: the length of [east] is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the length of [east] is 1."]),
])

conformance("list operation: appending [east] then [west] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [east] then [west] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [east] then [west] gives [east, west]."]),
])

conformance("list operation: appending [east, north] then [south, west] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [east, north] then [south, west] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [east, north] then [south, west] gives [east, north, south, west]."]),
])

conformance("list operation: which list is the reverse of [east, north]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: which list is the reverse of [east, north].",
  ]),
  stderr("empty"),
  stdout(["% query q","[north, east] is the reverse of [east, north]."]),
])

conformance("list operation: the length of [east, north] is which number", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: the length of [east, north] is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the length of [east, north] is 2."]),
])

conformance("list operation: appending [east, east, west] then [east] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [east, east, west] then [east] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [east, east, west] then [east] gives [east, east, west, east]."]),
])

conformance("list operation: which list is the reverse of [east, east, west]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: which list is the reverse of [east, east, west].",
  ]),
  stderr("empty"),
  stdout(["% query q","[west, east, east] is the reverse of [east, east, west]."]),
])

conformance("list operation: the length of [east, east, west] is which number", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: the length of [east, east, west] is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the length of [east, east, west] is 3."]),
])

conformance("list operation: appending [[east, west], north] then [[]] gives which list", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: appending [[east, west], north] then [[]] gives which list.",
  ]),
  stderr("empty"),
  stdout(["% query q","appending [[east, west], north] then [[]] gives [[east, west], north, []]."]),
])

conformance("list operation: which list is the reverse of [[east, west], north]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: which list is the reverse of [[east, west], north].",
  ]),
  stderr("empty"),
  stdout(["% query q","[north, [east, west]] is the reverse of [[east, west], north]."]),
])

conformance("list operation: the length of [[east, west], north] is which number", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: the length of [[east, west], north] is which number.",
  ]),
  stderr("empty"),
  stdout(["% query q","the length of [[east, west], north] is 2."]),
])

conformance("membership: east is in []", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: east is in [].",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("membership: east is in [east]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: east is in [east].",
  ]),
  stderr("empty"),
  stdout(["% query q","east is in [east]."]),
])

conformance("membership: east is in [north, east]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: east is in [north, east].",
  ]),
  stderr("empty"),
  stdout(["% query q","east is in [north, east]."]),
])

conformance("membership: east is in [west, south]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: east is in [west, south].",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("membership: [east] is in [[east], west]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: [east] is in [[east], west].",
  ]),
  stderr("empty"),
  stdout(["% query q","[east] is in [[east], west]."]),
])

conformance("membership: east is in [[east], west]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: east is in [[east], west].",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("membership: 2 is in [2.0]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: 2 is in [2.0].",
  ]),
  stderr("empty"),
  stdout(["% query q","% no answers"]),
])

conformance("membership: 2 is in [2, 2.0]", [
  spec("LE-SPEC.9"),
  args("program.le"),
  file("program.le", [
    "the templates are: the list is ready.",
    "the knowledge base test includes:",
    "query q is: 2 is in [2, 2.0].",
  ]),
  stderr("empty"),
  stdout(["% query q","2 is in [2, 2.0]."]),
])

conformance("reject arithmetic arity in pow(2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is N if N = pow(2).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("reject arithmetic arity in sqrt(1, 2)", [
  spec("LE-SPEC.9"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is N if N = sqrt(1, 2).",
  ]),
  stderr("nonempty"),
  stdout([]),
])

conformance("reject arithmetic arity in gcd()", [
  spec("LE-SPEC.9"),
  args("program.le"),
  exit(1),
  file("program.le", [
    "the templates are: the result is *a number*.",
    "the knowledge base test includes: the result is N if N = gcd().",
  ]),
  stderr("nonempty"),
  stdout([]),
])
