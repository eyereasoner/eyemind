# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Notation3 specification

```text
Title:      Notation3 in eyemind
Version:    eyemind 1.5.15
Date:       2027-01-02
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Notation3 (N3) extends Turtle with formulas, variables and rules. The
W3C Notation 3 Community Group defines it. This specification states what
eyemind supports of that language, how it settles what the Community Group
leaves open, which extensions it adds, and where it differs. A document
compiles to Logic Script (LS), so that each answer can have a proof.

**Status of this document**

This document describes the version above. The
[conformance suite](https://eyereasoner.github.io/eyemind/n3-conformance/)
provides executable examples of its requirements.

**Related specifications** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Notation3 Language](https://w3c-cg.github.io/N3/spec/)
· [Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics)
· [Notation3 Builtin Functions](https://w3c-cg.github.io/N3/spec/builtins)

## Table of contents

- [1. Scope](#1-scope)
- [2. Documents](#2-documents)
- [3. Syntax](#3-syntax)
  - [3.1 Terms](#31-terms)
  - [3.2 Numbers](#32-numbers)
  - [3.3 Syntax extensions](#33-syntax-extensions)
- [4. Formulas](#4-formulas)
- [5. Rules](#5-rules)
  - [5.1 New individuals](#51-new-individuals)
  - [5.2 Queries and tables (extension)](#52-queries-and-tables-extension)
  - [5.3 Reasoning by cases (extension)](#53-reasoning-by-cases-extension)
- [6. Scopes and negation](#6-scopes-and-negation)
- [7. Built-ins](#7-built-ins)
  - [7.1 Community Group built-ins](#71-community-group-built-ins)
  - [7.2 Numeric types](#72-numeric-types)
  - [7.3 Additional built-ins (extension)](#73-additional-built-ins-extension)
- [8. Documents read by rules](#8-documents-read-by-rules)
- [9. Answers](#9-answers)
- [10. Differences and limits](#10-differences-and-limits)
- [Appendix A. Example](#appendix-a-example)

---

## 1. Scope

Three documents of the Community Group are the base of this specification:
[Notation3 Language](https://w3c-cg.github.io/N3/spec/) for the syntax,
[Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics) for
formulas and implication, and
[Notation3 Builtin Functions](https://w3c-cg.github.io/N3/spec/builtins),
the Final Community Group Report of 3 June 2026. They are Community Group
documents and not W3C Standards. The first two are drafts.

Those documents decide what N3 means. Where this one is silent, they apply.
Where the two disagree, [Section 10](#10-differences-and-limits) lists the
difference, and any other disagreement is an error in this specification or
in eyemind. A section marked as an extension describes what the Community
Group does not define. Other N3 reasoners may read an extension as ordinary
triples or refuse it.

The key words MUST, MUST NOT and MAY have the meaning defined in
[BCP 14](https://www.rfc-editor.org/info/bcp14) when they appear in
uppercase. An error ends processing. A processor MUST report it and MUST NOT
present a partial result as complete.

## 2. Documents

An N3 document is UTF-8 text in a file with the extension `.n3`. Several
documents form one program, whose statements are taken in input order. A
blank node label belongs to its document, and two documents that use the same
label mean different nodes. Each document has its own base IRI and prefixes.

RDF documents in the formats of eyemind can join N3 documents. Their triples
become statements. A named graph G becomes the statement
`G graph:content { ... }`, in which `graph:` stands for
`https://eyereasoner.github.io/eyemind/graph#`. Its triples are not asserted.

The base IRI is the IRI of the document until a directive changes it. Relative
references are resolved as RFC 3986 describes.

## 3. Syntax

