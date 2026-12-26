# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logic Markdown specification

```text
Title:      Logic Markdown
Version:    eyemind 1.1.5
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Logic Markdown gives a small set of Markdown constructs a precise reading
as Logic Script (LS). A table supplies facts, a list supplies the conditions
of a rule and a task list tests the results. The rest of the document can
explain the policy. See the [example](https://eyereasoner.github.io/eyemind/examples/deck/discount-md)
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
source directly. It does not interpret HTML, execute code, follow links,
parse natural language or process inline Markdown formatting.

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
underscores. Case matters. A value is a name, a double-quoted JSON string
or an exact decimal integer with optional minus sign. Names denote their
own strings, including `true` and `false`. A variable is `?` followed by
a name. Variables occur only in rules and questions.

A table begins with a name in a level three heading. Rows begin and end
with a pipe. Split cells at pipes outside quoted strings and trim each cell.
The first row gives distinct nonempty column labels. The second row has
at least three dashes per cell, optionally with a colon at either end.
Every row has the same positive number of cells. Each following row gives
one value per column, in order. A table may have no data rows. Repeating
a fact has no effect.

## 4. Rules

An atom is a name followed by one or more comma-separated values or
variables in parentheses. Whitespace around arguments is optional.
Every relation must have a table or rule head and one consistent arity.

Each bullet below a rule head is a positive atom, `not` followed by
whitespace and an atom, or a comparison between two values or variables.
There must be at least one positive atom. Every variable must occur in a
positive atom of the same rule. Repeated occurrences denote one value.
Variables are local to the rule.

Match all positive atoms, then comparisons, then negative atoms, in
source order within each group. Equality `=` and inequality `!=` compare
values including type. Ordering `<`, `<=`, `>` and `>=` requires integers.
A string literal there is an error. A variable bound to a string fails
the order test.
A negative atom succeeds when the corresponding fact is absent.
Conclude the head when all conditions hold. Multiple rules give alternatives.
Use the forward evaluation and stratification of LS Sections 6–8, including
its rejection of unstratifiable programs. Recursion introduces no new values.

## 5. Answers

Each question is one atom. Return a Markdown document headed `## Answers`.
In order, write a level three heading with the question text and then the
answer, separating blocks by one blank line. End with a newline.
A ground question returns `Yes.` or `No.`. Otherwise project the distinct
matching tuples onto the variables in first occurrence order. Write
`No answers.` for an empty result. For a nonempty result write a table
with the variable names without question marks, a separator row of `---`
cells and one row per tuple in lexicographic LS term order. Use outer
pipes and one space on each side of every cell. Write integers in decimal,
names bare and other strings as JSON strings. Escape Markdown punctuation
in headings and data so a value cannot add a column or start HTML.

The LS translation prefixes relation names with `$md:` and numbers variables
from `V0` within each rule and question. It emits all facts, then all rules,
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
