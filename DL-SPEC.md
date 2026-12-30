# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Datalog specification

```text
Title:      Typed Datalog with stratified negation
Version:    eyemind 1.4.14
Date:       2026-12-30
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

This specification defines a finite, typed Datalog language for `.dl`
files. A program describes relations by facts and rules, and names the
relations to return. Its translation to Logic Script (LS) lets a checker
verify the complete answer to each request.

**Status of this document**

This document describes the version above. The
[conformance suite](https://eyereasoner.github.io/eyemind/dl-conformance/)
provides executable examples of its requirements.

**Related specifications** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)
· [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)

## Table of contents

- [1. Scope](#1-scope)
- [2. Documents](#2-documents)
- [3. Syntax](#3-syntax)
- [4. Rules](#4-rules)
- [5. Evaluation](#5-evaluation)
- [6. Answers](#6-answers)
- [Appendix A. Example](#appendix-a-example)

---

## 1. Scope

The declarations and rules follow the style of the
[Soufflé tutorial](https://souffle-lang.github.io/tutorial).
This document defines its own dialect. In particular, numbers are exact
integers of arbitrary size, and output consists of facts. There are no
aggregates, arithmetic expressions, function terms, components, file
directives such as `.input`, or external predicates.

A conforming processor must accept the programs defined here, reject
syntax and static errors before evaluation and return the specified
answers. It must report a resource limit if a limit prevents completion.
The LS translation describes the program against which eyemind checks
proofs. Other processors can compute the same answers by other means.

## 2. Documents

One or more UTF-8 `.dl` files form one program in input order. Each file
contains complete statements. Declarations and output requests can precede
or follow the clauses they describe. Every relation used, including one
with no tuples, needs exactly one declaration. Column names must be distinct
within a declaration. A program needs at least one `.output` request and
may request each relation once. This input mode accepts only Datalog
documents. RDF inputs, profiles and message streaming are outside it.

## 3. Syntax

The grammar uses brackets for optional text and braces for repetition.
Quoted grammar tokens are literal. A period ends a clause. Directives
begin with a period and have no closing period.

```text
file        = { declaration | output | clause }
declaration = ".decl" name "(" [ column { "," column } ] ")"
column      = name ":" ( "number" | "symbol" )
output      = ".output" name
clause      = atom [ ":-" literal { "," literal } ] "."
literal     = atom | "!" atom | term comparison term
atom        = name "(" [ term { "," term } ] ")"
term        = name | "_" | integer | string
comparison  = "=" | "!=" | "<" | "<=" | ">" | ">="
```

A name starts with an ASCII letter followed by zero or more ASCII letters,
digits or underscores. Case matters. In a term position a name denotes a
variable, including a lowercase name. Each `_` denotes a distinct anonymous
variable. An integer consists of an optional minus and one or more decimal
digits. A symbol is a double-quoted JSON string with JSON escapes.

Read the longest token at each position. Whitespace, `//` through the end
of a line and non-nesting `/* ... */` comments separate tokens. Layout may
also follow the initial period of a directive. Comments inside strings
are literal text. A relation with no columns uses empty parentheses.

## 4. Rules

The first atom is the head. A clause without a body is a fact and must
contain only constants. A rule must contain a positive body atom. A comma
joins conditions that must all hold. Occurrences of the same named variable
in one rule denote one value. A variable in the head, in a comparison or
in a negated atom must also occur in a positive body atom. Anonymous
variables may occur only in body atoms, including negated atoms.

Every atom must match the declared number of columns and their types.
A variable has the type of its column at every occurrence. Equality and
inequality test two values of the same type. The four order tests require
two numbers. Comparisons never bind variables. Numeric equality uses
integer value, and symbol equality uses the decoded string without Unicode
normalization. A repeated variable requires equality in all its positions.

## 5. Evaluation

A relation is a set. Start with the stated facts. For every assignment
that satisfies the body of a rule, add the head tuple. Repeat until no new
tuple can be added. Recursion can use a tuple derived in a previous round.
The set is finite because every value comes from a constant in the program.

Each head depends on every body relation. There must be a numbering of
relations in which a head is at least as high as each positive dependency
and strictly higher than each negated one. Reject any dependency cycle
through negation, even if a rule would derive nothing. Complete lower
levels before using their absence tests. A negated atom succeeds when
no tuple matches its constants and bound arguments, with each `_` matching
any value. The written order of conditions does not change the answer.

For LS proofs, prefix relation names with `$dl:`. A nullary relation is an
atom. Other relations are compounds. Symbols become LS atoms and numbers
become LS integers. Emit facts and forward rules in clause order. Give
named variables the names `V0`, `V1`, … in order of first positive occurrence.
Number anonymous variables separately from `_0`. Use positive atoms first,
then tests, then negated atoms, keeping the order within each group.
Translate the six comparisons in grammar order to `identical`,
`not_identical`, `lt`, `le`, `gt` and `ge`, and negation to `not`.
Append one query per requested relation, with distinct variables in
column order starting at `V0`. The [LS proof checker](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)
checks the answers against these clauses. The checker does not verify the
translation itself.

## 6. Answers

Return all tuples of the requested relations, including given facts, in
directive order. Within each relation sort tuples lexicographically by
columns from left to right, using increasing integer value or Unicode
code point order. Emit each tuple once. An empty relation contributes no
lines. A true nullary relation contributes one fact.

Write the original name followed by parentheses containing the column
values separated by a comma and one space. Write integers in decimal
without leading zeros or a plus sign, and zero as `0`. Quote symbols as
with JavaScript `JSON.stringify`. End every fact with a period and LF.
The output contains facts only. To reuse it as input, supply declarations
and output requests in another file.

## Appendix A. Example

```datalog
.decl edge(a:symbol, b:symbol)
.decl path(a:symbol, b:symbol)
edge("A", "B").
edge("B", "C").
path(X, Y) :- edge(X, Y).
path(X, Z) :- path(X, Y), edge(Y, Z).
.output path
```

```text
path("A", "B").
path("A", "C").
path("B", "C").
```