The [Community Group grammar](https://w3c-cg.github.io/N3/grammar/n3)
applies. This summary uses brackets for optional text and braces for
repetition. The names in capitals are terminals of Turtle.

```text
document   = { statement "." | "PREFIX" PNAME_NS IRIREF | "BASE" IRIREF }
statement  = "@prefix" PNAME_NS IRIREF | "@base" IRIREF | triples
triples    = path [ properties ]
properties = verb objects { ";" [ verb objects ] }
objects    = path { "," path }
verb       = path | "<-" path | "a" | "has" path | "is" path "of"
           | "=" | "=>" | "<="
path       = item { ( "!" | "^" ) item }
item       = iri | blank | "?" name | literal | collection | formula
           | "[" properties "]" | "[" "id" iri properties "]"
collection = "(" { path } ")"
formula    = "{" [ statement { "." statement } [ "." ] ] "}"
```

`PREFIX` and `BASE` are case-insensitive and have no period. They can also
stand inside a formula. The keywords `a`, `has`, `is`, `of`, `true` and
`false` MAY be written with a leading `@`. A comment runs from `#`, outside an
IRI or string, to the end of the line, which a line feed, carriage return or
form feed marks.

| Written | Predicate |
| --- | --- |
| `a` | `rdf:type` |
| `=` | `owl:sameAs` |
| `=>` | `log:implies` |
| `<=` | `log:impliedBy` |

`S <- P O` and `S is P of O` both state `O P S`. A path is read from left to
right: `x!p` is a new blank node b with `x p b`, and `x^p` is a new blank node
b with `b p x`. The triples of a path belong to the formula in which the path
stands. A subject without properties adds only the triples inside it.

### 3.1 Terms

A term is an IRI, a blank node, a literal, a collection, a formula or a
variable, and any of them can stand as subject, predicate or object. `()` and
`rdf:nil` are the same term. A collection is one term and not a chain of
`rdf:first` and `rdf:rest` triples. A premise can still take it apart with
these two predicates, and a built-in that needs a list also accepts a blank
node that such triples describe.

Two IRIs are the same when their characters are the same after escapes and
relative references are resolved. Language tags are compared in lowercase.

`?x` is a universal variable of the whole statement in which it occurs,
however deep the formula that holds it. Two statements never share a variable.
A statement of data with a variable holds for every value of it.

### 3.2 Numbers

Integers and decimals are exact and have any size. Two spellings of one
decimal value, such as `1.10` and `1.1`, are the same term. An `xsd:double` or
`xsd:float` with a finite value keeps its datatype, and two spellings of one
value are the same term. `1`, `1.0` and `1.0e0` are three different terms with
the same value. `math:equalTo` compares values, and `log:equalTo` compares
terms.

A literal of another datatype keeps its lexical form. `"1"^^xsd:boolean` and
`true` are therefore different terms.

### 3.3 Syntax extensions

- The prefixes `rdf`, `rdfs`, `xsd`, `owl`, `log`, `math`, `string`, `list`,
  `time` and `crypto` need no declaration. A document can declare them
  differently.
- `@forAll :x.` and `@forSome :x.` from the 2008 Team Submission declare IRIs as
  universal and existential variables of the formula in which they stand. They
  precede its other statements, and `@forAll` precedes `@forSome`.
- `<<( s p o )>>` writes an RDF 1.2 triple term. `<< s p o >>` writes the same
  term here, and does not make a reifier. A language tag can end in `--ltr` or
  `--rtl`. `VERSION "1.2"` is read and has no effect.

## 4. Formulas

A formula between braces is a set of triples and also a term. It describes its
triples without stating them. A triple written twice counts once, and their
order has no meaning. IRIs inside a formula stand for themselves. A statement
`:a = :b` does not replace `:a` in a formula.

A blank node belongs to the innermost formula in which it is written. The label
`_:x` in a formula and `_:x` outside it are different nodes.

Two formulas are the same term when a one-to-one renaming of their own blank
nodes and their own variables makes their triples equal. A blank node can only
be renamed to a blank node and a variable to a variable. In a premise, a
formula in a triple matches a whole formula. A variable of the rule can take
any term inside it, but not one of the formula's own blank nodes or variables.

```text
:socrates :says { _:x a :Mortal }.
{ :socrates :says { _:y a :Mortal } } => { :test :first true }.
{ :socrates :says { ?y a :Mortal } } => { :test :second true }.
```

Only the first rule applies. A blank node says that somebody is mortal, and it
gives no value for `?y`. This follows the examples of non-entailment in the
Notation3 Semantics.

Equality holds wherever two terms meet: in a variable that a premise uses
twice, inside a list, and in `log:equalTo` and `log:notEqualTo`.
[Section 10](#10-differences-and-limits) gives the limits for formulas that a rule builds.

`true` and `{}` are the same as a premise or conclusion.

## 5. Rules

`{ P } => { C }` is a rule. For every value of its variables that makes the
triples of P hold, the triples of C hold too. A forward rule is applied until
nothing new follows. A blank node in P asks whether something exists.

`{ C } <= { P }` has the same meaning and is used on demand, when a premise asks
for a triple that matches C. What a backward rule supplies is not itself an
answer.

| Conclusion | Effect |
| --- | --- |
| `{ ... }` | Its triples are added. |
| `false` | The premise is a contradiction. When it holds, reasoning stops with an error. |
| `?g`, bound to a formula | The triples of that formula are added. |
| `{ { ... } => { ... } }` | The inner rule is added, with the values found for the outer variables. |

A premise is a conjunction, and the order of its triples has no logical
meaning. A built-in waits for the triples that supply its input. The statements
of a program can stand in any order.

A rule is also a statement whose subject and object are formulas. A premise can
therefore ask for rules with `=>` or with a variable predicate.

### 5.1 New individuals

A blank node of a conclusion says that something exists. So does a variable
that occurs only in the conclusion. If known terms already satisfy the whole
conclusion for the values found, the rule adds nothing. Otherwise it adds the
conclusion with a new blank node, which depends only on the rule and those
values.

```text
:ann a :Person.
:jo a :Person; :father :bob.
{ ?x a :Person } => { ?x :father _:f }.
```

This adds a father for `:ann` and none for `:jo`.

### 5.2 Queries and tables (extension)

`{ P } log:query { C }` selects the output. With at least one such statement in
the program, the answers are the triples of C for every way in which P holds,
and other conclusions are not written.

`[] log:table :p` remembers the answers of the backward rules that conclude
`:p`. A recursive rule for `:p` can then call itself first and still end.

### 5.3 Reasoning by cases (extension)

Four predicates on formulas state alternatives and ask what follows in every
case. [LS-SPEC Section 6.5](https://eyereasoner.github.io/eyemind/LS-SPEC#65-alternatives-and-cases)
defines their meaning.

| Predicate | Position | Meaning |
| --- | --- | --- |
| `{ A } log:or { B }` | a statement or the conclusion of a forward rule | A holds, or B, or both |
| `{ A } log:never true` | the same, and a premise | A is false |
| `{ A } log:certain true` | a premise | A holds in every case |
| `{ A } log:openCase ?case` | a premise | `?case` is a formula that describes a case without A |

Several triples in an alternative hold together. Several triples under
`log:never` cannot all hold. A further alternative stands in a formula of its
own, as in `{ A } log:or { { B } log:or { C } }`. A can also be
`{ A } log:never true`.

These formulas contain ordinary triples only, without built-ins, variable
predicates or blank nodes. In a conclusion, their variables MUST occur in the
premise. A triple that a case decides MUST NOT be asked for by a backward rule,
by `log:query`, or inside a negation or collection, except through
`log:certain` or `log:openCase`. A program that uses these predicates MUST NOT
conclude rules.

## 6. Scopes and negation

Four built-ins look into a scope.

| Built-in | Holds when |
| --- | --- |
| `S log:includes { P }` | P holds in S, for some values of its variables |
| `S log:notIncludes { P }` | P holds in S for no values |
| `(T { P } L) log:collectAllIn S` | L is the list of T for every way in which P holds in S |
| `({ P } { Q }) log:forAllIn S` | whenever P holds in S, Q does too |

The scope S is a formula, or a variable that another triple of the premise
binds to one. The triples of P and Q are then looked up among the triples of
that formula. No rules apply there. If S is a variable or blank node that the
premise uses nowhere else, the scope is the whole program with everything that
its rules conclude. A number, as in `1 log:notIncludes { P }`, also means the
whole program.

A question about the whole program waits until every rule that could contribute
to P has finished. This is only possible when no conclusion depends on its own
absence. A program without such an order is an error, except where LS-SPEC
Section 6.4 can order the chains of the facts themselves.

With `log:collectAllIn` a value is listed once for every way in which P holds,
so a value can occur more than once. A triple that the documents state twice counts once. The list is empty when there is none.
`log:forAllIn` holds when P holds for no values.

```text
{ ?x a :Bird. ?SCOPE log:notIncludes { ?x a :Penguin } } => { ?x :can :fly }.
```

## 7. Built-ins

A built-in is a predicate that a premise computes. It holds for the values that
its definition relates. In a conclusion or in data it is an ordinary
predicate. A built-in whose arguments do not have the type that it needs does
not hold, and this is not an error.

The input of a built-in comes from the other triples of the premise, in any
order. If a variable that it needs never gets a value, the built-in does not
hold. A built-in of which no variable occurs elsewhere in the premise, and
none has a value, holds and binds nothing.

A test, such as `math:greaterThan`, compares its two sides. Other built-ins
compute their object, and compare it when it is given. Numbers are compared by
value and strings by their characters.

### 7.1 Community Group built-ins

All 76 built-ins of Notation3 Builtin Functions are supported.

| Namespace | Built-ins |
| --- | --- |
| `crypto:` | `sha` |
| `list:` | `append`, `first`, `in`, `iterate`, `last`, `length`, `member`, `memberAt`, `remove` |
| `log:` | `collectAllIn`, `conclusion`, `conjunction`, `content`, `dtlit`, `equalTo`, `forAllIn`, `includes`, `langlit`, `notEqualTo`, `notIncludes`, `outputString`, `parsedAsN3`, `rawType`, `semantics`, `semanticsOrError`, `skolem`, `uri` |
| `math:` | `absoluteValue`, `acos`, `asin`, `atan`, `cos`, `cosh`, `degrees`, `difference`, `equalTo`, `exponentiation`, `greaterThan`, `lessThan`, `negation`, `notEqualTo`, `notGreaterThan`, `notLessThan`, `product`, `quotient`, `remainder`, `rounded`, `sin`, `sinh`, `sum`, `tan`, `tanh` |
| `string:` | `concatenation`, `contains`, `containsIgnoringCase`, `endsWith`, `equalIgnoringCase`, `format`, `greaterThan`, `lessThan`, `matches`, `notEqualIgnoringCase`, `notGreaterThan`, `notLessThan`, `notMatches`, `replace`, `scrape`, `startsWith` |
| `time:` | `day`, `hour`, `minute`, `month`, `second`, `timeZone`, `year` |

These points settle what the report leaves open:

- `list:iterate` and `list:memberAt` count from 0.
- `list:append` with one unknown list among two gives every split.
- The one-place functions of `math:` with an inverse also run from object to
  subject. `(A ?b) math:exponentiation C` gives the exponent.
- `math:rounded` rounds a half up, so 2.5 gives 3 and -2.5 gives -2.
- `math:remainder` has the sign of the dividend.
- A string argument can be an IRI or any literal, and stands for its characters.
  An integral decimal is written as an integer.
- `string:matches`, `notMatches`, `replace` and `scrape` use ECMAScript regular
  expressions with Unicode characters. In a replacement, `$1` is the first group
  and `\$` a dollar sign.
- `string:format` reads `%s`, `%d`, `%f`, `%e`, `%g` and `%%`, with a width and
  a precision.
- `time:second` gives the whole seconds.
- `log:conclusion` gives the formula with all that its own rules conclude. It
  does not see the rules around it.
- `log:rawType` gives `log:LabeledBlankNode` or `log:UnlabeledBlankNode` for a
  blank node, beside the four types of the report.

### 7.2 Numeric types

Operands are promoted to the first type of `xsd:integer`, `xsd:decimal`,
`xsd:float`, `xsd:double` that can hold them all, and the result has that type.
A derived integer type such as `xsd:byte` counts as `xsd:integer`. Integers
that do not divide exactly give a decimal, and so do the trigonometric and
other real functions of an integer or a decimal. `math:rounded`, `math:floor` and
`math:ceiling` give an integer.

| Premise | Value of `?x` |
| --- | --- |
| `(1 2) math:sum ?x` | `3` |
| `(1 2.5) math:sum ?x` | `3.5` |
| `(1 2.5e0) math:sum ?x` | `3.5e0` |
| `(4 2) math:quotient ?x` | `2` |
| `(1 4) math:quotient ?x` | `0.25` |
| `(0.1 0.2) math:sum ?x` | `0.3` |
| `(1.1 2) math:exponentiation ?x` | `1.21` |

Sums, differences, products, remainders, comparisons and powers with an
integer exponent that is not negative are exact for integers and decimals. A
quotient is exact when it has a finite number of decimals. Otherwise it is
rounded to at least 34 significant digits, to the nearest value and to an even
last digit for a tie, so `(1 3) math:quotient ?x` gives
`0.3333333333333333333333333333333333`. A negative integer exponent divides 1
by the power in the same way.

Logarithms, trigonometric functions and other powers are calculated with
binary64 numbers. Their result for integers and decimals is the shortest decimal
that reads back as that binary64 number. Such a result has about 16 correct
digits. A decimal or integer object that is known already therefore matches it
when the two differ by at most 10⁻¹⁵ times the result. An operand is rounded to the nearest
binary64 number when it is promoted to `xsd:float` or `xsd:double`. Division by
zero does not hold.

### 7.3 Additional built-ins (extension)

| Built-in | Meaning |
| --- | --- |
| `(L P) list:map R` | R lists the objects of P for the members of L |
| `list:rest`, `list:firstRest` | the list without its first element, and the pair of both |
| `list:notMember`, `list:reverse`, `list:sort`, `list:unique` | absence, reversal, standard order without repeats, first occurrences |
| `(Y X) math:atan2 A`, `(X B) math:logarithm N` | an angle, and a logarithm to base B |
| `math:integerQuotient`, `math:floor`, `math:ceiling` | division without fraction, rounding down and up |
| `math:sqrt`, `math:exp`, `math:ln`, `math:radians` | functions of one number |
| `math:min`, `math:max` | the least and greatest number of a list |
| `string:length`, `string:upperCase`, `string:lowerCase` | the number of characters, and letters of one case |
| `string:equalTo`, `string:notEqualTo` | comparison of characters |
| `(S I N) string:substring R` | N characters from position I, counted from 1; without N, the rest |
| `(S I) string:charAt C`, `(S I C) string:setCharAt R` | a character at position I, counted from 0 |
| `crypto:md5`, `crypto:sha1`, `crypto:sha256`, `crypto:sha512` | digests in lowercase hexadecimal |

`log:trace`, `time:localTime`, `time:gmTime` and `time:currentTime` are errors
in a premise, since the answers of a program depend only on its input.

## 8. Documents read by rules

`log:semantics`, `log:semanticsOrError` and `log:content` read the document that
their subject names. The processor reads these documents before it starts to
reason. The subject is therefore an IRI written in the premise, or a variable
that a triple of the same premise finds among the stated facts. An IRI that a
rule computes is not read, and the built-in then does not hold.

A file IRI is read from disk and an HTTP or HTTPS IRI from the web, if the
processor has access to them. A relative reference in the document is resolved
against its own IRI. The formula is what the document states, and it is not
asserted. For a document that cannot be read or parsed, `log:semantics` does
not hold. `log:semanticsOrError` gives a string that starts with
`error(dereference_failed,` or `error(parse_error,`.

`log:parsedAsN3` parses a string that is written in the program.

## 9. Answers

Without `log:query`, the answers are the triples that forward rules conclude
and that the input does not already state. The option `--all` adds the input.
The output is an N3 document with the prefixes that it uses. The order of its
triples has no meaning. A concluded rule is written as a rule.

If a triple with the predicate `log:outputString` is an answer, the output
consists of the objects of all such triples, ordered by subject, with numbers
first and by value. No triples are written then.

A proof cites the statements of the compiled LS program. LS-SPEC Sections 10
to 12 and 23 describe proofs and their check.

## 10. Differences and limits

| Community Group | eyemind |
| --- | --- |
| `xsd:float` has the precision of binary32. | An `xsd:float` is calculated as a binary64 number. |
| A literal keeps the characters between its quotes. | A number is written in one form for each value and type, so `"01"^^xsd:integer` becomes `1`. |
| A built-in whose constraints are not met is false. | One without any value or shared variable holds, as in the [Notation3 test suite](https://codeberg.org/phochste/notation3tests). |
| Regular expressions follow the Perl and Python style. | They follow ECMAScript. |
| `log:skolem` depends on the subject and the run. | It depends on the subject only, so that a repeated run gives the same IRI. |
| `math:sinh` has an example with a double as input and a decimal as result. | The result is a double with the same value, as the promotion rules say. |
| N3 can be embedded in HTML with `text/n3`. | Such elements are not read. |

A formula that a rule builds with a value from its premise, or that a built-in
makes, keeps the order of its triples and the names of its own blank nodes and
variables. `log:equalTo` and `log:notEqualTo` compare such a formula with
another one in any order and with other names. A variable that a premise uses
twice, and a formula inside a list, match it only when it is written the same way.

The Turtle 1.2 annotation syntax `{| ... |}` and the reifier syntax `~` are not
read. Reasoning can go on forever when rules keep making new terms. A processor
then reports a resource limit, and no answers.

eyemind passes the Notation3 test suite, whose results are part of the
[test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md).

## Appendix A. Example

This appendix is informative.

```text
@prefix : <https://example.org/> .

:ann :parent :bob .
:bob :parent :carl .

{ ?x :parent ?y } => { ?x :ancestor ?y } .
{ ?x :parent ?y . ?y :ancestor ?z } => { ?x :ancestor ?z } .
{ ?x :ancestor ?z . ?SCOPE log:notIncludes { ?z :parent ?c } } => { ?z a :Youngest } .
```

The answers are:

```text
@prefix : <https://example.org/> .

:ann :ancestor :bob .
:bob :ancestor :carl .
:ann :ancestor :carl .
:carl a :Youngest .
```

The first rule turns every parent into an ancestor, and the second one follows
the chain. The third rule asks about the whole program, and waits until the
parents are known.
