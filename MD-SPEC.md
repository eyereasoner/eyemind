# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logic Markdown specification

```text
Title:      Logic Markdown
Version:    eyemind 1.2.5
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Logic Markdown gives a small set of Markdown constructs a precise reading
as Logic Script (LS). A table supplies facts, a list supplies the conditions
of a rule and a task list tests the results. The rest of the document can
explain the policy. What the reader sees is what the program says. Text
needs no quotes, and a link names a thing on the web or a blank node of its page.
Rules can calculate, and existential rules can say that something exists. See the [example](https://eyereasoner.github.io/eyemind/examples/deck/discount-md)
and the [conformance suite](https://eyereasoner.github.io/eyemind/md-conformance/).

## Table of Contents

- [1. Scope](#1-scope)
- [2. Documents](#2-documents)
- [3. Facts](#3-facts)
- [4. Rules](#4-rules)
- [5. Answers](#5-answers)
- [6. Expectations](#6-expectations)

---

## 1. Scope

This specification defines a line-oriented subset for UTF-8 `.md` files.
It uses the appearance of tables and task lists in
[GitHub Flavored Markdown](https://github.github.com/gfm/). It reads the
source directly. It does not interpret HTML, execute code, retrieve links or
parse natural language. Within values it reads links and refuses other inline
Markdown formatting.

A processor must reject malformed logical constructs and unmet expectations.
A successful evaluation must return the complete answers below or report a
resource limit. The translation to [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
defines what a proof establishes.

## 2. Documents

One or more files form one program in input order. Each file starts outside
a section. Definitions and uses can occur in either order across the files.
Only Logic Markdown inputs participate. At least one question is required.

A heading has one to six leading hashes, whitespace and a title. Ignore
optional trailing hashes preceded by whitespace. A level one or two heading
ends the preceding section. Four exact level two titles open logical sections.

| Heading | Meaning |
| --- | --- |
| `## Facts` | Each level three heading names a table. |
| `## Rules` | Each level three heading gives one rule head. |
| `## Questions` | Each bullet asks one question. |
| `## Expectations` | Each bullet tests one ground atom. |

A heading ends the current table or rule. A bullet starts with `-`, `+`
or `*` and whitespace. Each heading, bullet or table row occupies one
line. Ignore surrounding whitespace, blank lines, lines indented by four
spaces or a tab, and other prose. A fence of three or more backticks or
tildes with up to three leading spaces hides lines through a closing fence
of at least as many of the same character. A line starting with `<!--`
after trimming hides lines through the first line containing `-->`.
Close each comment and fence in the same file. Examples in prose should
use fences so they contribute no statements.

## 3. Facts

A name starts with an ASCII letter followed by ASCII letters, digits or
underscores. Case matters. Relations and variables have names. A variable
is `?` followed by a name. Variables occur only in rules and questions.

A value has one of these forms.

| Form | Example | Denotes |
| --- | --- | --- |
| Integer | `-12` | The exact integer. |
| Decimal | `0.5`, `1.2e-3` | The nearest 64-bit floating-point number. |
| Plain text | `Blue tit` | The string itself. |
| Quoted string | `"16"` | The string of the JSON literal. |
| Link | `[Ada](https://example.org/ada)` | The IRI in parentheses. |
| Address | `<https://example.org/ada>` | The IRI in angle brackets. |
| Local link | `[the museum](#museum)` | The blank node with this name in its file. |

An integer is a sequence of decimal digits with an optional minus sign. A decimal
adds a fraction of a period and digits, an exponent of `e` or `E`, an optional sign
and digits, or both in that order. It denotes the IEEE 754 binary64 number nearest to
it, and must be finite. An integer and a decimal are different values, also
when they are numerically equal.
Plain text starts with a Unicode letter or digit. It has no control character,
line separator, double quote, backtick, asterisk, angle bracket, square
bracket, backslash or pipe. It includes names, `true` and `false`. A run of
space separators denotes one space, as in rendered Markdown. Reject text
made only of digits, commas and periods unless it is a number, text that
starts with `http://` or `https://`, and text where `?` precedes an ASCII
letter without a Unicode letter or digit before it. Such text needs quotes.

An IRI starts with `http://` or `https://` and has no whitespace, parentheses,
angle brackets, double quotes, backticks, backslashes or pipes. Write these
characters percent-encoded. A link label is nonempty and has no square or
angle brackets, double quotes, backticks, asterisks, backslashes or pipes.
Two links denote the same value exactly when their IRIs have the same
characters. A label only affects presentation. An IRI differs from every string.

A local link has the same kind of label, followed in parentheses by `#` and a
nonempty local name. The name has no whitespace, `#`, parentheses, angle brackets,
double quotes, backticks, backslashes or pipes. The name is a **blank node
identifier** and the thing it denotes is a **blank node**, as `_:museum` in
[Turtle](https://www.w3.org/TR/turtle/#BNodes). Two local links denote the
same blank node exactly when they occur in the same file and their local names
have the same characters. The scope of the identifier is its file, as
[RDF](https://www.w3.org/TR/rdf11-concepts/#section-blank-nodes) prescribes for a document.
The name need not match a heading.

Blank nodes are compared as names. A blank node equals itself and differs from
every other value, although RDF leaves open that two blank nodes denote one resource.

A table begins with a name in a level three heading. Rows begin and end
with a pipe. Split cells at pipes outside quoted strings and trim each cell.
The first row gives distinct nonempty column labels. The second row has
at least three dashes per cell, optionally with a colon at either end.
Every row has the same positive number of cells. Each following row gives
one value per column, in order. A table may have no data rows. Repeating
a fact has no effect.

## 4. Rules

An atom is a name followed by one or more comma-separated values or
variables in parentheses. Commas inside quoted strings and links do not
separate arguments. Whitespace around arguments is optional.
Every relation must have a table or rule head and one consistent arity.

Each bullet below a rule head is a positive atom, `not` followed by
whitespace and an atom, `some` followed by whitespace and a variable, or a
comparison between two expressions.
An expression is a value, a variable or a **calculation**. The comparison operator
is the first one outside quoted strings, links and parentheses. A bullet without
one is an atom.

A calculation starts with a parenthesis, starts with a function name directly followed by a
parenthesis, or has an arithmetic operator between whitespace. It is built from
the following parts. Other text in a calculation is an error.

| Part | Meaning |
| --- | --- |
| Number, variable | An integer, a decimal or the number a variable denotes. |
| `pi`, `e` | The binary64 numbers nearest to these constants. |
| `( )` | Grouping. |
| `^` | Power. Applies first, from right to left. |
| `*`, `/` | Product and quotient. Apply next, from left to right. |
| `+`, `-` | Sum and difference. Apply last, from left to right. |
| `abs(x)`, `sqrt(x)` | Absolute value and square root. |
| `exp(x)`, `ln(x)`, `log(x, base)` | Exponential, natural logarithm and logarithm to a base. |
| `sin(x)`, `cos(x)`, `tan(x)` | Trigonometric functions of an angle in radians. |
| `asin(x)`, `acos(x)`, `atan(x)` | Their inverses, in radians. |
| `atan2(y, x)` | The angle of the point (x, y), from -pi to pi. |
| `degrees(x)`, `radians(x)` | Conversion of an angle. |
| `floor(x)`, `ceiling(x)`, `round(x)` | The integer below, above or nearest. A tie rounds to the even integer. |
| `min(x, y)`, `max(x, y)` | The smaller or the larger. |

Whitespace surrounds each arithmetic operator. A minus sign directly before digits, where a
number is expected, belongs to the number. Such a number needs parentheses as the base of `^`.
Implementations must accept 100 nested parentheses, function calls and powers, and may refuse more.

There must be at least one positive atom.
Repeated occurrences of a variable denote one value. Variables are local to the rule.

An equality is an **assignment** when its left side is a variable that occurs in
no positive atom and no earlier equality of this kind in the rule, and its right side is a
calculation. It gives the variable the result.

A rule with a condition `some ?x` is an **existential rule**, also known as a
tuple-generating dependency. In logic its head reads as "there exists an x such that",
within the scope of the other variables. The variable `?x` is an **existential variable**.
It must occur in the head and in no other condition of the rule. A rule may
have several.

Evaluation is the **Skolem chase**. Each time the rule applies, the variable denotes a
blank node determined by the rule, the variable and the values of the other head
variables. Applications that agree on those values give the same blank node.
It differs from every value written in a document and from every other introduced
blank node. The rule applies also when a known value would already satisfy its head.
To introduce a blank node only where nothing is known, add a negative condition.

Every other variable of the rule must occur in a positive atom. A comparison may use an assigned variable
only after its assignment. The head and negative atoms may always use it.

Match all positive atoms, then assignments and comparisons, then negative atoms,
in source order within each group. Equality `=` and inequality `!=` compare
values including type, so `1` and `1.0` differ. Ordering `<`, `<=`, `>` and `>=` and
every comparison with a calculation require numbers on both sides and compare their
numerical values. A string or link written there is an error. A variable bound to one makes the
condition fail.

Calculate as in LS Section 5. Sums, differences, products and powers with a
nonnegative exponent are exact when their operands are integers. A quotient,
a root, a transcendental function and every operation with a decimal give a decimal, rounded to
binary64. For exact amounts, use integers in a small enough unit, such as cents.
An undefined result, such as `1 / 0`, `ln(0)` or `sqrt(-1)`, and a result beyond the range
of binary64 are errors that end the run, also when a later condition would fail. An earlier condition in the
rule can exclude such operands.
A negative atom succeeds when the corresponding fact is absent.
Conclude the head when all conditions hold. Multiple rules give alternatives.
Use the forward evaluation and stratification of LS Sections 6–8, including
its rejection of unstratifiable programs. A relation depends on the relations in
the bodies of its rules, directly or through other rules. Reject a rule with an
assignment or an existential variable when a relation in its body is or depends on the relation of its
head. Recursion therefore introduces no new values, the chase terminates and every evaluation is finite.

## 5. Answers

Each question is one atom. Return a Markdown document headed `## Answers`.
In order, write a level three heading with the question text and then the
answer, separating blocks by one blank line. End with a newline.
A ground question returns `Yes.` or `No.`. Otherwise project the distinct
matching tuples onto the variables in first occurrence order. Write
`No answers.` for an empty result. For a nonempty result write a table
with the variable names without question marks, a separator row of `---`
cells and one row per tuple in lexicographic LS term order. Use outer
pipes and one space on each side of every cell. Write integers in decimal
and decimals as LS floats, which always have a fraction or an exponent.
Write a string bare when it is plain text by Section 3 with no run of
spaces to shorten and no comma, and otherwise as a JSON string. A value
copied from the rendered answer then reads the same in a question. Write an IRI as
a link with the first label given to it in input order, or in angle
brackets when it has none. Write the blank node of a local link as a local link in the same
way. When its local name is used in more than one input file, put the name of
its file before `#`, with percent-encoding. Such an answer is a relative link and not a value that
Section 3 reads. Write a blank node of an existential rule as its variable's name without the question mark,
a space and a number, in single asterisks. Number the blank nodes of each variable name
from 1 in the order in which the document first shows them. Emphasis is
no value of Section 3, so such a blank node cannot be mistaken for text. Escape Markdown punctuation in headings, labels
and other data so a value cannot add a column, make a link or start HTML.
Links in the text of a question remain links.

The LS translation represents an IRI as `iri(Text)` and the blank node of a local link as
`'$local'(File, Name)`, with the number of its input file counted from 1. A blank
node of an existential rule is the Skolem term of LS Section 8.2 for a head variable
that the body leaves open. The translation prefixes relation names with
`$md:` and numbers variables from `V0` within each rule and question. It emits all facts, then all rules,
then one projection rule and query per question. Projection predicates
are `$answer:0`, `$answer:1` and so on. A ground projection is a nullary atom.
The proof checks these projections before presentation and sorting.

## 6. Expectations

Each bullet begins with `[x]`, `[X]` or `[ ]` and whitespace followed by a
ground atom. A checked box requires membership in the final relation.
An unchecked box requires absence from that relation. The test says nothing
about unlisted values. It cannot supply a fact.

After the questions, compile each test to a query that raises an error on
a mismatch and otherwise has no solutions. A mismatch fails the run.
A valid proof must also establish that these queries have no answers.
