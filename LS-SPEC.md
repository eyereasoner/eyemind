# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logic Script (LS) specification

```text
Title:      The Logic Script (LS) language and proof format
Version:    eyemind 1.4.13
Date:       2026-12-30
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Logic Script (LS) defines a common model for facts, rules, queries and
proofs. A reasoner derives conclusions from a program. A checker verifies
those conclusions against the program and the evidence in a proof.

This specification defines both roles, the required JSON-LD input
notation, the optional JavaScript notation, and the data formats for
conclusions, proofs and check reports.

**Status of this document**

This is the LS specification for the eyemind release identified above.
The [conformance requirements](#13-conformance) define what an
implementation can claim. The [conformance suite](https://eyereasoner.github.io/eyemind/ls-conformance/)
provides executable tests for a selection of those requirements.

**Related specifications** · [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)
· [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)
· [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC)
· [Notation3](https://eyereasoner.github.io/eyemind/N3-SPEC)

## Table of contents

- [1. Scope and conventions](#1-scope-and-conventions)
  - [1.1 Scope](#11-scope)
  - [1.2 Requirements and notation](#12-requirements-and-notation)
  - [1.3 Terminology](#13-terminology)
- [2. Terms](#2-terms)
  - [2.1 Kinds of terms](#21-kinds-of-terms)
  - [2.2 Lists](#22-lists)
  - [2.3 Identity and unification](#23-identity-and-unification)
  - [2.4 Standard order](#24-standard-order)
- [3. Program syntax](#3-program-syntax)
  - [3.1 Scripts](#31-scripts)
  - [3.2 Names](#32-names)
  - [3.3 Term construction](#33-term-construction)
  - [3.4 Statements](#34-statements)
  - [3.5 Clause constraints and numbering](#35-clause-constraints-and-numbering)
- [4. Goals and primitives](#4-goals-and-primitives)
  - [4.1 Goal syntax](#41-goal-syntax)
  - [4.2 Controls](#42-controls)
  - [4.3 Primitives](#43-primitives)
- [5. Arithmetic](#5-arithmetic)
  - [5.1 Expressions](#51-expressions)
  - [5.2 Functions and arities](#52-functions-and-arities)
  - [5.3 Numeric results](#53-numeric-results)
  - [5.4 Arithmetic errors and limits](#54-arithmetic-errors-and-limits)
- [6. Rule structure](#6-rule-structure)
  - [6.1 Dependencies and stratification](#61-dependencies-and-stratification)
  - [6.2 Inline rule templates](#62-inline-rule-templates)
  - [6.3 Source rule inspection](#63-source-rule-inspection)
  - [6.4 Chain stratification](#64-chain-stratification)
  - [6.5 Alternatives and cases](#65-alternatives-and-cases)
- [7. Semantics](#7-semantics)
  - [7.1 Herbrand interpretation](#71-herbrand-interpretation)
  - [7.2 Variables and witnesses](#72-variables-and-witnesses)
  - [7.3 Positive least model](#73-positive-least-model)
  - [7.4 Negation and collection](#74-negation-and-collection)
  - [7.5 Sets and operational behavior](#75-sets-and-operational-behavior)
  - [7.6 Termination and proof claims](#76-termination-and-proof-claims)
- [8. Evaluation and conclusions](#8-evaluation-and-conclusions)
  - [8.1 Goal search](#81-goal-search)
  - [8.2 Forward evaluation and witnesses](#82-forward-evaluation-and-witnesses)
  - [8.3 Resource bounds](#83-resource-bounds)
  - [8.4 External goals](#84-external-goals)
  - [8.5 Contradictions](#85-contradictions)
  - [8.6 Reported conclusions](#86-reported-conclusions)
  - [8.7 Proof generation](#87-proof-generation)
- [9. Document syntax and canonical text](#9-document-syntax-and-canonical-text)
  - [9.1 Accepted document syntax](#91-accepted-document-syntax)
  - [9.2 Canonical atoms, numbers, variables and lists](#92-canonical-atoms-numbers-variables-and-lists)
  - [9.3 Canonical compounds](#93-canonical-compounds)
  - [9.4 Variable scope in output](#94-variable-scope-in-output)
- [10. Proof documents](#10-proof-documents)
  - [10.1 Structure](#101-structure)
  - [10.2 Steps](#102-steps)
  - [10.3 Certificate](#103-certificate)
- [11. Proof checking](#11-proof-checking)
  - [11.1 What a checked proof establishes](#111-what-a-checked-proof-establishes)
  - [11.2 Original questions](#112-original-questions)
  - [11.3 Answering calls](#113-answering-calls)
  - [11.4 Replaying derived facts](#114-replaying-derived-facts)
  - [11.5 Deciding the claims](#115-deciding-the-claims)
  - [11.6 Nothing unused](#116-nothing-unused)
- [12. Check reports](#12-check-reports)
- [13. Conformance](#13-conformance)
- [14. Security](#14-security)
- [15. JSON-LD notation](#15-json-ld-notation)
- [16. Logic Script files](#16-logic-script-files)
  - [16.1 The context](#161-the-context)
  - [16.2 Programs and statements](#162-programs-and-statements)
- [17. JSON-LD patterns](#17-json-ld-patterns)
  - [17.1 Graph patterns](#171-graph-patterns)
  - [17.2 Variables and blank nodes](#172-variables-and-blank-nodes)
  - [17.3 Named graphs](#173-named-graphs)
  - [17.4 Goals](#174-goals)
  - [17.5 Logical terms](#175-logical-terms)
  - [17.6 Graph terms](#176-graph-terms)
- [18. Evaluating the loaded program](#18-evaluating-the-loaded-program)
  - [18.1 Rules and queries](#181-rules-and-queries)
  - [18.2 Controls and primitives](#182-controls-and-primitives)
  - [18.3 RDF functions](#183-rdf-functions)
- [19. Meaning of the loaded program](#19-meaning-of-the-loaded-program)
  - [19.1 Documents and their datasets](#191-documents-and-their-datasets)
  - [19.2 Terms and interpretations](#192-terms-and-interpretations)
  - [19.3 Solutions](#193-solutions)
  - [19.4 Statements as sentences](#194-statements-as-sentences)
  - [19.5 Models](#195-models)
  - [19.6 Answers and conclusions](#196-answers-and-conclusions)
  - [19.7 Relation to other languages](#197-relation-to-other-languages)
- [20. Loading Logic Script files](#20-loading-logic-script-files)
- [21. Export to JSON-LD](#21-export-to-json-ld)
- [22. JSON-LD conclusions](#22-json-ld-conclusions)
- [23. JSON-LD proofs and check reports](#23-json-ld-proofs-and-check-reports)
  - [23.1 Proof documents](#231-proof-documents)
  - [23.2 Reading a proof](#232-reading-a-proof)
  - [23.3 Check reports](#233-check-reports)
- [24. Selective disclosure](#24-selective-disclosure)
  - [24.1 Programs and roles](#241-programs-and-roles)
  - [24.2 Common encodings](#242-common-encodings)
  - [24.3 Issuing credentials](#243-issuing-credentials)
  - [24.4 Holder search and policy](#244-holder-search-and-policy)
  - [24.5 Presentation format](#245-presentation-format)
  - [24.6 Integer comparisons](#246-integer-comparisons)
  - [24.7 Range proofs](#247-range-proofs)
  - [24.8 Verification](#248-verification)
  - [24.9 Revocation](#249-revocation)
  - [24.10 Threat model](#2410-threat-model)
  - [24.11 Single-use credentials](#2411-single-use-credentials)
- [Appendix A. Document grammar](#appendix-a-document-grammar)
- [Appendix B. Example](#appendix-b-example)
- [Appendix C. JSON-LD examples](#appendix-c-json-ld-examples)
- [Appendix D. Design notes on JSON-LD](#appendix-d-design-notes-on-json-ld)
- [Appendix E. JSON-LD glossary](#appendix-e-json-ld-glossary)

---

## 1. Scope and conventions

### 1.1 Scope

A **program** is a collection of statements. Both input notations
produce the same program model.

| Notation | Processing model | Support |
| --- | --- | --- |
| [Logic Script files](#16-logic-script-files) | Interpret JSON-LD data as statements using Sections [15](#15-json-ld-notation)–[17](#17-json-ld-patterns). | Required |
| [JavaScript](#3-program-syntax) | Execute statement calls to construct clauses. | Optional |

Sections [4](#4-goals-and-primitives)–[12](#12-check-reports) define
goals, rules, semantics, evaluation and proofs for both notations.
Sections [18](#18-evaluating-the-loaded-program)–[23](#23-json-ld-proofs-and-check-reports)
apply this model to RDF data and JSON-LD results.

**Data boundary.** Conclusions, proofs and check reports are data
documents. A reader MUST parse their expressions without executing them.

**Implementation boundary.** Implementations choose their programming
language, architecture and data structures. Command-line options, exit
codes, library APIs, browser interfaces, installation, release procedures
and additional input formats are outside this specification. Separate
specifications define how Logical English, Prolog and Datalog compile to LS.

### 1.2 Requirements and notation

**Requirement levels.** The key words MUST, MUST NOT, REQUIRED, SHALL,
SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, NOT RECOMMENDED, MAY and
OPTIONAL have the meanings defined in [BCP 14](https://www.rfc-editor.org/info/bcp14)
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119) and
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear
in uppercase as shown here.

**Normative text.** Unless identified as informative, grammar,
definitions and processing rules specify required behavior even when
they contain no requirement keyword. Examples and notes illustrate
those rules. An algorithm defines its observable behavior, including
any specified ordering, error conditions and restrictions on processing.

**Errors.** An error terminates processing of the affected program or
document. The processor MUST report the error and MUST NOT present a
partial result as complete. Diagnostic wording is informative.

**Metasyntax.** Subscripts distinguish arguments.

| Symbol | Meaning |
| --- | --- |
| `T`, `G` | A term, a goal |
| `Body`, `Head` | A premise, a conclusion |
| `T1, ..., Tn` | Comma-separated arguments |
| `[Head, ...Tail]` | A list with a tail. Only in this position is `...` literal. |
| `name/arity` | A predicate or constructor with the specified number of arguments |

Code blocks marked `js` use actual syntax. Sections
[2](#2-terms)–[12](#12-check-reports) use the shorter JavaScript notation.
[Section 21](#21-export-to-json-ld) maps statements and terms to JSON-LD.

### 1.3 Terminology

The defining section takes precedence over its glossary entry.

**Terms and matching**

- **Term**: an atom, a number, a variable or a compound ([Section 2.1](#21-kinds-of-terms)).
- **Substitution**: an assignment of terms to variables.
- **Instance**: the result of applying a substitution to a term or clause.
- **Ground**: containing no variable.
- **Identical**: having the same atom text, numeric kind and value (including
  the sign of a floating-point zero), variable identity, or compound
  constructor with pairwise identical arguments.
- **Renamed apart**: with fresh variables, preserving all sharing within
  the renamed terms and avoiding capture of other variables.
- **Anonymous variable**: an occurrence of `_`, or a variable named `_`
  followed by digits; inside a negation it stands for any value (Sections
  [3.3](#33-term-construction) and [4.2](#42-controls)).
- **Canonical text**: the one spelling a writer gives a term (Sections [9.2](#92-canonical-atoms-numbers-variables-and-lists)
  and [9.3](#93-canonical-compounds)).
- **Document**: a sequence of expressions in the data syntax of [Section 9](#9-document-syntax-and-canonical-text),
  read without executing it.

**Programs**

- **Logic Script file**: a JSON-LD document that states a program's
  statements ([Section 16](#16-logic-script-files)).
- **Clause**: a fact, a forward rule or a backward rule, stated by `fact`,
  `implies`, `restricted` or `implied_by` ([Section 3.4](#34-statements)) and
  numbered from 1 in statement order ([Section 3.5](#35-clause-constraints-and-numbering)).
  A query is a forward rule with the head `'true'`, a contradiction one with
  the head `'false'`.
- **Head** and **body**: the conclusions of a clause, and its premises.
- **Goal**: an atom, a compound, a variable bound to one of them, or a
  conjunction of goals, to be solved ([Section 4.1](#41-goal-syntax)).
- **Control**: `and`, `or`, `not`, `call`, `once`, `when_ground`, `findall`
  or `findall_sorted` ([Section 4.2](#42-controls)). A **negation** is a `not(G)`
  goal and a **collection** a `findall(T, G, L)` or `findall_sorted(T, G, L)`
  goal.
- **Primitive**: a built-in goal such as `is` or `atom_concat` ([Section 4.3](#43-primitives)).
- **Rank** and **stratum**: a clause's rank is at least that of every
  clause it depends on, and above that of every clause a negation or
  collection in its body depends on; a stratum is the forward rules of one
  rank ([Section 6.1](#61-dependencies-and-stratification)).
- **Rule template**: a rule written in a forward rule's conclusion; that
  forward rule is its **generator** ([Section 6.2](#62-inline-rule-templates)).
- **Captured variable**: a template variable that also occurs in its
  generator's body or ordinary heads ([Section 6.2](#62-inline-rule-templates)).
- **Appended clause**: the clause compiled from a template, numbered after
  the stated clauses ([Section 6.2](#62-inline-rule-templates)).
- **Rule instance**: an appended clause with its captured variables bound by
  one solution of its generator ([Section 6.2](#62-inline-rule-templates)).
- **Source inspection**: an `implies` or `implied_by` goal, which matches the
  program's own rules as data ([Section 6.3](#63-source-rule-inspection)).

**Runs**

- **Run**: one evaluation of a program: forward reasoning, then any goals
  ([Section 8](#8-evaluation-and-conclusions)).
- **Derived fact**: a fact a forward rule adds during a run ([Section 8.2](#82-forward-evaluation-and-witnesses)).
- **Firing**: one solution of a forward rule's body, with the instance of
  its heads it gives ([Section 8.2](#82-forward-evaluation-and-witnesses)).
- **Witness** or **Skolem term**: the term `skolem(Rule, Variable,
  Arguments)` a firing gives a head variable its body leaves unbound
  (Sections [7.2](#72-variables-and-witnesses) and [8.2](#82-forward-evaluation-and-witnesses)).
- **External goal**: a goal given to a run from outside the program
  ([Section 8.4](#84-external-goals)).
- **Halt**: the end of a run that concludes `'false'`
  ([Section 8.5](#85-contradictions)).
- **Conclusion**: a term reported by a run ([Section 8.6](#86-reported-conclusions)).
- **Reasoner**: a processor that evaluates programs and checks its generated
  proofs before returning them ([Section 8.7](#87-proof-generation)).
- **Checker**: a processor that verifies proof documents against a supplied
  program, without using reasoning to fill missing derivations ([Section 11](#11-proof-checking)).

**Proofs**

- **Proof document**: a document recording how a run's conclusions follow
  from the program ([Section 10](#10-proof-documents)). Its **claims** are its statements other
  than `step/4`, `derived/2` and `called/2` ([Section 10.1](#101-structure)).
- **Step**: `step(Goal, By, Bindings, Uses)`, the firing of a rule, or the
  solution of a control, that justifies one goal; its **uses** are the goals
  that justify it ([Section 10.2](#102-steps)).
- **Call table**: `called(Call, Answers)`, every answer of one call, in order
  ([Section 10.3](#103-certificate)).
- **Listing**: `derived(Pattern, Facts)`, every fact a run derived for one
  relation, in order ([Section 10.3](#103-certificate)).
- **Certificate**: the call tables and listings of a proof ([Section 10.3](#103-certificate)).
- **Original question**: each external goal; without external goals, the
  body of each query; without queries, each ordinary forward head
  ([Section 11.2](#112-original-questions)).
- **Replay**: re-executing the firing a step records, from its source rule,
  with the bindings of each point of the search ([Section 11.4](#114-replaying-derived-facts)).
- **Checks**: of a proof, that the checker finds no failure
  ([Section 11.1](#111-what-a-checked-proof-establishes)).
- **Check report**: what a checker writes: the claims, any failures and a
  verdict ([Section 12](#12-check-reports)).

## 2. Terms

### 2.1 Kinds of terms

A term is one of the following, shown in document syntax; program
construction is in [Section 3.3](#33-term-construction).

| Kind | Meaning | Examples |
| --- | --- | --- |
| Atom | Character text. | `'socrates'`, `'human'` |
| Integer | An exact integer of unbounded size. | `42`, `-7` |
| Float | A finite IEEE-754 binary64 value. | `0.5`, `2.0`, `1e+22` |
| Variable | A named logical variable. | `X`, `_Rest` |
| Compound | An atom naming a constructor and one or more argument terms. | `parent('alice', 'bob')` |

An atom used as a predicate has arity 0; a compound's name and arity identify
its constructor. Atoms and numbers are **atomic** terms. Integers and floats
are distinct: `1` and `1.0` MUST NOT unify. Booleans, `null`, `undefined`,
infinities and NaN are not terms; nonfinite numeric values MUST be rejected.

### 2.2 Lists

Lists use bracket syntax:

| Form | Meaning |
| --- | --- |
| `[]` | Empty list. |
| `[T1, ..., Tn]` | List of `n` elements, for `n >= 1`. |
| `[Head, ...Tail]` | One element followed by a tail. The comma before `...` is required. |
| `[T1, ..., Tn, ...Tail]` | Several elements followed by a tail. |

`[1, 2]` and `[1, ...[2]]` denote the same list. A **proper list** ends in
`[]`; a variable tail gives an **open list**, and a non-list tail an
**improper list**. Only the final item may be a spread tail: a program that
spreads a logical variable or compound earlier, as in `[...T, 1]`, MUST
raise an error. Program spreads also follow [Section 3.3](#33-term-construction).
In document syntax, `[...Tail]` denotes `Tail` itself.

The empty list is the atom `'[]'`. To `functor` and `univ`, a non-empty list
is a compound named `'.'` of arity 2 whose arguments are its head and tail;
this is its structure, not another written syntax. A character list contains
one-character atoms.

In a goal position, a non-empty proper list denotes a conjunction
([Section 4.1](#41-goal-syntax)); inside an ordinary argument it is list
data.

### 2.3 Identity and unification

Unification operates on finite trees. The unifier MUST apply the
**occurs check**. A binding fails if the proposed value contains the
variable being bound.

| Operands | Condition for unification |
| --- | --- |
| Atoms | Equal text |
| Numbers | Same numeric kind and equal value |
| Compounds | Same name and arity, with pairwise unifiable arguments |
| Nonempty lists | Unifiable heads and unifiable tails |

**Signed zero.** The floats `0.0` and `-0.0` unify and compare equal.
Their canonical texts differ, so they are distinct under identity.
This distinction also applies inside compounds and lists. No assertion
about a relationship between terms changes their identity.

### 2.4 Standard order

The standard order places variables first, then numbers, atoms and
compounds:

- Variables are ordered by the code points of their names. Fresh variables
  from renaming apart have unspecified names, so programs SHOULD NOT depend
  on their relative order.
- Numbers are ordered by exact value across both kinds. A float precedes an
  integer of equal value; signed floating-point zeros compare equal.
- Atoms are ordered by Unicode code point.
- Compounds are ordered by arity, then name, then arguments from left to
  right. Lists follow their compound structure ([Section 2.2](#22-lists)).

In these comparisons a lone UTF-16 surrogate is its own code point, and a
valid surrogate pair is one supplementary code point. Terms that compare
equal can still differ in identity ([Section 2.3](#23-identity-and-unification)).
Sorted collections keep the search order of ties
([Section 4.2](#42-controls)); tabled calls break ties by canonical text
([Section 8.1](#81-goal-search)).

## 3. Program syntax

Sections [3.1](#31-scripts)–[3.3](#33-term-construction) define the
JavaScript notation, which is optional for implementations
([Section 13](#13-conformance)). Sections [3.4](#34-statements) and
[3.5](#35-clause-constraints-and-numbering) define the statements and their
constraints, which Logic Script files state in JSON-LD
([Section 16](#16-logic-script-files)).

### 3.1 Scripts

The optional JavaScript notation accepts one or more non-strict scripts.
A script can use JavaScript declarations, expressions, functions and
control flow to construct clauses. The statements and term constructors
defined here are available without imports.

1. Process scripts in input order.
2. Execute each script in its own scope. Declarations do not carry over
   to another script. Apply [Section 3.2](#32-names) independently in
   each scope.
3. Record clauses in the order that statement calls occur during
   execution.

The supplied names are the statements of [Section 3.4](#34-statements),
`forward`, `backward`, `preds`, `vars`, `struct`, `float`, the controls and
primitives of [Section 4](#4-goals-and-primitives), and the atom `fail`. An
embedding MAY supply additional library names; their operations, and
programs that depend on them, are outside this specification.

### 3.2 Names

A name a script does not declare or assign is resolved as follows:

1. a supplied name ([Section 3.1](#31-scripts)) has that meaning;
2. the JavaScript globals `Math`, `JSON`, `BigInt`, `Infinity`, `NaN`,
   `undefined`, `console`, `globalThis`, `parseInt`, `parseFloat`, `isNaN`
   and `isFinite` keep their meaning;
3. any other name beginning with an ASCII uppercase letter or `_` is the
   variable of that name, so `Date`, `Map` and `Object` are variables
   (`globalThis.Date` still reaches the global);
4. any other name is the predicate of that name: called with arguments it
   builds the compound of that name; called without arguments or used
   uncalled, it is the atom of that name.

A program MAY name predicates and variables explicitly, as in
`const [p, q] = preds('p q')` and `const [X, Y] = vars('X Y')`; a single
name gives the predicate or variable itself rather than an array. It MUST do
so for a predicate named like a name of rules 1 or 2, and for a variable
whose name begins with a lowercase letter.

`preds` and `vars` take a string of names separated by spaces or commas.
Each name MUST be an ASCII identifier and MUST NOT be a reserved JavaScript
word. `preds` MUST also reject control and primitive names and the reserved
names `step`, `derived`, `called`, `activated`, `forward`, `backward`,
`struct`, `implies` and `implied_by`.

A top-level expression statement that calls a predicate of rule 4, such as a
misspelled `fcat(p(1))`, states nothing; a loader MUST report it as an
error. Only top-level statements are checked: inside a function or a block,
such a call builds a term the script discards, and a loader MAY accept it.

### 3.3 Term construction

Program expressions construct terms as follows; reading a data document is
different ([Section 9.1](#91-accepted-document-syntax)).

| Program expression | Term constructed |
| --- | --- |
| A JavaScript string, such as `'alice'` | Atom. |
| A `BigInt` literal, such as `42n` | Exact integer. |
| An integral finite number, such as `2` or `2.0` | Integer. |
| A non-integral finite number, such as `0.5` | Float. |
| `float(N)`, where `N` is a finite JavaScript number | Float, including an integral value or signed zero. |
| An implicit variable name, such as `X` | Variable ([Section 3.2](#32-names)). |
| `p(T1, ..., Tn)`, with `n >= 1` | Compound named `p`, when `p` is a predicate constructor. |
| `p` or `p()` | Atom `p`, when `p` is a predicate constructor. |
| `struct(Name, T1, ..., Tn)` | Compound with the atom name `Name`; `struct(Name)` gives the atom. |
| `[]`, `[T1, ..., Tn]`, `[Head, ...Tail]` | Lists ([Section 2.2](#22-lists)). |

So `2.0` in a program is an integer, and `float(2)` the float `2.0`. Applied
to anything other than a JavaScript number, such as a `BigInt`, a string or
a variable, `float(...)` is the ordinary compound `float/1`, the arithmetic
function of [Section 5.2](#52-functions-and-arities): `is(Y, float(2n))`
binds `Y` to `2.0`. An integer outside JavaScript's exact number range needs
a `BigInt` literal, such as `9007199254740993n`. The first argument of
`struct` MUST be a JavaScript string.

In `[Head, ...Tail]`, a logical variable or compound `Tail` supplies the
tail term, and a JavaScript array supplies its elements. Spreading a
JavaScript string iterates its characters and gives no atom tail; use
`struct('.', Head, Tail)` for an atom or numeric tail. Documents write any
tail term in bracket-tail syntax, without executing a spread.

Each `_` in a clause is a distinct anonymous variable, named `_0`, `_1`, ...
in textual order, skipping names already used in the clause; proof bindings
use these names. Programs SHOULD NOT name their own variables `_` followed
by digits, which negation treats as anonymous.

Operators do not construct logical terms. An operator applied to a variable,
compound or predicate constructor, such as `X + 1` or `X > 1`, MUST raise
an error identifying the term form to write: `add(X, 1)` or `gt(X, 1)`. On
ordinary JavaScript values, operators keep their JavaScript meaning and run
before any term exists: `3 + 4` arrives as the number 7, and `1 < 2` as a
boolean, which is not a term. So JavaScript arithmetic can lose integer
precision (`2 ** 60 + 1`) or the integer–float distinction (`0.5 + 0.5`
gives the integer 1); programs SHOULD compute with `is` and the functions of
[Section 5](#5-arithmetic), such as `is(Y, add(3, 4))`.

### 3.4 Statements

The statements, with their type in a Logic Script file
([Section 16.2](#162-programs-and-statements)):

| Form | JSON-LD type | Meaning |
| --- | --- | --- |
| `fact(T)` | `Fact` | State one fact with head `T` and no body. |
| `implies(Body, Head)` | `Rule` | State a forward rule. `Body` is a goal or a non-empty array of goals; `Head` is one head or a non-empty array of heads. |
| `implied_by(Head, Body)` | `BackwardRule` | State a backward rule with one head. `Body` is a goal or a non-empty array of goals. |
| `restricted(Body, Head)` | `RestrictedRule` | State a restricted forward rule: as `implies`, but a firing whose heads some known values already satisfy is not applied ([Section 7.2](#72-variables-and-witnesses)). |
| `query(G)` | `Query` | Report the successful instances of `G`. An array denotes one conjunction. |
| `contradiction(G)` | `Contradiction` | Halt with conclusion `'false'` when `G` succeeds. An array denotes one conjunction. |
| `facts_from(Path)` | `FactsFrom` | Read a document from a path and state one fact per expression. |
| `facts_from({text: Text})` |  | Read a document from a string and state one fact per expression. |
| `tabled(Name, Arity)` | `Tabled` | Table the calls of the relation `Name/Arity` ([Section 8.1](#81-goal-search)). |

In the JavaScript notation, `implies`, `implied_by` and `restricted` take
exactly two arguments; `fact`, `query` and `contradiction` also have
variadic forms:

```js
fact(p('a'), p('b'))      // Two facts: fact(p('a')); fact(p('b')).
query(p(X), q(X))         // One query: query([p(X), q(X)]).
contradiction(p(X), q(X)) // One conjunction that triggers a contradiction.
```

`fact(T1, ..., Tn)` states `n` independent facts in argument order, and
`fact()` none. `query(G1, ..., Gn)` and `contradiction(G1, ..., Gn)` form
one conjunctive body and require `n >= 1`: `query()` and `contradiction()`
MUST be rejected. A small program:

```js
fact(parent('alice', 'bob'))
fact(parent('bob', 'carol'))
implies([parent(X, Y), parent(Y, Z)], grandparent(X, Z))
query(grandparent(X, Z))
```

Queries and contradictions are forward rules with the heads `'true'` and
`'false'`; [Section 8](#8-evaluation-and-conclusions) defines how they
report and halt. `implies` and `implied_by` also return rule values; such a
value embedded in another statement contributes a template or inspection
pattern ([Section 6](#6-rule-structure)) instead of a separate clause.

`facts_from` MUST read its input by [Section 9.1](#91-accepted-document-syntax)
and MUST NOT execute it; it only states facts. A path requires file access;
a text string does not. A proof record, a term `step/4`, `derived/2`,
`called/2` or `activated/2`, is stated as the fact `proof_record(Record)`,
since those names are reserved ([Section 3.5](#35-clause-constraints-and-numbering));
every other term is stated as it is. So reading a proof or a check report
gives its claims, records and verdict as facts. A JSON input is one an
implementation writes: a proof or check report in JSON-LD, read as the
document it holds, or JSON-LD conclusions, read as the terms of their
answers.

`tabled(Name, Arity)` states no clause; it makes every call to the relation
`Name/Arity` a **tabled call**. It MUST be rejected unless `Name` is an atom,
`Arity` a nonnegative integer, and the relation is not a primitive, a
control, `'true'`, `'false'` or a relation reserved by
[Section 3.5](#35-clause-constraints-and-numbering). Declaring a relation
more than once is the same as declaring it once, and a program MAY table a
relation it states no clause for.

### 3.5 Clause constraints and numbering

Clauses are numbered from 1 in statement order, after excluding embedded
rule calls ([Section 6.2](#62-inline-rule-templates)). The clauses of a
Logic Script file are those [Section 20](#20-loading-logic-script-files)
compiles its statements to. A multi-argument `fact` gives one clause per
argument; a `tabled` statement is no clause and takes no number.

A clause MUST be rejected when:

- a head is not an atom or compound, or is a list, the atom `'[]'` or a
  `'.'/2` compound, which as a goal would be a conjunction
  ([Section 4.1](#41-goal-syntax)) and never call the clause;
- a head uses `step/4`, `derived/2` or `called/2`, reserved for proof
  documents, or explicitly states the reserved predicate `activated/2`;
- a head is a primitive or control, except the head `'true'` of a query or
  `'false'` of a contradiction, and alternatives
  ([Section 6.5](#65-alternatives-and-cases)); `implies` MUST NOT conclude
  either atom;
- a body goal is not a variable, atom or compound, or is an empty or
  non-proper list in a goal position.

Conjunctive bodies are flattened to their ordered goals; conjunctive forward
heads keep their order. Only a forward rule may have several heads;
backward templates with several heads are expanded as
[Section 6.2](#62-inline-rule-templates) defines. Reserved template and
inspection forms are permitted only where [Section 6](#6-rule-structure)
specifies.

## 4. Goals and primitives

### 4.1 Goal syntax

A goal is an atom, a compound, a variable that will denote a callable
term, or a nonempty proper array of goals. Numbers, empty arrays and
open or improper lists are invalid in goal position.

**Syntactic normalization.** Apply these rules to arrays in goal
positions, including those in goal text.

| Input | Normalized goal |
| --- | --- |
| `[p(X)]` | `p(X)` |
| `[p(X), q(X)]` | `and(p(X), q(X))` |
| `[p(X), q(X), r(X)]` | `and(and(p(X), q(X)), r(X))` |

In general, fold the array from the left with `and`. For example, a
solution of `once([p(X), q(X)])` with `X` bound to `1` is written
`once(and(p(1), q(1)))`.

**Runtime calls.** A variable used as a goal MUST be bound when called.
While unbound, it [waits](#81-goal-search). A numeric binding MUST raise
an error. For an atom or compound, call the bound term directly. In
particular, a list obtained at runtime is a `'.'/2` compound and has no
solution. The array normalization above applies only to syntax.

An array denotes a conjunction in these positions:

- a rule body and each argument of `query` or `contradiction`;
- each argument of `and`, `or`, `not`, `call` and `once`, and the second
  argument of `when_ground`;
- the second argument of `findall` and `findall_sorted`;
- both arguments of a rule template or source inspection pattern.

In a forward head it denotes several conclusions. Elsewhere an array is list
data:

```js
query([p(X), q(X)])         // Conjunction of two goals.
query(p([X, Y]))            // One goal with a list argument.
implies(p(X), [q(X), r(X)]) // Two heads.
```

`and`, `or` and `not` are controls in goal contexts; as arithmetic terms
they have the meanings of [Section 5](#5-arithmetic).

[Section 6.1](#61-dependencies-and-stratification) restricts unbound
callable variables and forward dependencies. A goal whose name and arity
identify no control, primitive, inspection form or clause head has no
solution.

### 4.2 Controls

| Control | Term | Meaning |
| --- | --- | --- |
| `and(A, B)`, `[A, B]` | `and(A, B)` | Conjunction: solve `A`, then `B`. |
| `or(A, B)` | `or(A, B)` | Disjunction: the solutions of `A`, then those of `B`. |
| `not(G)` | `not(G)` | Negation: succeeds once, binding nothing, when `G` has no solution. When the negation is solved, every variable of `G` MUST be bound except anonymous ones, which stand for any value: `not(q(X, _))` succeeds when `q(X, Y)` has no solution for any `Y`. While a named variable of `G` is unbound, the negation waits ([Section 8.1](#81-goal-search)). |
| `call(G)` | `call(G)` | The solutions of `G`. |
| `once(G)` | `once(G)` | The first solution of `G`. |
| `when_ground(Ts, G)` | `when_ground(Ts, G)` | The solutions of `G`, where `Ts` MUST be a proper list of terms. While no term of `Ts` is ground, it waits; when nothing else in its body can run, it runs even so ([Section 8.1](#81-goal-search)). |
| `findall(T, G, L)` | `findall(T, G, L)` | Unifies `L` with the list of instances of `T`, one per solution of `G`, in order, each renamed apart. |
| `findall_sorted(T, G, L)` | `findall_sorted(T, G, L)` | As `findall`, with the list sorted in the standard order ([Section 2.4](#24-standard-order)), any two variables comparing equal. Items that compare equal keep their search order; repeated items are kept. |

Anonymous variables are `_` occurrences and source variables named `_`
followed by digits ([Section 3.3](#33-term-construction)), including their
renamed-apart copies.

The term forms in the table have exactly the arities shown. In scripts,
these constructors also accept goal sequences:

| Constructor | Result |
| --- | --- |
| `and(G1, ..., Gn)` | Left-associated conjunction; for `n = 1`, `G1`; for `n = 0`, `'true'`. |
| `or(G1, ..., Gn)` | Left-associated disjunction; for `n = 1`, `G1`; for `n = 0`, `'fail'`. |
| `not(G1, ..., Gn)` | `not` of the conjunction, using `'true'` when `n = 0`. |
| `call(G1, ..., Gn)` | `call` of that conjunction. |
| `once(G1, ..., Gn)` | `once` of that conjunction. |
| `when_ground(Ts, G1, ..., Gn)` | `when_ground` of `Ts` and that conjunction. |

So `and(A, B, C)` constructs `and(and(A, B), C)` and `not(A, B)` constructs
`not(and(A, B))`. In documents, `and` and `or` with more than two arguments
also denote left-associated chains; other calls keep their name and arity,
so `not(A, B)` in a document is the compound `not/2`, not the control.

### 4.3 Primitives

In a flow pattern, `+` marks an argument that MUST be bound when the goal
runs, `-` one that MUST be unbound, `?` either, and `@` one only inspected.
A compound is bound at its outer level even when it contains variables. A
primitive's description gives any further requirements. A primitive called
outside its patterns raises an error; while the goal still has an unbound
variable, it waits instead ([Section 8.1](#81-goal-search)).

| Primitive | Pattern | Meaning |
| --- | --- | --- |
| `'true'`, `'fail'`, `'false'` | | Succeeds; fails; fails. |
| `raise_error(+Text)` | | Raises a reasoning error with the atom `Text` as its message. |
| `unify(?X, ?Y)` | | Unifies `X` and `Y`. |
| `not_unify(@X, @Y)` | | Succeeds, binding nothing, when `X` and `Y` do not unify. |
| `identical(@X, @Y)` | | `X` and `Y` are identical. |
| `not_identical(@X, @Y)` | | `X` and `Y` are not identical. |
| `compare(?O, @X, @Y)` | | Unifies `O` with `'<'`, `'='` or `'>'`, by the standard order. |
| `is(?V, +E)` | | Evaluates `E` ([Section 5](#5-arithmetic)) and unifies `V` with the result. |
| `eq(+E1, +E2)`, `ne(+E1, +E2)` | | The values of `E1` and `E2` are equal, or not. |
| `lt(+E1, +E2)`, `le(+E1, +E2)`, `gt(+E1, +E2)`, `ge(+E1, +E2)` | | Compares the values of `E1` and `E2`. |
| `is_var(@X)`, `is_nonvar(@X)` | | `X` is an unbound variable, or is not. |
| `is_ground(@X)` | | `X` contains no unbound variable. |
| `is_atom(@X)`, `is_number(@X)` | | `X` is an atom, or a number. |
| `is_int(@X)`, `is_float(@X)` | | `X` is an integer, or a float. |
| `is_compound(@X)` | | `X` is a compound; a non-empty list is one. |
| `functor` | `functor(+T, ?N, ?A)`, `functor(-T, +N, +A)` | Name and arity of `T`, or `T` built with fresh variable arguments. When constructing, `A` MUST be an integer from 0 to 1024; with `A` 0, `N` MUST be atomic and `T` is `N` itself, so `functor(T, 3, 0)` gives `3`; with `A` above 0, `N` MUST be an atom. |
| `arg` | `arg(+N, +T, ?A)` | `A` is the `N`th argument of `T`, counting from 1. `N` MUST be an integer from 1 to 1024. An atomic `T`, or an `N` above `T`'s arity, has no such argument, and `arg` fails. |
| `univ` | `univ(+T, ?L)`, `univ(-T, +L)` | `L` is the list of `T`'s name and arguments; for atomic `T`, `[T]`. When constructing, `L` MUST be a non-empty proper list whose first element is an atom, or a one-element list of a number; a partial list raises an error. |
| `atom_chars` | `atom_chars(+A, ?L)`, `atom_chars(-A, +L)` | `L` is the list of `A`'s characters as atoms. |
| `atom_codes` | `atom_codes(+A, ?L)`, `atom_codes(-A, +L)` | `L` is the list of `A`'s character code points. Each code MUST be an integer from 0 to 1114111 (0x10FFFF); a code of a lone surrogate gives that lone surrogate. |
| `atom_length` | `atom_length(+A, ?N)` | `N` is the number of characters of `A`. |
| `number_chars` | `number_chars(?N, +L)`, `number_chars(+N, -L)` | A bound `L` is read as a number: an optional sign and decimal digits give an integer, and with a fraction or an exponent a float, as in `'007'`, `'-21.5'`, `'.5'`, `'1.'` and `'2E-2'`; other text fails, as does text whose value is too large for a finite float, such as `'1e400'`. Otherwise `L` spells `N` in its canonical text ([Section 9.2](#92-canonical-atoms-numbers-variables-and-lists)). |
| `atom_concat` | `atom_concat(+A, +B, ?AB)`, `atom_concat(?A, ?B, +AB)` | `AB` is `A` followed by `B`; with `AB` given, every split, shortest `A` first. |
| `atom_lower`, `atom_upper` | `atom_lower(+A, ?L)`, `atom_upper(+A, ?U)` | `L` is `A` in lower case, `U` in upper case, by Unicode default case conversion: the full mappings, independent of locale, with the final sigma of a word lowered to `'ς'`, so `atom_upper('straße', 'STRASSE')` holds. |
| `digest` | `digest(+H, +A, ?D)` | `D` is the digest of the UTF-8 encoding of the atom `A` by the hash function `H`, one of `'md5'`, `'sha1'`, `'sha256'`, `'sha384'` and `'sha512'`, as lowercase hexadecimal. A lone surrogate is encoded as U+FFFD. Another `H` raises an error. |
| `term_text` | `term_text(+T, ?A)` | `A` is the canonical text of `T` ([Section 9.2](#92-canonical-atoms-numbers-variables-and-lists)), which MUST be ground: `term_text(f('a', [1, 2.0]), "f('a', [1, 2.0])")` holds. |
| `rdf_canonical_graph` | `rdf_canonical_graph(@G, ?C)` | `C` is the canonical representation of a ground quoted graph, as defined below. A nonground input or an invalid graph shape fails. |
| `rdf_canonical_subgraph` | `rdf_canonical_subgraph(@G, @S, ?C)` | Given ground quoted graphs `G` and `S`, take the canonical form `C` of `S` if each of its quoted blank node labels occurs equally often in `G` and in `S`. Otherwise the goal fails. |
| `float64` | `float64(+Op, +A, +B, ?R)` | Explicit IEEE-754 binary64 computation, including exceptional values represented as atoms, as defined below. |
| `regex_match` | `regex_match(+P, +T)` | Some part of the atom `T` matches the regular expression `P`. |
| `regex_find` | `regex_find(+P, +T, ?G)` | One solution per match of `P` in `T`, from left to right: `G` is the list of the matched text followed by each capture group's text, `''` for a group that took no part in the match. |
| `regex_replace` | `regex_replace(+P, +T, +R, ?U)` | `U` is `T` with every match of `P` replaced by `R`. |
| `xml_content` | `xml_content(+T)` | The atom `T` is self-contained XML content, as defined below. |

A character is a Unicode code point. All primitives take exactly the
arguments shown, and every primitive except `atom_concat` and `regex_find`
has at most one solution. Primitives MUST be pure: their solutions depend
only on their arguments. An argument of the wrong kind for the patterns
raises an error, as `atom_length(123, N)` does; arguments of the right kinds
with no solution fail, as `arg(5, f(1), A)` does. `functor` and `univ`
expose list structure as [Section 2.2](#22-lists) specifies; write lists in
bracket syntax.

`rdf_canonical_graph/2` accepts `graph(Ts)` or the template
`rdf_quote_template(Ts)`, with `Ts` a proper list of `rdf(S, P, O)` terms,
and computes `C` in four steps:

1. Encode the graph as RDF in the default graph. The root is
   `<urn:eyemind:quote:root>`; nested graphs and triple records are blank
   nodes. Each graph, nested ones included, links to each of its triple
   records with `<urn:eyemind:quote:triple>`, and a triple record links to
   its parts with `subject`, `predicate` and `object` in the same namespace.
   A `qbnode(Label)` is an encoding blank node, shared by all occurrences of
   its label; each `graph/1` value inserted into a compiler template has its
   own label scope. Other terms encode as `xsd:string` literals of their
   canonical LS texts.
2. Within each graph, keep one triple of each shape, comparing nested shapes
   by their canonical RDF encodings. In these comparisons, quoted blank nodes
   that also occur outside a nested graph are fixed, as distinct IRIs for
   their labels.
3. Name the encoding's blank nodes with RDFC-1.0 using SHA-256.
4. Rebuild the `graph/1` terms with canonical labels in `qbnode/1`, and sort
   each list of distinct triples by canonical LS text in Unicode code point
   order.

`float64/4` converts numeric operands explicitly to binary64, rounding an
integer to nearest with ties to even. The exceptional values are the atoms
`'INF'`, `'-INF'` and `'NaN'`, not additional core numbers. Finite numeric
results are floats. By `Op`:

- `'add'`, `'sub'`, `'mul'`, `'div'`: the IEEE-754 result, including
  overflow, underflow and division by zero; signed zero is retained.
- `'compare'`: `R` is `'<'`, `'='`, `'>'`, or `'unordered'` if either
  operand is NaN.
- `'convert'`, `'neg'`, `'abs'`, `'ceil'`, `'floor'`, `'round'`: use only
  `A`; `'round'` rounds halves toward positive infinity and retains
  negative zero.
- `'trunc'`: an exact integer for a finite converted `A`; it fails
  otherwise.
- `'parse'`: `A` is an atom with an XSD float/double lexical form, an
  optionally signed decimal with an optional exponent, `'INF'`, `'+INF'`,
  `'-INF'` or `'NaN'`, optionally surrounded by XML whitespace. It is
  rounded once to binary64; overflow and underflow are allowed.

An unused `B` is still an input. An invalid lexical form or operand fails;
another `Op` raises an error. A checker recomputes these operations,
including signed zeros and exceptional results.

A regular expression `P` is an atom read as an ECMAScript pattern
(ECMA-262, the `RegExp` pattern grammar and matching semantics) with only
the `u` flag. It matches by code point, so `.` matches `'\u{1F600}'` as one
character; it is case-sensitive, and `^` and `$` match the ends of the text
by default. A whole pattern of the form `(?ims:P)` MUST behave as `P` with
the listed subset of `i` (case-insensitive), `m` (multiline anchors) and `s`
(dot matches line terminators) enabled along with `u`, even on a host that
does not accept that group syntax. An invalid pattern, such as `'('`, raises
an error. `regex_find` and `regex_replace` take the matches of a global
search: after an empty match the search resumes one code point later, so
`regex_find('a*', 'baa', G)` gives `['']`, `['aa']` and `['']`. In the
replacement `R`, `$&` stands for the match, `$1` to `$99` and `$<Name>` for
its groups, `` $` `` and `$'` for the text before and after it, and `$$` for
`$`; any other `$` is itself.

`xml_content/1` tests the lexical space of [`rdf:XMLLiteral`](https://www.w3.org/TR/rdf12-concepts/#section-XMLLiteral):
the atom MUST be well-balanced, self-contained content as defined by
[XML 1.1](https://www.w3.org/TR/xml11/#NT-content), and conform to
[Namespaces in XML 1.0](https://www.w3.org/TR/xml-names/#Conformance) when
embedded in an element with no namespace declarations. Empty content and
several top-level nodes are allowed. Only the predefined entities and
numeric character references are available; XML declarations and DTDs are
outside the content grammar. The test performs no I/O.

## 5. Arithmetic

### 5.1 Expressions

Only primitives that require arithmetic evaluation, such as `is`, `eq`
and `lt`, evaluate expressions. Elsewhere `add(1, 2)` denotes a compound.
Comparisons are [goals](#43-primitives) and cannot serve as expressions.

| Expression | Evaluation |
| --- | --- |
| Number | Return the number. |
| Bound variable | Evaluate the expression bound to the variable. |
| `'pi'`, `'e'`, `'tau'` | Return the binary64 approximation of π, e or 2π, respectively. |
| [Function term](#52-functions-and-arities) | Evaluate its arguments recursively and apply the function. |

An unknown function, unsupported arity or other atom is an error. For
an unbound variable, [defer the goal](#81-goal-search) until a later
goal in the same body supplies the binding. Raise the unbound-variable
error only if no goal supplies it.

### 5.2 Functions and arities

The arity column gives the exact number of arguments accepted, or an
inclusive range.

| Names | Arity | Meaning |
| --- | --- | --- |
| `add`, `sub`, `mul` | 2 | Addition, subtraction, multiplication. |
| `div`, `floordiv`, `mod` | 2 | True division, floor division, floor remainder. |
| `pow` | 2 | Exponentiation. |
| `shl`, `shr`, `xor`, `and`, `or` | 2 | Integer shifts and bitwise operations. Shift counts must be nonnegative integers. |
| `not` | 1 | Integer bitwise inversion. |
| `neg`, `pos` | 1 | Numeric negation, identity. |
| `abs` | 1 | Absolute value. |
| `min`, `max` | 2 or more | Least or greatest argument. |
| `round` | 1, 2 or 3 | Round to an optional integer decimal-place count, with an optional rounding mode. |
| `int`, `trunc`, `floor`, `ceil` | 1 | Integer conversion: toward zero, toward zero, down, up. |
| `float` | 1 | Conversion to binary64. |
| `sqrt`, `isqrt` | 1 | Square root as a float; floor square root of a nonnegative integer. |
| `exp`, `log2`, `log10` | 1 | Exponential, base-2 logarithm, base-10 logarithm. |
| `log` | 1 or 2 | Natural logarithm, or logarithm with the second argument as base. |
| `sin`, `cos`, `tan`, `asin`, `acos`, `atan` | 1 | Trigonometric functions and inverses; angles are in radians. |
| `atan2` | 2 | Angle from its ordinate and abscissa, in that order. |
| `sinh`, `cosh`, `tanh` | 1 | Hyperbolic functions. |
| `hypot` | 1 or more | Euclidean norm. |
| `degrees`, `radians` | 1 | Conversion from radians to degrees, or degrees to radians. |
| `fmod`, `copysign` | 2 | Float remainder with the dividend's sign; magnitude of the first argument with the second's sign. |
| `gcd`, `lcm` | 1 or more | Nonnegative integer greatest common divisor or least common multiple. |

A zero-argument call denotes an atom, not a function term; only the three
constant atoms of [Section 5.1](#51-expressions) are arithmetic values. In a
script, `float(N)` applied directly to a JavaScript number constructs a
float at once ([Section 3.3](#33-term-construction)).

### 5.3 Numeric results

Integer arithmetic is exact and unbounded. Integer operands give an integer,
except for `div`, `pow` with a negative exponent, and functions defined to
return a float. Mixed integer and float operands of `add`, `sub`, `mul`,
`div`, `floordiv`, `mod` and `pow` give a float. Integer-conversion
functions return integers. `min` and `max` return the selected operand with
its kind, and among equal operands the first: `min(1, 1.0)` is `1` and
`min(1.0, 1)` is `1.0`. No operation implicitly makes an integer and a float
unify.

`floordiv` rounds down and `mod` has the divisor's sign: `floordiv(-7, 3)`
is -3 and `mod(-7, 3)` is 2. `div` of integers rounds their exact quotient
once to the nearest binary64 value, ties to even, also in the subnormal
range. Underflow to zero keeps the sign, and a zero quotient has the sign
binary64 division gives it: `div(0, -5)` is `-0.0`. `sqrt(-0.0)` is
`-0.0`.

`round(X)` gives an integer; `round(X, Digits)` rounds the exact value of
`X` to an integer number of decimal places. Both round halfway cases to even
unless the optional third argument, an atom, says otherwise: `'half_even'`
keeps that policy, `'half_up'` rounds halfway cases away from zero, `'down'`
rounds toward zero and `'up'` away from zero. Float spelling is defined in
[Section 9.2](#92-canonical-atoms-numbers-variables-and-lists).

Numeric comparison is exact across integers and floats. Bitwise operations
use unbounded two's-complement integers.

### 5.4 Arithmetic errors and limits

An evaluation MUST raise an error, rather than produce a value, on:

- a division or modulo by zero;
- a domain error, such as `sqrt(-1)`, `log(0)`, or `log(X, B)` whose `X`
  or base `B` is not positive or whose `B` is 1;
- a bitwise operation, `isqrt`, `gcd` or `lcm` on a float;
- a negative shift count;
- a result that is not a finite real number.

An implementation MAY bound the resources arithmetic uses; the bounds are
implementation-defined. Exceeding one MUST report resource exhaustion
instead of an incorrect or partial value.

## 6. Rule structure

### 6.1 Dependencies and stratification

**Dependency relation.** Clause `A` depends on clause `B` when a body
goal of `A`, renamed apart, unifies with a head of `B`. Classify each
dependency using the goal’s position.

| Position | Dependency | Rank constraint |
| --- | --- | --- |
| Inside a negation or the goal of a [collection](#42-controls) | Closed | `rank(A) ≥ rank(B) + 1` |
| Any other position | Open | `rank(A) ≥ rank(B)` |

Use the least assignment of nonnegative integer ranks satisfying all
constraints. Execute forward rules in increasing rank order
([Section 8.2](#82-forward-evaluation-and-witnesses)).

**Rejection criteria.** The processor MUST reject the program if either
condition holds.

- A closed dependency occurs on a cycle, so no rank assignment exists,
  and the program fails [chain stratification](#64-chain-stratification).
- A forward rule can reach a clause with a variable as a body goal
  through the dependency relation.

Dependencies compare whole terms, so two relations sharing a predicate name
MAY have different ranks. The guard of a restricted rule
([Section 7.2](#72-variables-and-witnesses)) is a negation with open
dependencies: the rule ranks at least as high as every clause deriving its
heads, itself included, with no closed dependency on itself.

### 6.2 Inline rule templates

Nested `implies(Body, Head)` and `implied_by(Head, Body)` calls construct
rule templates. In a conclusion, a rule value MUST be a top-level conjunct
of an `implies` conclusion; in a body, `implies` and `implied_by` are
inspection goals ([Section 6.3](#63-source-rule-inspection)). A rule value
anywhere else, such as an argument of an ordinary head or goal or the
template or result of a collection, MUST be rejected. A conclusion MAY
combine ordinary heads and several templates, whose bodies and heads MAY be
arrays. A backward template with several heads defines one backward clause
per head, sharing its captures and body. Empty and open lists are not goals
or heads.

A rule call embedded in another statement of the same program, also through
arrays, helpers and stored values, contributes only its rule value, not a
standalone clause. A value MAY be reused in several generators. This
exclusion precedes clause numbering and validation, and each program
applies it on its own. The pure constructors `forward(Body, Head)` and
`backward(Head, Body)` construct templates with the same expansion and
scope, and state no clauses unless embedded in a generating statement.
Anonymous variables are named within each enclosing clause, so a template's
cannot capture the generator's.

A template variable is **captured** when it also occurs in the generating
clause's body or in an ordinary sibling head. The other variables are local
to the template and universal within the generated rule, except head-only
variables of a forward template, which receive witnesses
([Section 8.2](#82-forward-evaluation-and-witnesses)). Variables shared only
between sibling templates are local to each. Every call in a template body,
controls included, MUST be statically named: a variable may be an argument
of a term but not a goal. A forward template MAY conclude further templates;
a backward template MUST NOT. Only a forward clause can generate templates;
a backward generator is rejected.

Templates are compiled before validation and stratification. Starting from
the stated clauses in order, each template, left to right, appends a
potential clause whose body is the generating clause's full body followed by
the template's body, and whose head and direction are the template's
(`forward` and `backward` standing for `implies` and `implied_by`). A
forward template keeps its head conjunction; a backward template appends
one clause per head. Appended clauses are processed in turn, so nested
forward templates compile the same way. Stated clauses keep their numbers
and their template heads; appended clauses are numbered consecutively. For
example, `implies(cat(X), implies(dog(Y), test('yes')))` as the only stated
clause has these clauses:

```js
implies(cat(X), implies(dog(Y), test('yes')))   // clause 1
implies([cat(X), dog(Y)], test('yes'))          // clause 2, appended
```

The appended body records the premises a step of the rule uses; it does not
reevaluate the generator. In forward evaluation, each solution of the
generator creates a rule instance with its captures bound and the generator's
evidence retained; identical captures of one template give one instance. An
instance searches only the template's own body, so a backward caller cannot
change how the generator's body was evaluated, and its local variables stay
universal, renamed apart on each use. There are no synthetic enabling facts
and no intermediate enabling steps in proofs: the generator's premises are
direct uses of the derived rule's step, and a nested instance retains all
enclosing premises.

For witnesses, a generating head's **scope projection** replaces each
template conjunct by the list of its captured variables, in order of first
occurrence in the template as written, and leaves ordinary heads in place.
These lists are compiler data, never concluded as facts, and only their
variables take part in the firing's witness construction
([Section 8.2](#82-forward-evaluation-and-witnesses)). A witness the
generator introduces is shared by every use of the derived rule; one a
derived forward rule introduces also depends on its captured context.

All potential clauses take part in stratification
([Section 6.1](#61-dependencies-and-stratification)), even when their
generators never succeed: each appended clause depends openly on its
generator as well as through its own body. So negation and collection wait
for the generator and every potential rule they may consult, and a closed
dependency cycle MUST be rejected even if its generator never succeeds.

### 6.3 Source rule inspection

As goals, `implies(Body, Head)` and `implied_by(Head, Body)` match ordinary
forward and backward source rules. The fixed catalogue holds, in source
order, only original `implies` and `implied_by` clauses with no rule
templates in their heads and no inspection goals in their bodies, controls
included. Facts, queries, contradictions, template generators and appended
clauses are excluded, so inspecting rules cannot inspect themselves. A rule
value used as an inspection pattern is embedded in the inspecting statement
([Section 6.2](#62-inline-rule-templates)), so a stored rule value used as a
pattern loses its standalone clause and is not in the catalogue.

A rule's body and forward head conjunctions are `and(...)` terms, as
normalized goals are, and inspection arguments are goal positions. Each
attempt renames the whole rule apart, preserving shared variables, which
matching can instantiate. Inspection reads the rule's structure; it neither
solves its body nor establishes that its head holds.

Free variables a successful inspection supplies are scoped universal
pattern variables. Forward conclusions preserve them, also through backward
derivations and copied collection results; derived patterns are identified
up to variable renaming and freshened, with their evidence, at every use.
Other unbound variables get witnesses as in
[Section 8.2](#82-forward-evaluation-and-witnesses). A firing whose
conclusion or captured template context still has free inspection variables
MUST NOT introduce head-only existential witnesses: it MUST fail with an
error requiring those variables to be bound first, and does not replay
([Section 11.4](#114-replaying-derived-facts)).

The catalogue is fixed, so inspection results do not depend on forward
rounds; other goals using derived patterns still take part in
stratification.

### 6.4 Chain stratification

A rule whose head has a variable in every argument, such as
`implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))`, unifies with every
negated goal of its relation, so a cycle through it and a negation has no
ranks ([Section 6.1](#61-dependencies-and-stratification)). Such a program
still has one intended result when it is chain-stratified under constraints
(N. Küchenmeister, A. Ivliev, D. Arndt and M. Krötzsch, "Stratified Negation
in RDF Rules: A Correct Approach", arXiv:2607.28778): no sequence of rule
applications starting at a rule with a negation can make one of its negated
goals true without also satisfying a contradiction's body. This section
decides that conservatively, only for a program
[Section 6.1](#61-dependencies-and-stratification) rejects for a closed
cycle: a program it accepts is chain-stratified in the paper's sense.

**Tests.** A relation is a **test** when no forward rule concludes it and
each of its clauses is a fact or a backward rule whose body goals, including
those inside `and`, `or`, `once` and `when_ground`, are primitives and tests,
and whose negations and collections hold primitives only. The tests are the
largest set of relations with this property. A test holds or fails before
any rule fires, so below a goal of a test counts as a primitive, such as a
check on a head's terms.

**Rules.** The rules are the forward clauses and the backward clauses with a
body, other than those of tests. A program is not chain-stratified when it
has templates or captures, a rule body goal `or`, `once`, `call`,
`when_ground` or a variable, or a backward rule with a negation or
collection. A rule has:

- **positive goals**: its body goals other than primitives and tests,
  negations, collections, `'true'` and a restricted rule's guard
  ([Section 7.2](#72-variables-and-witnesses));
- **negated groups**: for each body goal `not(G)`, `findall(T, G, L)` or
  `findall_sorted(T, G, L)`, the goals of the conjunction `G` other than
  primitives and tests; a group with a control or a variable makes the
  program not chain-stratified, and an empty group is left out;
- **heads**: a forward rule's heads other than `'true'` and `'false'`, or a
  backward rule's head.

A rule is **Datalog** when it has no negation or collection and is not
restricted; a Datalog rule without primitives or tests is **pure**. A
contradiction is a forward rule whose head is `'false'`.

**Closure.** Chain facts are terms whose variables are treated as distinct
constants. The closure of a set of chain facts adds, for each pure Datalog
rule renamed apart and each way its positive goals unify with facts of the
set, its heads that the unifier makes ground, until nothing is added. The
set is **contradictory** when a contradiction's positive goals match it.

**States.** A chain state is formed from a rule `r`, its heads `H`,
**conditions** `C` and **caused facts** `K`. Let `B` be the closure of `C`
and `F` the closure of `C ∪ K ∪ H`; there is no state when either is
contradictory. The state's facts are the facts of `F` whose variables all
occur in `H`, each marked **caused** when it is not in `B`. Two states are
the same when they have the same rule and, after renaming their variables
to `V0`, `V1`, ... in order of first occurrence in `H`, the same heads and
the same facts with the same marks.

**Chains.** Each forward rule `s` that is not Datalog starts a search with
the state of `s` with `C` its positive goals, `K` empty and `H` its heads,
renamed apart. A state `S` is **extended** by a rule `r` with heads, renamed
apart, for each positive goal `g` of `r` and each caused fact `c` of `S`
whose most general unifier with `g` is `σ`. Let `D` be the facts of `S` and
the positive goals of `r`, under `σ`. The extension is discarded when the
closure of `D` is contradictory, or when the heads of `r` under `σ`, or the
goals of a negated group of `r` under `σ`, match facts of `D` with only their
variables absent from `D` free. Otherwise it gives the state of `r` with `H`
its heads under `σ`, `K` the caused facts of `S` under `σ`, and `C` the other
facts of `S` under `σ` together with the positive goals of `r` under `σ` that
are not among `K`. Each search visits a state once.

**Edges.** A rule `s` has an edge to a rule `t` with a negated group when a
state of `s`'s search has a caused fact that unifies, by `τ`, with a goal of
a negated group of `t` renamed apart, and the facts of the state under `τ`
have a closure that is not contradictory. The program is
**chain-stratified** when no rule reaches itself through edges. A search
that visits more than 4096 states in total, or a closure of more than 2048
facts, makes the program not chain-stratified.

**Ranks.** A Datalog forward rule has rank 0. Another forward rule has rank
1, or one more than the greatest rank of a rule with an edge to it. Forward
rules then run by these ranks as chain strata
([Section 8.2](#82-forward-evaluation-and-witnesses)). For example, with
constraints that the examiner relation is no subproperty of the participant
relation, of `spo` or of the type relation:

```js
implies(rdf(C, 'participant', P), rdf(P, 'type', 'Student'))
implies([rdf(C, 'teacher', P), not(rdf(P, 'type', 'Student'))], rdf(C, 'examiner', P))
implies([rdf(P, 'spo', Q), rdf(Q, 'spo', R)], rdf(P, 'spo', R))
implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))
contradiction(rdf('examiner', 'spo', 'participant'))
contradiction(rdf('examiner', 'spo', 'spo'))
contradiction(rdf('examiner', 'spo', 'type'))
```

is chain-stratified: every chain from the second rule that could make
`rdf(P, 'type', 'Student')` true satisfies a contradiction's body. Without
any one of the three contradictions it is not.

### 6.5 Alternatives and cases

A rule can conclude that one of several atoms holds without saying which,
and that an atom is false. A question can then ask what holds whichever way
the alternatives turn out.

```js
fact(car('beetle'))
implies(car(X), or(green(X), blue(X)))
implies(green(X), inspect(X))
implies(blue(X), inspect(X))
query(certain(inspect(X)))              // certain(inspect('beetle'))
query(open_case(green(X), Case))        // [blue('beetle'), inspect('beetle'), never(green('beetle'))]
```

**Forms.** A **literal** is an atom `A` other than a list, control,
primitive or `never/1` term, or its denial `never(A)`. *Atom* in this section
means an atom or compound used as a goal.

| Form | Where | Meaning |
| --- | --- | --- |
| `or(L1, ..., Ln)`, `n >= 2` | The only head of a `fact` or `implies` | At least one of the literals holds. Nested `or` terms are one list of alternatives. |
| `never(A)` | A head, a premise or an alternative | `A` is false. |
| `certain(L)` | A goal | `L` holds in every case. |
| `open_case(L, Case)` | A goal | `L` does not hold in the case `Case`, a list of literals in the standard order. |

`never(A)` states that `A` is false, while `not(A)` succeeds when `A` cannot
be derived. `open_case` answers for every atom that can hold and is not
certain, also for one that is certainly false: every case then leaves it out.

**When it applies.** This section applies to a Logic Script program in which
some head is an `or` term with two or more arguments or `never(A)` with `A`
an atom, or some goal is `certain/1` or `open_case/2`. A program without such
heads that concludes `certain/1` or `open_case/2` itself is an ordinary
program. Relations of these names that another input language states keep
their ordinary meaning.

**Open relations.** The relation of an atom is all atoms with its name and
arity. For `rdf(S, P, O)` and `rdf(S, P, O, G)` with a ground `iri/1` term as
`P` it is only those with that `P`, and when that is `rdf:type` and `O` is a
ground `iri/1` term, only those with that `O` too. The open relations are the
least set that contains

- the relation of every atom that an `or` head, a `never` head, a premise
  `never(A)`, `certain(never(A))` or `open_case(never(A), Case)` names;
- the relation of every head of a forward rule with a premise that unifies
  with an atom of an open relation;
- the relation of every head, premise and question that unifies with an atom
  of an open relation.

**Constraints.** The program MUST be rejected when

- an alternative or denied atom is not a literal as defined above;
- `or` occurs beside other heads, or as a head of another statement than
  `fact` and `implies`;
- a head is `certain/1` or `open_case/2`, or a rule template, or a goal
  inspects rules, or a stated relation has a name beginning with `cases:`;
- an atom of an open relation, or its denial, is a goal of a `query`, or a
  head or goal of an `implied_by` or `restricted` statement, or occurs inside
  a control other than a conjunction;
- a premise is `never(V)` with `V` a variable;
- a head of a rule that concludes or uses an open relation has a variable
  that no premise has.

**Meaning.** The forward rules are grounded over the atoms that can hold.
Each instance gives a clause, a set of literals of which at least one holds:
the opposites of its open premises with its alternatives, or with its one
head, or with none for a `contradiction`. A derived atom or denial of an open
relation gives a clause of one literal. An atom **can hold** when it occurs in
such a clause; an instance needs its open premises to be atoms that can hold,
except a `never` premise whose variables occur in a premise that is an atom
other than a primitive. A **case** is a set of literals, without an atom and
its denial, that contains a literal of every clause.

`certain(L)` holds for each literal `L` of an atom that can hold when no case
contains its opposite, and for each atom that holds of a relation that is not
open. `open_case(L, Case)` holds otherwise, for one such case, given by the
rules below. `Case` names the literals that matter for `L`, and those that
follow from them one clause at a time. It is part of at least one whole case,
and what it does not name has no bearing on `L`. When the clauses have no case at all, the run concludes `'false'` and halts
([Section 8.5](#85-contradictions)), so a contradiction never makes everything
certain. An atom no rule can reach has no answer to either question.

Deciding a case can take time exponential in the number of connected
alternatives. A processor that reaches a bound of
[Section 8.3](#83-resource-bounds) MUST report it and MUST NOT answer as if
the question were open.

**Translation.** The program that is reasoned with, and whose clauses proofs
cite, has these clauses in order. *Opposite* maps `A` to `never(A)` and back.

1. The stated clauses, except that a clause with an `or` head is replaced in
   place by its companion.
2. The companion of each other forward rule that has an open premise, in
   statement order.
3. For each open relation, in the order of the canonical text
   ([Section 9](#9-document-syntax-and-canonical-text)) of its atom with the
   variable `Ai` as argument `i` where it is not fixed, the companions of `implies(A, A)` and `implies(never(A), never(A))`
   as clauses of one literal.
4. When a companion was made whose clause has only denials, the clause
   `contradiction(struct('cases:denial', A), struct('cases:connected', A, Cs), struct('cases:solve', Cs, 'none'))`.
5. The helper clauses below.
6. For each relation that is not open and is a head, `implied_by(certain(P), P)`,
   with `P` its atom written so, in the same order.

The companion of a rule is a forward rule. Its premises are those of the
rule, with an open premise `A` or `never(A)` replaced by
`struct('cases:possible', A)`, or left out where the paragraph on meaning
does not need it, and `'true'` when none remain. For its clause
`C = [L1, ..., Ln]`, the alternatives before the opposites of the open
premises in order, it concludes, for each literal `L` of `C` in order, with
`A` its atom, `struct('cases:possible', A)` and `struct('cases:clause', L, C)`,
each distinct conclusion once, and when `C` has only denials also
`struct('cases:denial', A)` for the first. A rule
with several heads has one such clause per head.

```js
implied_by(struct('amounts:upto', N, I), [gt(N, 1), is(M, sub(N, 1)), struct('amounts:upto', M, I)])
implied_by(struct('amounts:upto', N, N), gt(N, 0))
implied_by(struct('cases:settled', L), struct('cases:clause', L, [L]))
implied_by(struct('cases:helps', L, [L]), once(struct('cases:settled', L)))
implied_by(struct('cases:helps', L, C), [not(struct('cases:settled', L)), struct('cases:clause', L, C), univ(D, ['c', ...C]), findall(1, [functor(D, _, Arity89), struct('amounts:upto', Arity89, I), arg(I, D, K), not_identical(K, L), or(struct('cases:settled', K), [once(or(unify(K, never(M)), [not_unify(K, never(_)), unify(M, never(K))])), not(struct('cases:clause', M, _))])], [])])

implied_by(struct('cases:connected', A, Cs), struct('cases:gather', [never(A)], [], Cs))
implied_by(struct('cases:relevant', L, Cs), [once(or(unify(L, never(M)), [not_unify(L, never(_)), unify(M, never(L))])), struct('cases:gather', [L], [M], Cs)])
implied_by(struct('cases:gather', Ls, Seen, Cs), [univ(All, ['all', ...Ls]), univ(Old, ['old', ...Seen]), findall_sorted(C, [functor(All, _, Arity90), struct('amounts:upto', Arity90, I), arg(I, All, L), struct('cases:helps', L, C), univ(D, ['c', ...C]), findall(1, [functor(D, _, Arity91), struct('amounts:upto', Arity91, J), arg(J, D, K), functor(Old, _, Arity92), struct('amounts:upto', Arity92, H), arg(H, Old, S), identical(K, S)], [])], Cs0), univ(All93, ['all', ...Cs0]), findall(Item96, [functor(All93, _, Arity98), struct('amounts:upto', Arity98, I94), arg(I94, All93, Item96), once(or(eq(I94, 1), [is(H95, sub(I94, 1)), arg(H95, All93, Before97), not_identical(Item96, Before97)]))], New), univ(Set, ['set', ...New]), findall(L, or([functor(Old, _, Arity99), struct('amounts:upto', Arity99, I), arg(I, Old, L)], [functor(All, _, Arity100), struct('amounts:upto', Arity100, I), arg(I, All, L)]), Next), univ(Met, ['met', ...Next]), findall_sorted(M, [functor(Set, _, Arity101), struct('amounts:upto', Arity101, I), arg(I, Set, C), univ(D, ['c', ...C]), functor(D, _, Arity102), struct('amounts:upto', Arity102, J), arg(J, D, K), once(or(unify(K, never(M)), [not_unify(K, never(_)), unify(M, never(K))])), findall(1, [functor(Met, _, Arity104), struct('amounts:upto', Arity104, I103), arg(I103, Met, Item103), identical(Item103, M)], [])], Ms0), univ(All105, ['all', ...Ms0]), findall(Item108, [functor(All105, _, Arity110), struct('amounts:upto', Arity110, I106), arg(I106, All105, Item108), once(or(eq(I106, 1), [is(H107, sub(I106, 1)), arg(H107, All105, Before109), not_identical(Item108, Before109)]))], Ms), struct('cases:further', Ms, Next, New, Cs)])
fact(struct('cases:further', [], _, New, New))
implied_by(struct('cases:further', [L, ...Ls], Seen, New, Cs), [struct('cases:gather', [L, ...Ls], Seen, Rest), univ(Set, ['set', ...New]), univ(More, ['more', ...Rest]), findall(C, or([functor(Set, _, Arity111), struct('amounts:upto', Arity111, I), arg(I, Set, C)], [functor(More, _, Arity112), struct('amounts:upto', Arity112, I), arg(I, More, C)]), Cs)])

implied_by(struct('cases:solve', Cs, R), [univ(All, ['all', ...Cs]), findall(D, [functor(All, _, Arity113), struct('amounts:upto', Arity113, I), arg(I, All, C), univ(D, ['c', ...C])], Ds), univ(Set, ['set', ...Ds]), struct('cases:search', Set, R)])
implied_by(struct('cases:search', Set, R), [findall_sorted(L, [functor(Set, _, Arity114), struct('amounts:upto', Arity114, I), arg(I, Set, C), functor(C, _, 1), arg(1, C, L)], Us0), univ(All115, ['all', ...Us0]), findall(Item118, [functor(All115, _, Arity120), struct('amounts:upto', Arity120, I116), arg(I116, All115, Item118), once(or(eq(I116, 1), [is(H117, sub(I116, 1)), arg(H117, All115, Before119), not_identical(Item118, Before119)]))], Us), struct('cases:step', Us, Set, R)])
fact(struct('cases:step', [], 'set', struct('cases:open', [])))
implied_by(struct('cases:step', [], Set, R), [functor(Set, _, N), gt(N, 0), findall(1, [functor(Set, _, Arity122), struct('amounts:upto', Arity122, I121), arg(I121, Set, Item121), identical(Item121, 'c')], []), arg(1, Set, C), arg(1, C, L), struct('cases:branch', [L], Set, S), struct('cases:otherwise', S, L, Set, R)])
implied_by(struct('cases:step', Us, Set, 'none'), or([not_identical(Us, []), struct('cases:clash', Us)], once([functor(Set, _, Arity123), struct('amounts:upto', Arity123, I), arg(I, Set, C), identical(C, 'c')])))
implied_by(struct('cases:step', [U, ...Us], Set, R), [findall(1, [functor(Set, _, Arity125), struct('amounts:upto', Arity125, I124), arg(I124, Set, Item124), identical(Item124, 'c')], []), not(struct('cases:clash', [U, ...Us])), struct('cases:branch', [U, ...Us], Set, R)])
implied_by(struct('cases:clash', Us), once([univ(All, ['all', ...Us]), functor(All, _, Arity126), struct('amounts:upto', Arity126, I), arg(I, All, never(A)), functor(All, _, Arity127), struct('amounts:upto', Arity127, J), arg(J, All, B), identical(A, B)]))
fact(struct('cases:otherwise', struct('cases:open', Ls), _, _, struct('cases:open', Ls)))
implied_by(struct('cases:otherwise', 'none', L, Set, R), [once(or(unify(L, never(M)), [not_unify(L, never(_)), unify(M, never(L))])), struct('cases:branch', [M], Set, R)])
implied_by(struct('cases:branch', Us, Set, R), [univ(All, ['all', ...Us]), findall(D, [functor(Set, _, Arity128), struct('amounts:upto', Arity128, I), arg(I, Set, C), findall(1, [functor(C, _, Arity129), struct('amounts:upto', Arity129, J), arg(J, C, L), functor(All, _, Arity130), struct('amounts:upto', Arity130, H), arg(H, All, U), identical(L, U)], []), findall(L, [functor(C, _, Arity131), struct('amounts:upto', Arity131, J), arg(J, C, L), once(or(unify(L, never(M)), [not_unify(L, never(_)), unify(M, never(L))])), findall(1, [functor(All, _, Arity133), struct('amounts:upto', Arity133, I132), arg(I132, All, Item132), identical(Item132, M)], [])], Ls), univ(D, ['c', ...Ls])], Ds), univ(Rest, ['set', ...Ds]), struct('cases:search', Rest, S), struct('cases:record', S, Us, R)])
fact(struct('cases:record', 'none', _, 'none'))
implied_by(struct('cases:record', struct('cases:open', Ls), Us, struct('cases:open', Ms)), [univ(All, ['all', ...Us]), univ(Old, ['old', ...Ls]), findall(L, or([functor(All, _, Arity134), struct('amounts:upto', Arity134, I), arg(I, All, L)], [functor(Old, _, Arity135), struct('amounts:upto', Arity135, I), arg(I, Old, L)]), Ms)])

implied_by(certain(A), [struct('cases:possible', A), struct('cases:relevant', A, Cs), struct('cases:solve', [[never(A)], ...Cs], 'none')])
implied_by(certain(never(A)), [struct('cases:possible', A), struct('cases:relevant', never(A), Cs), struct('cases:solve', [[A], ...Cs], 'none')])
implied_by(open_case(A, Case), [struct('cases:possible', A), struct('cases:relevant', A, Cs), struct('cases:solve', [[never(A)], ...Cs], struct('cases:open', Ls)), struct('cases:shown', Ls, Case)])
implied_by(open_case(never(A), Case), [struct('cases:possible', A), struct('cases:relevant', never(A), Cs), struct('cases:solve', [[A], ...Cs], struct('cases:open', Ls)), struct('cases:shown', Ls, Case)])
implied_by(struct('cases:shown', Ls, Case), [univ(Old, ['old', ...Ls]), findall_sorted(K, [functor(Old, _, Arity136), struct('amounts:upto', Arity136, I), arg(I, Old, L), once(or(unify(L, never(M)), [not_unify(L, never(_)), unify(M, never(L))])), struct('cases:clause', M, C), univ(D, ['c', ...C]), functor(D, _, Arity137), struct('amounts:upto', Arity137, J), arg(J, D, K), findall(1, [functor(Old, _, Arity139), struct('amounts:upto', Arity139, I138), arg(I138, Old, Item138), identical(Item138, K)], []), findall(1, [functor(D, _, Arity140), struct('amounts:upto', Arity140, H), arg(H, D, N), not_identical(N, K), once(or(unify(N, never(P)), [not_unify(N, never(_)), unify(P, never(N))])), findall(1, [functor(Old, _, Arity142), struct('amounts:upto', Arity142, I141), arg(I141, Old, Item141), identical(Item141, P)], []), not(struct('cases:settled', P))], [])], Ks0), univ(All143, ['all', ...Ks0]), findall(Item146, [functor(All143, _, Arity148), struct('amounts:upto', Arity148, I144), arg(I144, All143, Item146), once(or(eq(I144, 1), [is(H145, sub(I144, 1)), arg(H145, All143, Before147), not_identical(Item146, Before147)]))], Ks), struct('cases:completed', Ks, Ls, Case)])
implied_by(struct('cases:completed', [], Ls, Case), [univ(All, ['all', ...Ls]), findall_sorted(L, [functor(All, _, Arity149), struct('amounts:upto', Arity149, I), arg(I, All, L)], Case)])
implied_by(struct('cases:completed', [K, ...Ks], Ls, Case), [univ(New, ['new', K, ...Ks]), univ(Old, ['old', ...Ls]), findall(L, or([functor(New, _, Arity150), struct('amounts:upto', Arity150, I), arg(I, New, L)], [functor(Old, _, Arity151), struct('amounts:upto', Arity151, I), arg(I, Old, L)]), Ms), struct('cases:shown', Ms, Case)])
```

To refute a literal, a clause can only help when it contains the opposite of
a literal already met, so `cases:gather` collects the clauses round by round
along opposites. It leaves out a clause that contains a literal settled by a
clause of its own, or one whose opposite no clause contains, since the case
can always satisfy it. `cases:solve` then settles all clauses of one literal
at once, and splits on the first literal of the first clause when none remain.

A proof is checked against the translated program, so
[Section 11](#11-proof-checking) needs no rule of its own for cases.

## 7. Semantics

### 7.1 Herbrand interpretation

In the **Herbrand interpretation** of ordinary predicates, each ground
term denotes itself. Predicates relate those terms.

- The **Herbrand universe** contains the finite ground terms defined in
  [Section 2](#2-terms). These include Skolem terms and the results of
  arithmetic and text operations.
- The **Herbrand base** contains every application of an ordinary
  predicate to ground terms from that universe, including applications
  of arity zero.
- An **interpretation** is a subset of the Herbrand base.

Matching uses the unification of
[Section 2.3](#23-identity-and-unification), with its signed-zero rule.
Asserting a relation does not change term identity. Controls, primitives and
source inspection have the fixed meanings of Sections
[4](#4-goals-and-primitives)–[6](#6-rule-structure).

### 7.2 Variables and witnesses

Variables of facts and backward clauses are universally quantified within
their clause, except collection-local variables
([Section 4.2](#42-controls)): `fact(p(X))` states every ground instance of
`p(X)`, and resolution may return a universal answer with variables instead
of enumerating its ground instances. Template variables are scoped as in
[Section 6.2](#62-inline-rule-templates).

An unbound variable in a forward conclusion instead receives a witness,
unless it is a scoped inspection variable
([Section 6.3](#63-source-rule-inspection)):
`implies(person(X), has_token(X, T))` introduces an existential witness for
`T`, whose Skolem term
([Section 8.2](#82-forward-evaluation-and-witnesses)) depends on the rule
and head context, including captured template values. Body variables
outside that context do not distinguish witnesses; shared head variables
share one.

A restricted rule, `restricted(Body, Head)`, with head-only variables
`W1, ..., Wk` has one more body goal after `Body`, its **guard**:

```js
not([H1', ..., Hm', not_unify([_A1, ..., _Ak], [S1, ..., Sk])])
```

`H1', ..., Hm'` are its heads with each `Wi` replaced by a distinct
anonymous variable `_Ai`, numbered `_0`, `_1`, ... as the first such names
the clause does not use. `Si` is `skolem(N, 'Wi', Frontier)`, the witness a
firing of clause `N` gives `Wi`
([Section 8.2](#82-forward-evaluation-and-witnesses)), where `Frontier`
lists the heads' other variables in order of first occurrence. The guard
holds when nothing but the firing's own witnesses satisfies its heads:
before the firing, when no known values satisfy them, so a satisfied rule
invents no values, as in the restricted chase; after it, when its witnesses
are needed. A proof establishes a firing of a restricted rule with a guard
through the certified order of its listing
([Section 11.3](#113-answering-calls)). A restricted
rule without head-only variables has no guard and behaves as `implies`. For
example:

```js
fact(human('jo'), father('jo', 'bob'))
restricted(human(X), [father(X, F), man(F)])
implies(father(X, Y), man(Y))
```

concludes `man('bob')` and invents no father for `'jo'`, since `'bob'`
already satisfies the heads once the third rule has run.

A `restricted` call states a clause and is no rule value: nested in another
statement, it MUST be rejected. When the guard is solved, the premise MUST
bind every variable of the heads other than the head-only ones; a solution
leaving one unbound, as a fact with variables can, is an error.

This is the specified Skolemized reading of existential conclusions; the
existential rule need not have a least model over its original vocabulary.
A witness is an
ordinary compound, not a claim that a distinct real-world object exists.

### 7.3 Positive least model

The positive relational fragment has ground facts and rules whose bodies
use ordinary calls, conjunction and disjunction and bind every head
variable. It may include primitives whose required inputs earlier goals
supply and whose solutions agree with the ground relation under further
substitution. It excludes negation, collection, `once`, inspection and tests
of an unbound variable's current state.

Its meaning is the **least Herbrand model**: the smallest interpretation
containing the facts and closed under ground rule instances, matching as in
[Section 7.1](#71-herbrand-interpretation); if a body holds, every head of
that rule instance holds. Existential forward rules extend this with the
specified witnesses. The closure can be infinite.

Forward and backward clauses both express implication here; their direction
determines evaluation. A completed ordinary goal search returns the goal's
instances that hold in the model, as does a tabled call
([Section 8.1](#81-goal-search)), even when its search would meet the call
again. The model also holds source facts and consequences reachable only by
backward search, not just what a run prints.

### 7.4 Negation and collection

For stratified negation, ranks are interpreted in increasing order, fixing
lower strata before absence is tested at a higher rank
([Section 6.1](#61-dependencies-and-stratification)). `not(G)` holds when
`G` has no solution, under the binding restrictions of
[Section 4.2](#42-controls): absence relative to the program, not falsity in
the world. For relational goals this is the stratified least-model reading.

A chain-stratified program ([Section 6.4](#64-chain-stratification)) has no
such ranks; its meaning is the set of facts its chain strata derive
([Section 8.2](#82-forward-evaluation-and-witnesses)). When no
contradiction holds, that set is a **stable model**: the least model of the
program's rules with every negation decided by the set itself. Chain
stratification makes it the only one, so the order of rule applications
cannot change it.

A restricted rule ([Section 7.2](#72-variables-and-witnesses)) reads its
conclusion existentially: for each solution of its premise, some values
satisfy its heads. A result is **lean** when each witness a restricted rule
made is needed, no other values satisfying those heads.
[Section 8.2](#82-forward-evaluation-and-witnesses) derives one lean result
or fails; another order of rule applications could derive another, so the
program alone does not determine it.

Collection also waits for its dependencies. `findall` collects ordered
search solutions, including repeated derivations and nonground instances,
so a set of ground atoms alone does not determine its meaning; clause order
and duplicate source clauses can affect its list. Bindings made while
solving its goal escape only through the copied result list.
`findall_sorted` collects the same solutions in the standard order, so the
order they were found in decides its list only among items equal up to
their variables.

### 7.5 Sets and operational behavior

The duplicate suppression of derived facts and reported answers
([Section 8](#8-evaluation-and-conclusions)) does not remove alternative
search derivations, so the unrestricted least-model reading alone does not
define every program's answers: `once` selects the first solution, and tests
such as `is_var`, `identical` and `not_unify` can observe current bindings:

```js
fact(q('b'))
implied_by(p(X), [not_unify(X, 'a'), q(X)])
```

The goal `p(X)` has no answer, because the unbound `X` unifies with `'a'`
and `not_unify` fails; the goal `p('b')` succeeds. Forward rules calling
such clauses can inherit their dependence on call bindings, in the
observable goal, clause and result order of
[Section 8](#8-evaluation-and-conclusions). Such tests never wait
([Section 8.1](#81-goal-search)): they see the bindings where they are
written.

### 7.6 Termination and proof claims

Arithmetic, term construction and witness introduction can generate an
infinite closure, and a finite model does not ensure that search ends:
`implied_by(p(X), p(X))` has an empty least model, but searching `p('a')`
recurs indefinitely; with `tabled('p', 1)` the search ends without an
answer. A tabled call ends when its answers, and those of the tabled calls
it makes, are finite and each found by a search that ends; a ground tabled
call also ends when it has its answer ([Section 8.1](#81-goal-search)).
Exceeding a resource bound raises an error
([Section 8.3](#83-resource-bounds)), and a contradiction halts without
completing the closure ([Section 8.5](#85-contradictions)).
[Section 11.1](#111-what-a-checked-proof-establishes) defines what a checked
proof guarantees.

## 8. Evaluation and conclusions

### 8.1 Goal search

**Resolution order.** Search proceeds depth first. Within a body, the
processor selects goals from left to right, subject to the waiting
rules below. For each selected goal, apply the following procedure.

1. If the goal is a control, primitive or source inspection, use the
   corresponding procedure in [Section 4](#4-goals-and-primitives) or
   [Section 6.3](#63-source-rule-inspection). This completes dispatch.
2. Otherwise, try derived facts with the same name and arity in the
   order in which forward rules derived them.
3. Then try program facts and backward rules with the same name and
   arity in clause order. Rename each clause apart before unifying its
   head with the goal. On a rule match, solve the body in place of the goal.

**Waiting goals.** A **body** is a sequence of goals forming a
conjunction. The body of a rule, an argument of `query` or
`contradiction`, and each [goal position](#41-goal-syntax) inside a
control form separate bodies.

| Goal | Wait condition |
| --- | --- |
| Variable in goal position | The variable is unbound. |
| `not(G)` | `G` contains a named unbound variable. |
| `when_ground(Ts, G)` | No term in `Ts` is ground. |
| Primitive | It has an unbound variable and executing it would raise an error. |

**Goal selection.** Maintain the set of deferred goals separately for
each body. At each selection point, apply the first applicable step.

1. If any deferred goal is ready, run the first ready goal in written order.
2. If a written goal remains unexamined, consider the next one. If it
   waits, set it aside and repeat selection. Otherwise run it.
3. If any deferred `when_ground` goal remains, run the first such goal
   even if it still waits.
4. If other deferred goals remain, run the first and raise its error.
5. Otherwise the body is complete.

A goal in an inner body, including the argument of `call` or `not`,
cannot wait for a binding from an enclosing body. Backtracking restores
the deferred goals at the point to which the search returns.

For example, with `fact(price(3))`, the rule
`implied_by(total(T), [is(T, add(P, 1)), price(P)])` answers `total(4)`:
the arithmetic waits until `price(P)` binds `P`. Since only `when_ground`
and goals that would raise an error wait, a search in which no goal raises
an error runs every body in written order.

Each clause attempt MUST rename its variables apart before unification. An
appended backward clause is eligible only through its derived instances,
tried in creation order; each binds its captures before its head meets the
goal, and searches only its own body.

A tabled call ([Section 3.4](#34-statements)) is answered not by steps 2
and 3 but from its **table**: the set of the call's instances that hold,
which steps 2 and 3 would give if every inner tabled call were answered
from its own table. A table is the least such set, and the tables of calls
that depend on one another are the least sets that together satisfy this.
A tabled call's answers are its table's members, each once, in the standard
order ([Section 2.4](#24-standard-order)), members equal in that order (such
as answers differing in `0.0` and `-0.0`) ordered by canonical text
([Section 9.2](#92-canonical-atoms-numbers-variables-and-lists)). Every
answer of a tabled call MUST be ground: a search for a table that finds a
nonground instance MUST raise an error. A table holds for the derived facts
at the point it is called; once a forward rule publishes a fact, a later
call is answered from the facts it then has.

An implementation MAY compute tables in any way that gives these answers,
for example by searching a new tabled call by steps 2 and 3, with inner
tabled calls answered from their tables as they stand, and searching calls
that depend on one another again, in turn, until none finds a new instance.
A ground tabled call can have no answer but itself, so its table is
complete once it has that answer, whatever the tables its search consults
still lack, and an implementation SHOULD then stop: with `tabled('r', 1)`,
`fact(r(0))` and `implied_by(r(N), [r(M), is(N, add(M, 1))])`, the table of
`r(M)` grows forever, but `r(3)` has its answer once that table holds `2`.
For example:

```js
tabled('path', 2)
fact(edge('a', 'b'), edge('b', 'a'))
implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])
implied_by(path(X, Y), edge(X, Y))
```

Without the `tabled` statement, `path('a', Y)` recurs indefinitely; with
it, `path('a', Y)` answers `path('a', 'a')` and then `path('a', 'b')`.
`findall`, `findall_sorted`, `once` and `not` take a tabled call's answers
in this order. Stratification
([Section 6.1](#61-dependencies-and-stratification)) does not depend on
tabling, so a negation or collection never consults a table its own search
depends on.

### 8.2 Forward evaluation and witnesses

**Round order.** Process strata in increasing rank order
([Section 6.1](#61-dependencies-and-stratification)). Within each
stratum, repeat rounds until a round adds neither a fact nor a rule
instance.

**Clause evaluation.** Visit clauses in clause order in each round.

1. For an appended clause, visit its derived instances in creation
   order ([Section 6.2](#62-inline-rule-templates)). Skip a potential
   clause with no instances.
2. Evaluate all instances of the clause against the same current state.
   Collect every solution before publishing any conclusion of that clause.
3. Publish solutions in discovery order. Within each solution, publish
   heads in their stated order.

**Example.** Given `p(1)` and `p(2)`, the rule
`implies(p(X), [a(X), b(X)])` publishes `a(1)`, `b(1)`, `a(2)`, `b(2)`.

**Head processing.** For each head variable that remains unbound,
construct a **Skolem term**
`skolem(Rule, Variable, Arguments)`.

| Component | Construction |
| --- | --- |
| `Rule` | Use the rule’s clause number. |
| `Variable` | Use the head variable’s name as written in the program, with anonymous names `_0`, `_1`, … as in [Section 3.3](#33-term-construction). If several head variables denote the same term, use the first in head order, regardless of the direction of unification. |
| `Arguments` | List the ground values assigned to the other head variables in order of first occurrence in the heads. |

**Name collisions.** A solution value can introduce a variable that
has no corresponding head variable. Preserve its name if no other term
of the firing uses that name. Otherwise append the first available
suffix from `1`, `2`, …, processing variables in order of first
occurrence in the heads.

Derived facts are ground except for [scoped inspection patterns](#63-source-rule-inspection).
A rule that continually produces new firings does not terminate
([Section 8.3](#83-resource-bounds)). The checker recomputes Skolem
terms during [replay](#114-replaying-derived-facts).

**Publication.** The action depends on the head.

- A head `'true'` reports the body instance as a conjunction once per
  distinct instance, using canonical text identity.
- A head `'false'` records `'false'` and stops all reasoning.
- A template head derives a [rule instance](#62-inline-rule-templates).
- Any other head is added as a derived fact unless an identical fact is
  already derived or is a ground fact of the program.

When the run asks its own goals ([Section 8.4](#84-external-goals)), rules
whose heads are all `'true'` are not run.

A chain-stratified program ([Section 6.4](#64-chain-stratification)) runs
its forward rules by chain strata instead. Rules of rank 0 run in rounds; a
round of rank `k > 0` runs only after a round of each lower rank, in
increasing order, that added nothing; after a round of any rank that adds
something, rank 0 runs again. Reasoning ends after a round of the highest
rank adds nothing, the latest rounds of all lower ranks having added
nothing. So no rule fires while a rule of a lower rank has a firing left.

In a stratum with restricted rules, the other rules run in rounds as above.
A round of the restricted rules, in restraint order, follows only a round
of the other rules that adds nothing, and is followed by rounds of the
other rules again when it adds something. The stratum ends with a round of
its restricted rules that adds nothing, so their guards see what the other
rules derive.

A restricted rule `A` **restrains** a restricted rule `B`, both renamed
apart, when for some head `h` of `B` with a head-only variable of `B`, the
heads of `B` sharing a head-only variable with `h` (`h` included) unify, one
after another under one substitution, each with some head of `A`: firing
`A` can then satisfy `B`'s heads. The **restraint order** of a set of
restricted rules repeatedly takes the first rule, in clause order, that no
other remaining rule restrains, or the first remaining rule when every one
is restrained. A chain stratum ([Section 6.4](#64-chain-stratification))
runs its restricted rules after its other rules, in restraint order.

When reasoning ends without a contradiction, every guard of a published
restricted firing MUST hold again in the final facts, with the firing's
bindings. Otherwise later facts satisfy the firing's heads, its witness is
not needed and the result depends on the order of rule applications: the
run MUST fail with an error. For example,

```js
fact(f('a'))
restricted(f(X), h(W))
implies(g(X, Y), h(Y))
restricted(f(X), g(X, W))
```

fails: the second rule makes `h(skolem(2, 'W', []))`, and the last rule's
`g('a', skolem(4, 'W', ['a']))` then gives `h(skolem(4, 'W', ['a']))`,
which satisfies the second rule's head too.

A generator uses its scope projection
([Section 6.2](#62-inline-rule-templates)) as its head when constructing
witnesses. An appended forward clause prepends one element to `Arguments`:
the grounded capture list of its rule instance, `[]` when empty, so that
witnesses of different captured contexts differ even when a head does not
mention those values. Original clauses, generators included, use the
ordinary witness convention.

Scoped inspection variables ([Section 6.3](#63-source-rule-inspection))
are kept instead of receiving witnesses, so such a conclusion is a
universal pattern. It is not added when a pattern identical up to renaming
of its variables was already derived.

### 8.3 Resource bounds

An implementation MAY impose resource bounds. The limits and their
configuration are implementation-defined. Exceeding a bound MUST raise
an error. A processor MUST NOT present a partial result as complete.

**Counting rules.** When the implementation bounds search depth,
inferences or rounds, the following rules apply.

- A goal asked from outside or in a forward rule's premise is at level 0;
  a goal solved by a rule is one level deeper than the goal whose body it is
  in, and a goal solved by a fact adds no level. Solving a goal through more
  nested rule bodies than the depth bound allows exceeds it.
- Every goal the search starts, including each conjunction, control and
  primitive, counts once toward the inference bound, in forward premises as
  in goals: the goal `[p(X), p(Y)]` against one fact starts three goals.
  A rule body is flattened to its goals
  ([Section 3.5](#35-clause-constraints-and-numbering)), so the same array
  as a forward premise starts two.
- Every forward round of a stratum counts toward the round bound, including
  the final round that adds nothing; a stratum without forward rules has no
  rounds.
- The searches that make a table ([Section 8.1](#81-goal-search)) count as
  other searches do. How often and at what depth a table is searched
  depends on how it is computed, so the counts of a program with tabled
  calls are implementation-defined.

### 8.4 External goals

A run MAY be given goals. Each goal is read on its own, so goals share no
variables: `p(X)` and `q(X)` given separately ask two unrelated questions.
After forward reasoning, the goals are solved in turn, and each solution is
reported as the instance of its goal, unless an instance identical up to
renaming of its variables was already reported for this goal or an earlier
one of the same run.

### 8.5 Contradictions

A run halts exactly when it concludes `'false'`. The halt is part of its
result and stops evaluation
([Section 8.2](#82-forward-evaluation-and-witnesses)).

### 8.6 Reported conclusions

Select the first applicable row.

| Condition | Conclusions in output order |
| --- | --- |
| The run halted | All derived facts in derivation order, ending with `'false'` |
| The run received external goals | Reported instances of those goals |
| A forward rule has a head `'true'` | Reported instances in order of first report. There MAY be none. |
| Otherwise | All derived facts in derivation order |

Derived facts of the relations [Section 6.5](#65-alternatives-and-cases)
adds, whose names begin with `cases:`, are not conclusions.

Rule instances are not facts and cannot be queried as enabling predicates.

Written as a document, a run's output is a comment line saying which of
these the conclusions are, followed by the canonical text
([Section 9](#9-document-syntax-and-canonical-text)) of each conclusion, one
per line. The comment MUST say whether the run halted or the conclusions
answer goals, answer `query()` rules or are derived facts, and MUST say so
when there are none. Comments are informative, MAY be worded differently,
and are ignored when the output is read
([Section 9.1](#91-accepted-document-syntax)).
[Section 22](#22-json-ld-conclusions) defines how they are written as RDF.

### 8.7 Proof generation

When a proof is requested, each solution records how each of its goals was
justified: by a fact or rule of the program, a derived fact (whose own record
is kept), a primitive, a control, an absence (a negation) or a collection. For
each conclusion the first derivation found is recorded. The proof ([Section
10](#10-proof-documents)) holds a call table, with every answer, for each call
its original questions make, so a table can search beyond where the run
stopped, as under `once`; the listings those searches consult; and the steps
that replay the listed facts. A halted run's proof replays its claims instead.

A reasoner MUST check every proof it generates
([Section 11](#11-proof-checking)) before returning it, and MUST fail with
an error rather than return a proof that does not check, as for results the
format cannot establish
([Section 11.1](#111-what-a-checked-proof-establishes)) or a table that
would meet an error. It MAY bound the work of constructing the certificate,
but MUST report an error when those bounds prevent evidence that passes the
check. The answers of evaluation do not depend on that work. A successful
run without conclusions has a proof without claims, whose certificate
establishes that no answers are required
([Section 11.5](#115-deciding-the-claims)).

## 9. Document syntax and canonical text

**Readers** MUST parse documents using the syntax below and MUST NOT
execute any expression. [Appendix A](#appendix-a-document-grammar)
defines the grammar.

**Writers** MUST use the canonical forms in Sections
[9.2](#92-canonical-atoms-numbers-variables-and-lists)–[9.4](#94-variable-scope-in-output).

### 9.1 Accepted document syntax

A document is UTF-8 text of expression statements. A statement ends at a
line feed outside brackets, at `;`, or at the end of the document. Empty
statements, comments (`// ...` and `/* ... */`) and indentation are ignored.
Each term records the line where its expression begins. Writers emit one
expression per line. Readers accept exactly:

- a string literal in single or double quotes, with the escapes below: an
  atom;
- a decimal integer literal with optional suffix `n`, or a finite decimal
  float literal with a point or exponent: a number;
- a name: the variable of that name. Each `_` is a new anonymous variable
  ([Section 4.2](#42-controls)). A name starting with `VAR_` is decoded
  ([Section 9.2](#92-canonical-atoms-numbers-variables-and-lists)), and a
  malformed encoding is rejected; a decoded name is a named variable even
  when it is `_`, so `VAR___` twice is one variable;
- a call of a plain name: the compound, or the atom when there are no
  arguments; `struct('name', ...)` as in [Section 9.3](#93-canonical-compounds);
  `and` and `or` with more than two arguments as in [Section 4.2](#42-controls);
- an array literal: the list. Only the last item MAY be spread (`...Tail`),
  and is then the tail; `[...T]` is `T`;
- an object literal `{K: V, ...}` with name or string keys: the list of
  `struct('=', K, V)` terms, in order;
- a minus sign directly before a numeric literal: the negative number;
- an expression in parentheses: that expression.

A call, an array and an object may end with a trailing comma. All other
syntax MUST be rejected, including operators other than a numeric minus,
property or subscript access, spread call arguments, assignments,
declarations, functions and template literals.

Numeric literals MUST be decimal without separators. An integer other than
`0` MUST NOT start with `0`, nor may the digits before a float's point or
exponent: `00.5` and `05.5` MUST be rejected, while `0.5` and `0e1` are
floats. A float literal denotes the nearest binary64 value. One that
underflows reads as a zero of its sign (`1e-400` reads as `0.0`); one too
large for a finite float MUST be rejected. Reading canonical text MUST
recover the original term.

A line feed outside a comment MUST NOT separate a call's name from its `(`,
or a numeric minus from its literal. Other line feeds inside brackets are
layout.

Bare names are variables regardless of case: `alice` is a variable, while
`'alice'` and `alice()` are atoms. `float(2)` is a compound, not a float
literal. An array denotes list data; only reading it as a goal applies the
conjunction rules of [Section 4.1](#41-goal-syntax).

String escapes are `\\`, `\'`, `\"`, `\n`, `\r`, `\t`, `\b`, `\f`,
`\v`, `\0` (not followed by a decimal digit), `\xHH`, `\uHHHH` and
`\u{H...}` with one to six hexadecimal digits denoting a Unicode code point.
Other escapes MUST be rejected, and so MUST unescaped characters
U+0000–U+001F other than tab, raw line feeds and carriage returns included.
U+2028 and U+2029 may appear in a string as themselves. Outside strings,
layout is spaces, tabs, carriage returns, line feeds, the byte-order mark
and comments.

Names use ASCII letters, digits and `_`, and begin with a letter or `_`.
These names are reserved, both bare and as call names:

```text
await break case catch class const continue debugger default delete do else
enum export extends false finally for function if implements import in
instanceof interface let new null package private protected public return
static super switch this throw true try typeof var void while with yield
undefined NaN Infinity
```

Object keys may use reserved names, since keys denote atom text.

### 9.2 Canonical atoms, numbers, variables and lists

- An atom is single-quoted. Backslash and quote are escaped as `\\` and
  `\'`; newline, tab, carriage return, backspace, form feed and vertical tab
  as `\n`, `\t`, `\r`, `\b`, `\f` and `\v`; other characters in
  U+0000-U+001F or U+007F-U+009F, U+2028, U+2029 and lone UTF-16
  surrogates as `\uHHHH` with four lowercase hexadecimal digits. All other
  characters are written literally. The empty-list atom is written `[]`.
- An integer is decimal, without suffix, leading zeros or plus sign.
  Float zeros are `0.0` and `-0.0`, by sign. A nonzero float is the
  decimal with the fewest significant digits that rounds to its binary64
  value; among equally short candidates, the one closest to the exact
  value; on a tie, the one with an even last significant digit. With a
  normalized decimal exponent from -4 through 15, use fixed-point form with
  at least one fractional digit, as in `0.1` or `2.0`. Otherwise use
  scientific notation: one digit before the decimal point, no point for a
  single significant digit, then `e`, an explicit exponent sign and at
  least two exponent digits, as in `1e+22` or `1e-05`.
- A variable is written as its name when the name is an ASCII identifier
  (letters, digits and `_`, not starting with a digit), not a reserved name
  of [Section 9.1](#91-accepted-document-syntax), not `_`, and does not
  begin with `VAR_`. Any other name is written `VAR_` followed by the name
  with ASCII letters and digits kept, each `_` doubled and each other
  character `c` replaced by `_hex_`, `hex` being the lowercase hexadecimal
  code point of `c`: `A-B` is written `VAR_A_2d_B`. A reader decodes it
  ([Section 9.1](#91-accepted-document-syntax)).
- A list is written `[I1, I2, ...]`; an open or improper list ends with `, ...Tail`.

### 9.3 Canonical compounds

A compound is written `name(A1, A2, ...)` when its name is an ASCII
identifier, not a reserved name of [Section 9.1](#91-accepted-document-syntax)
and not `struct`, and `struct('name', A1, ...)` otherwise. Arguments are
separated by `, `.

A left-built chain of conjunctions or disjunctions, `and(and(A, B), C)`,
is written as one call, `and(A, B, C)`. A compound `and/N` or `or/N` with
more than two arguments is written with `struct`: `struct('and', A, B, C)`.

### 9.4 Variable scope in output

In the conclusions of a run and in a proof document
([Section 10](#10-proof-documents)), variables are named `A`, `B`, ...,
`Z`, `A1`, ..., `Z1`, `A2`, ... in the order the document first shows them,
across the whole document, conclusions first. A check report keeps the
proof's names ([Section 12](#12-check-reports)). The call tables of a proof
(`called/2`, [Section 10.3](#103-certificate)) name their variables in a
scope of their own, keeping anonymous variables distinct from named ones.

## 10. Proof documents

### 10.1 Structure

A proof is a [data document](#91-accepted-document-syntax). Write the
following parts in order. Omit an optional part and its leading empty
line when that part is absent.

1. **Conclusions.** Write the [run output](#86-reported-conclusions)
   including its comment line and one conclusion per line.
2. **Steps.** If the proof contains [steps](#102-steps), write an empty
   line, comment lines describing the records, and one
   `step(Goal, By, Bindings, Uses)` per recorded inference.
3. **Certificate.** If the proof contains a [certificate](#103-certificate),
   write an empty line and an introductory comment line. Write each
   `derived(Pattern, Facts)` listing in order of first consultation.
   Then write each `called(Call, Answers)` table in the order in which
   the search first encountered its call.

Comments are informative, MAY be worded differently, and are ignored when
the document is read. Every statement other than `step/4`, `derived/2` and
`called/2` is a **claim**, wherever it stands.

### 10.2 Steps

A step records the firing behind a derived fact, and how its uses were
solved where the call tables cannot show it. `Goal` is the derived goal with
every variable the whole solution bound replaced by its value. `Uses` is the
list of the goals that justify `Goal`, in the body's written order, whatever
order the search solved them in ([Section 8.1](#81-goal-search)). When a
goal uses a ground derived fact or tabled answer, record that fact or answer
with its own zero signs ([Section 11.4](#114-replaying-derived-facts)). `By` is
one of:

| `By` | Meaning | `Bindings` | `Uses` |
| --- | --- | --- | --- |
| `clause(N)` | `Goal` is an instance of a head of rule `N`, whose body instance is `Uses`. For a rule appended by a template, the body is its full body, the generators' premises first ([Section 6.2](#62-inline-rule-templates)). | the rule's variables | the body instance |
| `'control'` | `Goal` is `call(G)`, `when_ground(Ts, G)` or a disjunction, solved by `Uses`. | empty | the conjuncts of `G` or of the side that was solved, so `or(or(A, B), C)` solved by `A` uses `or(A, B)` |

`Bindings` is an object from the cited rule's variable names, as the program
wrote them, to their values in this step: `{X: 'socrates'}`. A key that is
an ASCII identifier (letters, digits and `_`, not starting with a digit) is
written bare, any other as a string: `{'A-B': 1}`. A reasoner writes every
variable of the rule, in order of first occurrence in the rule, a forward
rule's body first. A checker requires only that the bindings agree with the
step ([Section 11.4](#114-replaying-derived-facts)).

A proof holds exactly the steps its check follows
([Section 11.4](#114-replaying-derived-facts)): the step of each listed
fact, of each answer of a consulted call table of a tabled call and, for a
halted run, of each claim; and, recursively within the firings and
derivations they record, the step of each use of a tabled relation and of
each use whose call the tables answer only through derived facts or tables
of tabled calls. Each distinct goal (by canonical text) has at most one
step; a derived pattern ([Section 6.3](#63-source-rule-inspection)) has one
up to the renaming of its variables. When the run derived a goal in several
ways, its step records one that does not rest on the goal itself, such as
the derivation of least height. Steps follow a depth-first walk from
the listed facts, in listing order, then from a halted run's claims, then
from the answers of tables of tabled calls, table by table in the order of
[Section 10.1](#101-structure), each table's answers in order.

### 10.3 Certificate

- `called(Call, Answers)` is a **call table**: `Call` is a goal as a search
  called it, before any later binding. `Answers` is the array of its
  answers, each the instance of `Call` one solution gave, in the order of
  [Section 8.1](#81-goal-search), repetitions included; for a tabled call,
  the answers as [Section 8.1](#81-goal-search) gives them, each once, in
  the standard order. Each answer's variables are its own, shared neither
  with `Call` nor with another answer.
- `derived(Pattern, Facts)` is a **listing**: `Pattern` is the name of a
  relation that forward rules conclude applied to distinct variables, or the
  name alone for arity 0. The `i`-th argument of every listing's pattern is
  one and the same variable, named with the rest of the document
  ([Section 9.4](#94-variable-scope-in-output)). `Facts` is the array of
  every fact the run derived for that relation, in the order derived
  ([Section 8.2](#82-forward-evaluation-and-witnesses)).

There is a call table for each call to a relation that a backward rule
defines or forward rules conclude, made by the searches and replays of
Sections [11.3](#113-answering-calls) and [11.4](#114-replaying-derived-facts);
a call to a relation defined by facts alone needs none. There is a listing
for each relation forward rules conclude that those searches consult.

Two calls identify the same call table only when they are identical up to
renaming **that preserves anonymous-variable status** ([Section 4.2](#42-controls)),
nested compounds included; there MUST NOT be two such tables. Answers are
compared the same way. The call tables share a variable naming scope of their
own: writers name named variables `A`, `B`, ..., counting variables in
first-occurrence order across the tables, and anonymous ones `_0`, `_1`,
... by their position in the same order. A named call returning an
anonymous parameter may be:

```js
called(p(A), [p(_1)])
```

## 11. Proof checking

**Inputs.** The checker receives the source program, the proof document
and any external goals the proof answers. The program determines the
clauses. The program and external goals determine the questions. The
proof supplies the evidence.

**Result.** The checker returns `checked` if all checks succeed.
Otherwise it returns a list of failures.

**Evidence boundary.** The checker MUST NOT call a reasoner to supply
missing evidence. It executes primitives, expands each consulted call
one level against the program, answers inner calls from the certificate’s
tables and replays recorded firings. Each consulted table is itself
subject to expansion. A cycle of tables cannot justify itself.

**Initial bindings.** Start from the original questions. Evaluate each
call with the bindings available when the search reaches it. Substituting
the final values from a step can change the result.

**Example — first-answer selection**

```js
fact(value('a'), value('b'))
implied_by(p(X), value(X))
implied_by(q(X), once(p(X)))
```

For the external question `q(X)`, `once(p(X))` selects `'a'`, so the only
answer is `q('a')`, although the specialized call `once(p('b'))` succeeds.
Tests of variable state and collections likewise depend on their actual
calls ([Section 7.5](#75-sets-and-operational-behavior)).

**Structural validation.** The checker MUST read the document as data
under [Section 9.1](#91-accepted-document-syntax), without executing it.
Any of the following conditions fails the check.

| Component | Failure condition |
| --- | --- |
| Document | The reader cannot parse the document. |
| Step | Bindings are not an object, uses are not an array, or two steps have identical goals. |
| Call table | Answers are not an array, or the table coincides with another table. |
| Listing | Facts are not an array, the pattern is not a name applied to distinct variables, or the listing coincides with another listing. |
| Variable | The name contains `#`. |

[Section 10.3](#103-certificate) defines when tables or listings
coincide. [Section 9.4](#94-variable-scope-in-output) defines the names
a writer produces.

### 11.1 What a checked proof establishes

A proof **checks** if the checker finds no failure. Its claims then
follow from the source program.

For a proof that has not halted, the verdict establishes both of the
following properties up to variable renaming.

- **Soundness.** Each claim answers an original question.
- **Completeness.** Each [required answer](#115-deciding-the-claims)
  occurs among the claims.

Consequently, a checked proof with no claims establishes that there are
no required answers.

For a program with negation, "follows" is relative to the facts the
listings hold: the check establishes that they are supported by replayed
firings, closed under the forward rules and consistent with every negation
decided from them. The tables of tabled calls are established the same
way: closed by their expansions, each answer supported by a replayed
derivation that does not rest on itself, so they are the least tables of
[Section 8.1](#81-goal-search). A stratified or chain-stratified program has
exactly one such set of facts ([Section 7.4](#74-negation-and-collection)),
its result, so the listings are the facts the original calls consult.

A checked proof does not establish:

- that the claims of a halted proof, which contain `'false'`, are every
  answer;
- that the program derives no `'false'`;
- that execution of the whole program terminates or reaches every question;
- that the supplied program expresses the author's intended model.

The proof format cannot establish these results, so their proofs do not
check:

- a first answer or collection requiring an answer order that is not
  certified ([Section 11.3](#113-answering-calls));
- a firing of a restricted rule with a guard whose listing has no
  certified order ([Section 11.3](#113-answering-calls));
- `compare/3` on terms that are not ground, since renaming a table need not
  preserve the order of variable names;
- a search whose table would not close.

### 11.2 Original questions

Determine the **original questions** using the first applicable row.

| Condition | Questions |
| --- | --- |
| A claim is `'false'` | None. The proof is [halted](#115-deciding-the-claims). |
| The caller supplied external goals | Those goals |
| At least one forward rule has head `'true'` | The bodies of those rules, each read as a conjunction |
| Otherwise | The ordinary forward heads other than `'false'` |

Count two questions once if they differ only by a variable renaming
that preserves anonymous-variable status. Keep the questions in their
original form, without the proof’s final bindings.

### 11.3 Answering calls

Each original question is searched as [Section 8.1](#81-goal-search)
specifies, except:

- A call to a relation that backward rules define or forward rules conclude
  is answered from the call table whose call is identical to it up to
  renaming that preserves anonymous-variable status, each answer renamed
  apart before use. A call without a table cannot be established.
- A call to a relation defined by source facts alone is answered from those
  facts, in clause order, with no table.
- An inspection goal is answered from the catalogue of
  [Section 6.3](#63-source-rule-inspection), in source order, each rule
  renamed apart, with no table.
- Primitives run as [Section 4.3](#43-primitives) specifies; `not`, `once`
  and the collections keep their meanings of [Section 4.2](#42-controls);
  a goal that waits is set aside as [Section 8.1](#81-goal-search) says.
  `compare/3` with a compared term that is not ground cannot be
  established. A search that raises an error fails the check.

The **expansion** of a call is one level of the search of
[Section 8.1](#81-goal-search): its relation's listed facts in listing
order, each derived pattern renamed apart, then source facts and backward
rules in clause order, each rule's body searched in its place with inner
calls answered as above. Each consulted call table MUST equal its
expansion: the same number of answers, each identical, up to renaming that
preserves anonymous-variable status, to the answer in the same position.
For a tabled call, the expansion's answers are first put as
[Section 8.1](#81-goal-search) puts a table's: each once, in the standard
order; one that is not ground fails the check. The table of a ground tabled
call whose one answer is the call itself is not expanded: the call can have
no other answer, and the replay of [Section 11.4](#114-replaying-derived-facts)
establishes that one, so its search need not close.

A backward rule appended by a template ([Section 6.2](#62-inline-rule-templates))
answers through its instances; it has none when any of its enclosing
generators is not in the program. Otherwise, search the generator's part of
its body first, with none of the call's bindings, and take its solutions in
order, skipping any whose captured values are identical to an earlier
one's. For each, unify the call with the head and search the template's
part of the body. This is the order in which the run made the instances
only when the generator's search consults no table and no listing, and its
generators have no guard and introduce no witnesses; otherwise the search
cannot be established. Nor can captured values that are not ground.

The tables a search consults, directly or through the expansions of other
tables and the closure of listings, MUST NOT depend on themselves, except
through the table of a tabled call: a cycle through one is the fixpoint of
[Section 8.1](#81-goal-search), whose leastness the replays of
[Section 11.4](#114-replaying-derived-facts) establish.

A table has **certified answer order** exactly when it is the table of a
tabled call, whose order is that of its answers; when it has at most one
distinct answer; or when every listing its expansion consults has certified
order and every table it depends on has certified answer order. A search
whose `once` or `findall`, or whose `findall_sorted` with a result that is
not ground, consults a table without certified answer order cannot be
established. A `findall_sorted` of ground items depends on the solutions
and how often each occurs, not on their order.

Support and closure do not show the order in which forward facts were
published, so that order is shown by recomputing the rounds that published
them. The **cone** of a relation that forward rules conclude is the
smallest set of such relations that holds it and every such relation that
a forward rule concluding a member concludes, or that its body reaches: by
calling it, inside controls included, or by calling a relation whose clauses
reach it. The backward rules of a member count as such clauses. A listing has **certified order** when the forward
evaluation of its relation's cone, recomputed as follows, derives exactly
the facts of the cone's listings, each listing in its order:

- The forward rules with a head of a member run as
  [Section 8.2](#82-forward-evaluation-and-witnesses) runs them: stratum by
  stratum in increasing rank, the rules of a round in clause order. In a
  stratum with restricted rules, the others run in rounds until one derives
  nothing; then those of the cone run in a round, in the restraint order of
  all the stratum's restricted rules; and the others again when that round
  derives something. The stratum ends with a round that derives nothing,
  of its restricted rules when it has any.
- A rule searches its body ([Section 8.1](#81-goal-search)) over the facts
  derived before it in its round. A goal of a member is answered by the
  facts of its listing derived so far, in listing order, then by the
  program's facts and backward rules of its relation, in clause order, each
  rule's body searched in its place. A goal of another relation that reaches
  a member with listed facts still to be derived is searched in its place
  too, since its call table holds the answers of the whole run rather than of
  that point. Any other goal is answered from the certificate, as this
  section says.
- All of a rule's solutions are found before any is published. Each
  solution's heads, its witnesses bound to their Skolem terms, are taken
  in stated order; a head that is no member, or is identical to a fact
  derived before or to a ground fact of the program, is skipped. Every
  other head MUST be the next fact of its relation's listing not yet
  derived.
- Once the rounds of the highest stratum end, every fact of the cone's
  listings MUST have been derived, and the guard of every firing of a
  restricted rule MUST hold again, with that firing's bindings, over all
  the listed facts ([Section 8.2](#82-forward-evaluation-and-witnesses)).

A guard is the last goal of its rule's body, so it is searched over the
facts derived before its rule in that round: what the run knew when the
rule fired. The listing of a relation that a restricted rule concludes MUST
have certified order, whether or not a search needs its order: closure and
replays alone would also accept the facts of another order of restricted
firings.

No other forward rule concludes a fact these rules read, so these are the
run's own rounds for the cone. Its listings, and the call tables the
recomputation consults, are consulted by the search that needs the order.
The order cannot be established when the program has rule templates, chain
strata or inspection goals; when a member is tabled or has a listed fact that
is not ground; when a body calls a variable, directly or through the clauses
of the relations it calls; or when it reaches a member through a tabled
relation. A checker MAY bound the searches made in place, as
[Section 8.3](#83-resource-bounds) bounds a run; beyond its bound the order is
not established.

For example, with `fact(s(2), s(1))`, `implies(s(X), p(X))` and
`implied_by(all(L), findall(X, p(X), L))`, the question `all(L)` is
answered by `all([2, 1])`: the listing `derived(p(A), [p(2), p(1)])` has
certified order, since the rule's one round derives `p(2)`, then `p(1)`. A
proof whose listing, table and claims all hold `[1, 2]` instead fails.

Every consulted listing MUST be closed. Each of its facts has its
relation's name and arity and is ground, unless the program inspects source
rules and the fact is a derived pattern. A listing is **closed** when, for
every forward rule with a head of its relation, each solution of the rule's
body under the certificate gives head instances that are listed (a pattern
up to the renaming of its variables) or are ground source facts. The rule's
witnesses are bound to their Skolem terms for this
([Section 8.2](#82-forward-evaluation-and-witnesses)). A head instance that
is not ground cannot be established unless the program inspects source
rules; it is then a derived pattern the listing must hold, and its replay
decides whether an inspection supplied its variables. A rule appended by a
template searches its whole body, generator's part first; one whose
enclosing generators are not all in the program never fires and is skipped.
A rule within a template's scope that introduces witnesses, or whose
generators have a guard or introduce witnesses, cannot be established.

For example, with `fact(p('a'), p('b'))`, `implied_by(r(X), p(X))` and the
question `r(X)`, the certificate holds the call table:

```js
called(r(A), [r('a'), r('b')])
```

Expanding `r(X)` answers its call `p(X)` from the facts, giving `r('a')`
and `r('b')`, which equal the table. A table without `r('b')`, or with
`r('c')`, fails.

With the `path` program of [Section 8.1](#81-goal-search) and the question
`path('a', Y)`, the certificate holds the table

```js
called(path('a', A), [path('a', 'a'), path('a', 'b')])
```

whose expansion consults the table itself: the first rule's call
`path('a', Z)` is answered by it, giving `path('a', 'b')` and
`path('a', 'a')` again, and the second rule gives `path('a', 'b')`. Once
each, in the standard order, these equal the table. If `edge('c', 'c')`
were a fact, the table `[path('a', 'a'), path('a', 'b'), path('a', 'c')]`
would also equal its expansion; the replays of
[Section 11.4](#114-replaying-derived-facts) reject it, since
`path('a', 'c')` could then only rest on itself.

### 11.4 Replaying derived facts

Support and closure show which facts a listing must hold, not that each was
derived by a firing the run could make. Every fact of every consulted
listing MUST therefore **replay** the firing its step records, and so MUST
each claim of a halted proof. Closure alone also admits a table of a tabled
call holding answers that rest only on themselves, so every answer of every
consulted table of a tabled call MUST replay its step too, until the
replays consult no table whose answers have not replayed. An answer that
belongs to several tables replays once.

An answer of a tabled call replays the step whose goal it is, starting from
the answer itself with no other bindings. A step citing a forward rule
replays that rule's fact as below. A step citing a source fact or backward
rule renames it apart, unifies its head with the answer, and replays its
body, if any, against the step's uses, as for a backward rule below. Its
bindings must agree, and each step its replay followed must be its rule's
head with its body, up to the renaming of variables, as for a firing.

A forward rule can conclude a fact that backward rules or source facts also
give, as `implies(p(X), p(X))` does. The step of such a fact MAY cite the
backward rule or source fact instead. It then replays as an answer of a
tabled call does, starting from the fact itself, and an unrestricted forward
rule that introduces no witnesses and belongs to no template MUST conclude
the fact: with one of its heads unified with the fact, its body has an
answer under the certificate ([Section 11.3](#113-answering-calls)).

Otherwise a fact's step MUST cite a forward rule that introduces no witnesses within a
template's scope, and one with a guard only when the fact's listing has
certified order ([Section 11.3](#113-answering-calls)). For a rule appended by a template,
every enclosing generator MUST belong to the program and have no guard or
witnesses. Rename the rule apart and replay its body goals, starting with
no bindings, in the order of goal search ([Section 8.1](#81-goal-search)),
each against the use at its written position in the step. A goal that
waits is set aside and tried again before each next goal. A `when_ground`
goal set aside replays when no written goal is left; a body that would end
with any other goal set aside does not replay. Each goal replays as
follows:

- A primitive runs on the bindings at that point, taking its first solution
  under which the goal can still unify with the use. `compare/3` with a
  compared term that is not ground does not replay.
- `once/1`, `not/1`, `findall/3` and `findall_sorted/3` are evaluated from
  the certificate on the bindings at that point, with the binding and
  certified-order requirements of [Section 11.3](#113-answering-calls).
  The control MUST succeed, and its resulting goal MUST still unify with
  the use.
- A goal of a tabled relation replays as an answer of a tabled call: the
  step of its use replays, from the use, as above, and the goal MUST then
  unify with the use.
- Any other goal, as it stands at that point, is answered from the
  certificate as in [Section 11.3](#113-answering-calls) when that search
  consults no listing and no table of a tabled call. The answer identical
  to the use up to renaming is taken, or else the first answer under which
  the goal can still unify with the use. An answer's variables are a
  derived pattern's only when its search read the catalogue of
  [Section 6.3](#63-source-rule-inspection) or a listed pattern.
- Otherwise the goal follows the use's step. If the step cites a forward
  rule, that rule's fact replays in turn and is then unified with the goal.
  If it cites a backward rule, the rule is renamed apart, its head unified
  with the goal and its body replayed against the step's uses; for a
  backward rule appended by a template, the generator's part of the body
  replays before the head meets the goal, and the template's part after.
  `call/1`, `when_ground/2` and a disjunction replay the goals their
  `'control'` step uses, a disjunction from the side those uses form. Prefer
  a side that matches exactly. Otherwise, a ground goal can match its
  ground use by unification, including opposite signs of zero.
  A step whose replay meets the same step again does not replay, so derived
  facts support each other only without a cycle. Positive firings can thus
  replay when a halt left a relation unfinished, using the recorded step
  and its premises. Controls that require closure still require a settled
  certificate.
- After each goal, the goal MUST still unify with its use, since a step
  shows its goals after the whole solution's bindings.

Each witness is then bound to its Skolem term
([Section 8.2](#82-forward-evaluation-and-witnesses)), computed from the
values of the heads' other variables, which MUST be ground. A ground use
that followed a forward fact or tabled answer shows that evidence itself.
Its zero signs can differ from those of the corresponding call, which
keeps the signs of its existing bindings. In the following comparison,
use that checked evidence in the body instance. Once the whole firing
has replayed, the fact with the rule's body instance MUST be one of
the rule's heads with its body, and each step followed within the firing
its rule's head with its body, identical up to the renaming of variables;
a derived pattern's variables are all supplied by an inspection or a listed
pattern. Each step's bindings MUST name distinct variables of its rule,
whose values unify with what the replay gave them.

### 11.5 Deciding the claims

**Non-halted proofs.** The checker applies three tests.

1. **Evidence.** The certificate MUST answer each original question
   ([Section 11.3](#113-answering-calls)). Every fact in every listing
   consulted by the search MUST replay.
2. **Claims.** Each claim MUST be an instance of an original question
   and identical up to renaming to an answer of such a question.
   A more specific instance is insufficient. For example, `p('a')`
   cannot replace the answer `p(A)`.
3. **Coverage.** Every **required answer** MUST be identical to a claim
   up to renaming.

The [conclusion mode](#86-reported-conclusions) determines the required
answers for each question.

| Mode | Required answers |
| --- | --- |
| External goals or `query()` rules | All answers to the question |
| Derived facts | All facts in the question’s listing that are instances of the question. Source facts and backward answers are excluded. |

For example, with `fact(p('a'), p('b'))` and `query(p(X))`, a proof that
claims only `p('a')` fails, though `p('a')` follows. With
`implied_by(r(X), p(X))` and `query(r('c'))`, a proof without claims holding
`called(r('c'), [])` establishes that the question has no answers.

A halted run stopped before its fixpoint, so its questions have no
certified answers. In a halted proof, each claim, `'false'` included, MUST
replay as a derived fact ([Section 11.4](#114-replaying-derived-facts)), its
step citing the forward rule or `contradiction` that concluded it. A
listing its replays consult MUST still be closed, so a negation or
collection over a relation the halt left unfinished cannot be established.

### 11.6 Nothing unused

The checker MUST use every statement in the proof. A step, call table
or listing that fails the corresponding usage test invalidates the proof.

| Evidence | Usage test |
| --- | --- |
| Step | A replay follows the step. |
| Call table | A search, expansion, closure check, replay or order recomputation consults the table. |
| Listing | A search, expansion, closure check, replay or order recomputation consults the listing. |

## 12. Check reports

A check report is a [data document](#91-accepted-document-syntax).
Serialize the following records in order.

1. Write a comment line followed by the proof’s claims in proof order.
   Write one claim per line in canonical text, preserving variable names.
2. Write an empty line.
3. If verification failed, write a comment line, one `failure(Detail)`
   per failure and an empty line. Each `Detail` is an atom.
4. Optionally write comment lines explaining the outcome, followed by
   an empty line.
5. Write exactly one verdict.

| Outcome | Final record |
| --- | --- |
| Success | `verdict('checked')` |
| Failure | `verdict(failed(N))`, where `N` is the number of failure lines and `N ≥ 1` |

**Claim status.** The first comment MUST distinguish verified answers
from unverified claims. Apply the following rules.

- If the check fails, describe the claims as unverified.
- If the check succeeds for a halted run, describe the claims as
  following from a halted program.
- If the check succeeds for a non-halted proof with claims, describe
  them as checked answers.

For a successful check of a proof without claims, the comment MUST
state that there are no required answers
([Section 11.1](#111-what-a-checked-proof-establishes)).

If the check succeeds for a non-halted proof and the program has a
clause that concludes `'false'`, a comment MUST state that the check does
not show whether the program derives a contradiction.

Comments MAY
explain the checks of Sections [11.2](#112-original-questions)–[11.6](#116-nothing-unused),
but MUST NOT assert guarantees beyond those of the verdict. The wording of
comments and of `Detail`, and the number and order of failures, are
informative and MAY differ: conforming checkers agree on the verdict,
`checked` or failed. A report is ordinary data: `facts_from`
([Section 3.4](#34-statements)) states it as facts.

## 13. Conformance

**Conformance classes.** An implementation can implement checking
alone or both reasoning and checking. A reasoner also checks the proofs
it generates ([Section 8.7](#87-proof-generation)).

**Common requirements.** Every conforming implementation MUST load
Logic Script files as defined by Sections [15](#15-json-ld-notation)–[20](#20-loading-logic-script-files).
The JavaScript notation is OPTIONAL. Implementations supporting that
notation MUST follow Sections [3.1](#31-scripts)–[3.3](#33-term-construction).
Both notations share the [statement definitions](#34-statements) and
[clause constraints and numbering](#35-clause-constraints-and-numbering).

**Reasoner.** A conforming reasoner MUST implement Sections
[2](#2-terms) and [4](#4-goals-and-primitives)–[8](#8-evaluation-and-conclusions)
and produce conclusions and proofs according to Sections
[9](#9-document-syntax-and-canonical-text), [10](#10-proof-documents)
and [22](#22-json-ld-conclusions). It MUST also conform as a checker.

**Checker.** A conforming checker MUST implement Sections
[9](#9-document-syntax-and-canonical-text)–[12](#12-check-reports) and
[23](#23-json-ld-proofs-and-check-reports) against the supplied program.
This includes the clause and template rules of Sections
[3.5](#35-clause-constraints-and-numbering) and [6](#6-rule-structure).
The checker cannot invoke a reasoner to complete the certificate.

**Optional features.** [JSON-LD export](#21-export-to-json-ld) and
[selective disclosure](#24-selective-disclosure) are OPTIONAL. Implementations MUST identify their
supported roles and implement the requirements for those roles.
Implementations choose their own interfaces and test runners.

**Interoperability.** Conforming implementations agree on canonical
term spelling, conclusion order, proof contents and the verdict as
specified. Comment wording and failure details are informative.
Fresh variable names are unspecified where [Section 2.4](#24-standard-order)
says so. Float results of `exp`, logarithms, trigonometric and hyperbolic
functions, and `pow` with floats MAY differ by one unit in the last place,
so a proof whose answers rest on such a result MAY not check on another
implementation. Correctly rounded results are the same on every host and in
every implementation that gives them.

Tests and example documents can give evidence of conformance but do not
replace these requirements, and no implementation's behavior defines them.
Where a test or implementation disagrees with this specification, this
specification governs.

## 14. Security

**Execution boundary.** JavaScript programs execute code and require
the caller’s trust. A processor MUST read Logic Script files, proofs,
reports, goals and `facts_from` input as data without executing code.

**External references.** Loading a file can read its contexts and the
documents identified by `FactsFrom` statements. A deployment that loads
untrusted files SHOULD restrict which documents they can access.

**Resource limits.** A deployment accepting untrusted documents SHOULD
limit input size, nesting depth, processing time and memory in addition
to the [reasoning bounds](#83-resource-bounds).

**Regular expressions.** Matching a [regular expression](#43-primitives)
can take time exponential in the input length. Reasoning bounds do not
measure this time. A deployment running untrusted programs SHOULD limit
it separately.

**Proof scope.** A successful check establishes only the guarantees in
[Section 11.1](#111-what-a-checked-proof-establishes).

## 15. JSON-LD notation

A processor determines the role of a JSON-LD input from its RDF dataset.

1. Process the input as ordinary JSON-LD to obtain an RDF dataset.
2. If the dataset contains a node of type `ls:Program`, interpret the
   program using the Logic Script RDF vocabulary defined here.
3. Otherwise, treat the dataset as RDF input data.

Two Logic Script files that expand to the same RDF dataset describe
the same program. See [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/)
and [JSON-LD processing algorithms](https://www.w3.org/TR/json-ld11-api/).

Requirement words and errors have the meaning of
[Section 1.2](#12-requirements-and-notation). An error in a Logic Script
file is reported before any result is returned.

<a id="16-json-ld-program-documents"></a>

## 16. Logic Script files

A Logic Script file supplies an ordered list of statements. A run
combines one or more files into one program. Additional RDF inputs
supply data for evaluation.

| Property | Value |
| --- | --- |
| File extension | `.jsonld` |
| Media type | `application/ld+json` |
| Program type | `ls:Program` |

The following prefix bindings apply throughout this specification.

| Prefix | IRI |
| --- | --- |
| `ls:` | `https://eyereasoner.github.io/eyemind/logic-script#` |
| `var:` | `https://eyereasoner.github.io/eyemind/logic-script#var/` |
| `rdf:` | `http://www.w3.org/1999/02/22-rdf-syntax-ns#` |

Relative IRIs resolve as the document's JSON-LD processing options say.

### 16.1 The context

The context published at
`https://eyereasoner.github.io/eyemind/logic-script.jsonld` gives the
vocabulary short names, such as `Rule`, `if` and `then`. It is a JSON-LD
1.1 context whose terms are `@protected`: a document's own context can add
terms but cannot redefine these. A processor MUST supply this context for
that URL without fetching it, so Logic Script files, and JSON-LD data that
names the context, work offline.

| Term | Expands to | Container |
| --- | --- | --- |
| `Program`, `Fact`, `Rule`, `RestrictedRule`, `BackwardRule`, `Query`, `Contradiction`, `Tabled`, `FactsFrom` | `ls:` + the term | |
| `statements` | `ls:statements` | `@list` |
| `GenerateKey`, `Issue`, `Present`, `Verify`, `Revoke` | `ls:` + the term, with scoped fields for [selective disclosure](#24-selective-disclosure) | |
| `if`, `then`, `graph`, `quote` | `ls:if`, `ls:then`, `ls:graph`, `ls:quote` | `@graph` |
| `and`, `args`, `list` | `ls:and`, `ls:args`, `ls:list` | `@list` |
| `call`, `tail`, `arity` | `ls:call`, `ls:tail`, `ls:arity` | |
| `unquote` | `ls:unquote`, with IRI values | |
| `Float`, `String` | `ls:Float`, `ls:String` | |
| `comment` | `rdfs:comment` | |
| `Proof`, `CheckReport` | `ls:Proof`, `ls:CheckReport`, each with the terms of [Section 23](#23-json-ld-proofs-and-check-reports) in a type-scoped context | |
| `document` | `ls:document`, with IRI values, only within a `FactsFrom` statement | |
| `ls`, `var`, `rdf`, `rdfs`, `xsd` | prefixes | |

A document usually adds terms for its own data, in an array after the
published context:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "ex": "http://example.org/family#",
      "parent": { "@id": "ex:parent", "@type": "@id" } }
  ]
}
```

A term with `"@type": "@id"` reads a string value as an IRI, so in a
pattern `"parent": "var:y"` holds the variable `var:y`. Under such a term a
JSON number or boolean stays a literal, and a string literal needs a value
object, such as `{"@value": "Bob"}`.

### 16.2 Programs and statements

A program is a list of statements. This one has one rule: whoever has a
parent is a child.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "ex": "http://example.org/family#",
      "parent": { "@id": "ex:parent", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Rule",
      "if": { "@id": "var:x", "parent": "var:y" },
      "then": { "@id": "var:x", "@type": "ex:Child" }
    }
  ]
}
```

A statement has one of the following types, and the fields of that type. `if` and
`then` are graph patterns ([Section 17.1](#171-graph-patterns)); `and` is
an ordered list of goals ([Section 17.4](#174-goals)).

| Type | Fields | Meaning |
| --- | --- | --- |
| `Fact` | `then` | State triples and logical facts |
| `Rule` | `if`, `and`, `then` | Derive the heads forward |
| `RestrictedRule` | `if`, `and`, `then` | Derive the heads forward, unless known values already satisfy them |
| `BackwardRule` | `if`, `and`, `then` | Answer calls to its one head from its premises |
| `Query` | `if`, `and`, `then` | Report each eligible head for each match of the premises |
| `Contradiction` | `if`, `and` | Halt with the conclusion `'false'` when the premises succeed |
| `Tabled` | `call`, `arity` | Table backward calls with that name and nonnegative integer arity |
| `FactsFrom` | `document` | Read a saved term document as facts |
| `GenerateKey` | `seed` | Make a key pair |
| `Issue` | `issuer`, `seed`, `holderKey`, `validFrom`, `validUntil` | Sign the facts about one subject |
| `Present` | `and`, `audience`, `nonce`, `seed`, `at`, `neverUse`, `neverReveal` | Prove a ground call under a disclosure policy |
| `Verify` | `and`, `audience`, `nonce`, `at`, `trust` | Check a presentation against a ground call and trusted keys |
| `Revoke` | `issuer`, `seed`, `validFrom`, `validUntil`, `credentials` | Sign a list of revoked credentials |

[Section 24](#24-selective-disclosure) defines the last five statements and their optional fields.

The precise rules:

- The default graph of a Logic Script file MUST have exactly one subject
  with `rdf:type ls:Program`.
- That subject MUST have exactly one `ls:statements` value: the head of an
  RDF list giving the order of the statements. An empty list is an empty
  program.
- Each statement has exactly one `rdf:type`, and the fields of its type.
  Other properties, such as `comment`, annotate it.
- Every statement except `Fact`, `Tabled`, `Issue` and `FactsFrom`
  MUST have a premise: a triple in `if` or a goal in `and`.
- A `BackwardRule` has exactly one head.
- Every cell of an RDF list MUST have exactly one `rdf:first` and exactly
  one `rdf:rest`. The chain MUST end at `rdf:nil` and MUST NOT visit a cell
  twice.

A `FactsFrom` statement names, by an IRI resolved against the program's
base, a document that `facts_from` reads ([Section 3.4](#34-statements)):
a document of terms, or a proof, a check report or logical conclusions in
JSON-LD. Its terms are stated as facts in order, each proof record wrapped
as `proof_record(Record)`. [Section 11](#11-proof-checking) verifies a
proof against its source program.

**Combining files.** The `Program` node can have an IRI in `@id`. Each
`ls:requires` value, a property with no short name in the context, MUST be
an IRI identifying the `Program` node of exactly one supplied Logic Script
file; the processor MUST reject a missing or ambiguous requirement.
Requirements only check membership: they neither retrieve documents nor
change their order. Mutual requirements are allowed. All documents share
the same relations and working dataset.

## 17. JSON-LD patterns

A pattern looks like the data it matches, with variables where any value
may stand.

### 17.1 Graph patterns

The value of `if` or `then` is a JSON-LD graph represented by a node
object or an array of node objects. Each property contributes a
**triple pattern**. The statement uses those patterns to match or
produce triples. Their presence in the statement does not assert them
as input facts ([Section 19.1](#191-documents-and-their-datasets)).

**JSON-LD mapping**

- `@id` gives the subject;
- `@type` gives an `rdf:type` triple;
- a nested node object gives a triple whose object is that node;
- `@reverse` gives a triple in the other direction;
- `@list` gives the cells of an RDF list;
- literals, language tags and datatypes are written as in data.

A pattern matches the RDF terms of the dataset exactly as the RDF reader
represents them. This `if` field holds two triple patterns,
`var:x ancestor var:y` and `var:y parent var:z`:

```json
{
  "if": {
    "@id": "var:x",
    "ancestor": { "@id": "var:y", "parent": "var:z" }
  }
}
```

The triples of `if` form a *basic graph pattern*, as in SPARQL. Their
written order does not change which matches are found, but can change the
order in which they are found
([Section 19.1](#191-documents-and-their-datasets)), which `once` can see.
To fix the order, write separate graph goals in `and`
([Section 17.4](#174-goals)).

A named graph with its own `@id` outside `if`, `then` and the graph goals
is not a pattern, and is an error.

### 17.2 Variables and blank nodes

**Scope.** Every variable and every blank node has a *scope*: the part of
the document in which every occurrence of its name is the same variable or
blank node. Outside it, the same name is a different one.

The scope of a **`var:` variable** is its statement:

| Variable | Scope |
| --- | --- |
| `var:NAME`, and `var:_1`, `var:_2`, ... | The whole statement, including the graph terms, graph goals and call arguments inside it. |
| `var:_` | That one occurrence. Every `var:_` is a new anonymous variable. |

So `var:x` in `if` and in `then` is one variable; in two statements it is
two unrelated variables.

**Blank nodes and RDF.** Blank nodes that are data, those of input data
and of `Fact` statements, keep their RDF meaning: a label is one blank node
throughout its document, in all of its graphs, and two documents never
share a blank node, even under the same label. Blank nodes in patterns,
heads and graph terms are read as SPARQL reads those of a query: as names
scoped to one statement, or a part of one.

**The scope of a blank node.** Take the first row that applies to the
occurrences of the label within one statement:

| The occurrences in the statement | Scope | Meaning |
| --- | --- | --- |
| Inside a graph argument of a call ([Section 17.4](#174-goals)) | That graph argument | A variable of that goal only. |
| All inside one graph term ([Section 17.6](#176-graph-terms)) | The innermost graph term that contains all of them | "Something" within the quoted claim only. |
| In a `Fact`, otherwise | The document, as in RDF | A node of the data: one particular thing. |
| In the premises of any other statement | The statement | A variable of the statement, as in a SPARQL basic graph pattern. A node object without `@id` gives one. |
| In the `then` of a forward rule | The statement | A new node, a *witness*, shared by all heads of one firing and by firings that agree on their frontier ([Section 19.4](#194-statements-as-sentences)). |

A blank node of input data has that input document as its scope. Some
consequences, for the same label used in two places:

| Where the label is used | Result |
| --- | --- |
| In two `Fact` statements of one document | One node, as in RDF. |
| In a `Fact` and in input data, or in `Fact` statements of two Logic Script files | Two nodes, as when RDF merges two documents. |
| In a `Fact` and in the premises of a rule | The rule's blank node is a variable that can match any node, the `Fact`'s included. |
| In a `Fact` and in the head of a forward rule | The rule's blank node is a witness, never the `Fact`'s node. |
| In the heads of two forward rules | Two witnesses, one of each rule. |
| In `if` and in a graph goal of `and` of one statement | One variable of the statement. |
| In a graph argument of a call and elsewhere in the statement | The one in the argument is a variable of that goal only. |
| In an outer and an inner graph term of one statement | One blank node, scoped to the outer graph term. |
| Inside a graph term and outside every graph term of one statement | One blank node, with the scope and meaning of the occurrence outside: in a `Fact`, a node of the data. |

**Variables.** An IRI `var:NAME` is a logical variable.

- `NAME` MUST match `[A-Za-z][A-Za-z0-9_]*`, be `_`, or be `_` followed by
  digits.
- `var:_1`, `var:_2`, ... are the variables `_1`, `_2`, ...: scoped to the
  statement, and anonymous to a negation.
- A variable can stand in any position of a triple pattern: as a
  predicate, written as a key such as `"var:p"`; as a class, as
  `"@type": "var:class"`.

**Rules for blank nodes in rules.** A blank node scoped to a statement
MUST NOT appear both in the premises and in the heads; a `var:` variable
carries a value from one to the other. The `then` of a `Query` or
`BackwardRule` MUST NOT contain one.

**Heads.** A head is one conclusion in `then`, of one of three kinds:

- A **triple pattern** writes RDF.
  - In a forward rule, a variable that the premises do not bind is a fresh
    witness, like a blank node, except in the predicate position.
  - In a `Query` or `BackwardRule`, every variable of the triple MUST occur
    in the premises.
  - A triple head MUST NOT contain `var:_`.
  - Every variable of the head must have a value before the head is
    produced, and the triple is produced only when its terms are eligible
    ([Section 18.1](#181-rules-and-queries)), also for a variable
    introduced by a call nested inside a disjunction, a negation or a
    collection.
- A **logical head**, a `call` node, follows
  [Section 8.2](#82-forward-evaluation-and-witnesses). In a forward rule, a
  variable that the premises leave free is a witness
  ([Section 7.2](#72-variables-and-witnesses)). A backward rule, a query or
  a fact can hold variables, and so can its answers.
- An *unquoting head* states the triples of a graph term
  ([Section 17.6](#176-graph-terms)).

A variable in a `Fact` stands for any value
([Section 7.2](#72-variables-and-witnesses)).

### 17.3 Named graphs

A dataset can hold named graphs: separate sets of triples, each under its
own name. In a pattern, a node object with `graph` reads from or writes to
one of them, as SPARQL's `GRAPH` does. Its `@id` names the graph, with an
IRI or a variable, and its `graph` value, under the `@graph` container, is
again a graph pattern. This `if` field matches a triple in any named graph:

```json
{
  "if": {
    "@id": "var:g",
    "graph": { "@id": "var:s", "ex:name": { "@id": "var:n" } }
  }
}
```

- Triples outside a `graph` node belong to the default graph.
- In a premise, a graph variable or blank node takes only the name of a
  named graph.
- An anonymous graph name `var:_` selects one named graph for all the
  triples of that pattern; a separate occurrence can select another.
- In a head, the graph name places the triple in that graph.
- `graph` nodes MUST NOT nest.

### 17.4 Goals

`and` lists further goals, run in the order written after the triples of
`if` have matched. A goal is one of these:

- A graph object, `{"@graph": ...}`, matches its triples at that point.
- A call, `{"call": NAME, "args": [...]}`, calls a predicate, control or
  primitive ([Section 18.2](#182-controls-and-primitives)).
- A `list` term is a conjunction of its items.

A goal that cannot run yet **waits**, and runs as soon as a later goal binds
what it needs ([Section 8.1](#81-goal-search)):

- arithmetic or a comparison with an unbound input;
- `not` of a goal with an unbound variable that is not anonymous;
- `when_ground`, while none of its terms is ground;
- an RDF function ([Section 18.3](#183-rdf-functions)) whose inputs, every
  argument but the result, no goal before it binds.

So `rdf_add` can come before the triple that binds the number it adds. A
triple pattern, a graph goal or another call counts as binding its
variables, and the variables of a `BackwardRule`'s head count as bound by
its caller. When every other goal has run, a `when_ground` goal that still
waits runs, and any other goal that still waits raises its error.

A graph object can also be an argument of a call: a goal that holds when
its pattern matches. Its blank nodes are variables of that goal only
([Section 17.2](#172-variables-and-blank-nodes)); its `var:` variables are
the statement's. So `not` of a graph succeeds when the pattern has no
match:

```json
{ "call": "not", "args": [{ "@graph": { "product": "var:p" } }] }
```

In `findall`, every match of a graph argument counts, including matches
that give the same template through different blank nodes.

A call MUST NOT appear in `if`. In `then`, and in a `Fact`, a node object
with `call` is a logical head, not a triple pattern.

### 17.5 Logical terms

Besides RDF, a program can use the terms of Logic Script: names, numbers,
lists and compound terms such as `pair(1, 2)`.

**`call` nodes.** A node with `call` stands for a call or a compound term,
expressions such as `add` included.

- `call` is one `xsd:string` literal: the name of the predicate or functor,
  any name, even a reserved word of JavaScript.
- The optional `args` is one RDF list of terms, in argument order.
- With no `args`, or an empty list, the node is the atom of that name.

**`list` nodes.** A node with `list` stands for a list. Its value is one
RDF list of items, possibly empty; an optional `tail` gives the tail of a
nonempty list. A node MUST NOT have both `call` and `list`, and MUST NOT
refer to itself through its terms.

**Values in logical terms.** Inside a call or list:

| Written | Means |
| --- | --- |
| an `xsd:string` | an atom |
| an IRI | an RDF IRI term |
| a `var:` IRI | a variable, written `{"@id": "var:x"}` since a plain string is an atom |
| a canonical `xsd:integer` | an exact integer |
| any other RDF literal | that RDF literal, such as a boolean, a language-tagged string or a decimal |
| a value with `@type` `Float` | a float; its decimal or exponent form MUST give a finite value |
| a value with `@type` `String` | an RDF `xsd:string` literal |

`Float` and `String` are markers for logical terms only; patterns use RDF
constants with their real datatypes.

A JSON number is binary64, so parsing may round an integer beyond 2^53.
A program MUST NOT contain a JSON number that is an integer of magnitude
at least 2^53 and below 10^21, and an implementation rejects it otherwise;
it writes such an integer as a value,
`{"@value": "9007199254740993", "@type": "xsd:integer"}`, which keeps every
digit.

**Reserved names.**

- In calls: the name `.`, the relations `result_rdf/4` and `ls_result/1`,
  and names beginning with `ls_`, except the two source relations below
  used as goals.
- In calls, when the program calls an RDF function: names beginning with
  `srl_`.
- In patterns: properties in the `ls:` namespace other than those of
  [Section 16.1](#161-the-context).
- The RDF functions of [Section 18.3](#183-rdf-functions) are provided by
  the compiler. They cannot be heads or table declarations.

**Source relations.** Two read-only goals inspect the RDF datasets of the
supplied Logic Script files. They MUST NOT be defined in heads or table
declarations.

- `ls_statement(Program, Index, Statement, Type)` holds for each entry in
  the file's statements list, with a one-based integer `Index`, the RDF
  nodes `Program` and `Statement` (blank nodes scoped to the file when
  unnamed), and the statement's type IRI.
- `ls_source(Program, S, P, O, G)` holds for each quad in the file's
  JSON-LD dataset, including annotations, list cells and pattern graphs.
  The default graph is the atom `'default_graph'`, and a `var:` IRI in a
  source quad is an IRI value. To inspect a pattern, join the object of
  `ls:if` or `ls:then` to the graph argument of a second call.

Both take documents in input order, and within a document list order and
the canonical quad order of
[Section 19.1](#191-documents-and-their-datasets) respectively. Neither
includes companion RDF data, compiled helper clauses or conclusions, and
source quads assert no triples in the working dataset. A program IRI
identifies a document in this run, with no guarantee of authenticity.

**The quad relation.** Triple patterns compile to calls to `rdf/4`, with
subject, predicate, object and graph. A program can call it directly to
reach quads a JSON-LD graph cannot write, such as a literal with a
variable datatype, or an RDF triple term.

- As a goal, it matches a quad with any terms.
- As a head or fact, it states the quad as written, without the checks of
  a triple pattern. The quad may be generalized RDF, such as one with a
  literal subject: later rules can match it, but an RDF format cannot write
  it. In a program with such a head, every triple-pattern head checks all
  its terms.
- `Tabled` may name `rdf` with arity four, to table the matching of quads.

### 17.6 Graph terms

A graph term is a small graph used as a value. Its statements are quoted,
not asserted, so a program can say something *about* them: that Bob says
someone likes pizza, that a document claims a fact, that a policy permits
an action.

```json
{
  "@id": "ex:bob",
  "ex:says": {
    "quote": { "@id": "_:someone", "ex:likes": { "@id": "ex:pizza" } }
  }
}
```

This states one triple, `ex:bob ex:says T`, where `T` is the graph term
"someone likes pizza". It does not state that anyone likes pizza.

**Writing a graph term.** A node object with a `quote` field is a graph
term.

- `quote` has the `@graph` container, so its value is a JSON-LD graph,
  written like any graph pattern. With an array, the triples of all its
  items together are the graph term's triples.
- A graph term can be the object of a triple; the subject of a triple,
  when its node has other properties besides `quote`; or an argument of a
  logical head or fact ([Section 17.5](#175-logical-terms)). A graph term
  in no such position is an error.
- A node with `quote` MUST NOT also have `call` or `list`.
- A graph term MUST NOT contain `graph`, `call` or `list` nodes. It can
  contain further graph terms, to any depth.

A blank node scoped to a graph term
([Section 17.2](#172-variables-and-blank-nodes)), one of its *own* blank
nodes, is part of that term: "something" within the quoted claim only,
neither a variable of the statement nor a witness, and never a new node in
the data. A `var:` variable inside a graph term is the statement's
variable of that name.

- A `Fact` can state a graph term for every value of its variables.
- In a rule or query head, each variable inside a graph term MUST occur in
  the premises. The head builds the graph term once those variables have
  values without variables in them; its own blank nodes stay scoped to it.

**Matching graph terms.** A graph term in a premise matches a graph term
with the same triples, compared as a whole
([Section 19.2](#192-terms-and-interpretations)): in any order, with its
own blank nodes renamed one to one, and with no more and no fewer triples.
The statement's variables inside the pattern take only closed values,
never a blank node scoped to the matched graph term.

In a premise, a graph term MUST appear in a triple pattern, not as an
argument of a goal. A graph term written with `quote` has the same
identity everywhere: in a join on a variable, when unquoted, and in a
pattern that matches it. A program that builds the underlying `graph/1`
term itself can put it in that same form with `rdf_canonical_graph/2`.

**Unquoting** makes a quoted claim hold. An *unquoting head* is a node
object whose only field is `unquote`, with a graph term, or a `var:`
variable the premises bind to one, as value. The rule states that graph
term's triples in the default graph or, inside a `graph` node, in that
node's graph. This rule makes everything Bob says hold:

```json
{
  "@type": "Rule",
  "if": { "@id": "ex:bob", "ex:says": { "@id": "var:claim" } },
  "then": { "unquote": "var:claim" }
}
```

- Each blank node scoped to the unquoted graph term becomes one blank
  node of the data per graph term, shared by all its triples: "someone
  likes pizza" gives a new someone who likes pizza.
- Graph terms inside the unquoted triples stay graph terms.
- An unquoted triple is stated only when it is eligible
  ([Section 18.1](#181-rules-and-queries)). A value that is not a graph
  term states nothing.
- Only the `then` of a forward rule can unquote.
- An unquoting node MUST have no other field and MUST NOT be the object of
  a triple. Its variable MUST occur in the premises.

A graph term is not a named graph ([Section 17.3](#173-named-graphs)),
which is part of the dataset and whose triples hold. Nor is it an RDF
triple term: it holds a whole graph, its blank nodes can be scoped to it,
and it stands for itself, so two IRIs that name the same thing still make
different graph terms ([Section 19.7](#197-relation-to-other-languages)).
In ordinary `.jsonld` input, a `quote` node is just data: a blank node with
a `ls:quote` triple, not a graph term.

<a id="18-evaluation-of-json-ld-programs"></a>

## 18. Evaluating the loaded program

### 18.1 Rules and queries

**Initial state.** Combine the supplied data with the program’s `Fact`
statements.

**Premise evaluation.** Match the triples of `if` first, then evaluate
the goals of `and` in order. Both stages share the same variable
bindings for a given match.

| Construct | Evaluation |
| --- | --- |
| Forward rule | Add facts in rounds within each stratum ([Section 8.2](#82-forward-evaluation-and-witnesses)). |
| Backward rule | Evaluate the rule when called. |
| Tabled predicate | Answer calls from the tables defined in [Section 8.1](#81-goal-search). |

**Eligible triples.** A triple head produces a triple only when its terms
can form one:

| Position | Eligible terms |
| --- | --- |
| subject | an IRI, a blank node or a graph term |
| predicate | an IRI |
| object | an RDF term or a graph term |
| graph | the default graph, an IRI or a blank node |

A head that is a call to `rdf/4` is not checked
([Section 17.5](#175-logical-terms)). A rule without witnesses considers
each head separately, for each match; a rule with witnesses produces its
heads together, only when all of them are eligible. Derived witnesses can
take part in later matches.

**Queries.** A query runs once the rules its goals need are available, and
returns all its eligible heads for all matches. These are answers only:
rules and other queries see the facts and the rule conclusions, never the
answers of a query.

### 18.2 Controls and primitives

Every control of [Section 4.2](#42-controls) can be written as a `call`
with the term forms of [Section 17.5](#175-logical-terms), and keeps its
meaning. A `list` of goals or a graph object can stand wherever a control
takes a goal.

| Control | What it does |
| --- | --- |
| `or` | Gives the solutions of its first goal, then those of its second. |
| `not` | Succeeds when its goal fails. It waits until the goal is ground, apart from anonymous variables and the blank nodes of a graph argument. |
| `once` | Takes the first answer in search order and stops searching that goal. |
| `call` | Solves its goal, which can be a variable bound to one. |
| `when_ground` | Takes a `list` of terms and a goal, and solves the goal once one of the terms is ground. |
| `findall`, `findall_sorted` | Collect the instances of a template from a goal into a list, keeping repeats. |

In the `then` of a `Fact` or `Rule`, a `call` of `or` with two or more
arguments states alternatives, and `never` with one argument a denial;
`certain` and `open_case` ask about them
([Section 6.5](#65-alternatives-and-cases)).

Primitive calls, such as `is`, `gt`, `identical` and `regex_match`, keep
the argument and binding requirements of [Section 4.3](#43-primitives).

### 18.3 RDF functions

The RDF functions compute with the values of RDF literals, following
SPARQL RL in their operations on RDF terms. Decimal addition, subtraction
and multiplication are exact; division follows the SPARQL arithmetic
rules. An operand can be an RDF term matched by a pattern, or a typed
value written in the argument list.

| Function | Arguments | Result |
| --- | --- | --- |
| `rdf_add`, `rdf_sub`, `rdf_mul`, `rdf_div` | Left, right, result | Numeric value as an RDF term |
| `rdf_equal` | Left, right, truth | Atom `'true'` or `'false'` for comparable RDF values |
| `rdf_order` | Left, right, order | Atom `'<'`, `'='` or `'>'` for ordered RDF values |
| `rdf_count`, `rdf_count_distinct` | List, result | Number of items or of distinct terms |
| `rdf_sum` | List, result | Numeric sum, with integer zero for an empty list |
| `rdf_min`, `rdf_max` | List, result | Least or greatest item in RDF result order, with no answer for an empty list |

The collection goal decides which values count. A collection over a graph
argument whose record is a blank node gives one value per record, so equal
values from different records all count; `rdf_count_distinct` counts
distinct terms.

<a id="19-semantics-of-json-ld-programs"></a>

## 19. Meaning of the loaded program

**Denotation.** A JSON-LD document determines an RDF dataset. That
dataset determines a sequence of statements. Interpret the statements
according to [Section 7](#7-semantics) over a Herbrand base of quads and
logical atoms.

**Operational behavior.** [Section 18](#18-evaluating-the-loaded-program)
defines evaluation. If controls or goals depend on the bindings available
at call time, the [compiled program](#20-loading-logic-script-files)
determines the search and its results.

Graph terms follow the Notation3 semantics of graph terms, as
defined by the Notation3 Semantics of the W3C Notation 3 Community Group
and by Arndt and Champin's "Notation3: Graph Terms for RDF".
[RDF 1.2 Semantics](https://www.w3.org/TR/rdf12-semantics/) ·
[SPARQL 1.2 Query Language](https://www.w3.org/TR/sparql12-query/) ·
[Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics) ·
[Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

### 19.1 Documents and their datasets

The meaning of a Logic Script file depends only on the RDF dataset that
JSON-LD gives it, not on its contexts, prefix names, layout, compact or
expanded form, blank node labels, or the order of keys and of array items
outside a `@list`. Documents with isomorphic datasets describe the same
program. An RDF list keeps the order of statements, goals, arguments and
list items.

**Search order.** A search needs an order, which `once` and `findall`
observe. An implementation uses:

- the quads of a graph in the order of
  [RDFC-1.0 canonical N-Quads](https://www.w3.org/TR/rdf-canon/), with
  SHA-256 and canonical blank node identifiers;
- the graphs a pattern refers to, in the order of the quads that refer to
  them;
- the heads of a statement whose `then` holds only calls, in the code
  point order of their canonical texts
  ([Section 9](#9-document-syntax-and-canonical-text)), since the graphs of
  `then` and their calls have no order of their own;
- the merged quads of the companion data in that same order, before the
  rule files, which compile in input order.

The search order of [Section 8.1](#81-goal-search) then decides what `once`
takes and the order of the items of `findall`.

**Where patterns live.** `if`, `then` and `graph` have the `@graph`
container, and a graph goal is a graph object, so JSON-LD puts their
triples in named graphs whose names are blank nodes, apart from the
default graph. An array value gives one such graph per item; the triples
of all the graphs of one field together form its pattern.

**Abstract syntax.** A program is the sequence of its statements. A
`FactsFrom` statement stands for one `Fact` per term of its document. Any
other statement except `Tabled` is a tuple `⟨kind, P, G, H⟩`:

- `P` is the **premise pattern**: the set of quad patterns of the anonymous
  graphs of `if`, with no order and no repeats. A triple there is in the
  default graph, and a triple of a `graph` node is in the graph that node
  names ([Section 17.3](#173-named-graphs)).
- `G` is the sequence of goals of `and`.
- `H` is the set of heads of `then`: quad patterns and logical heads.

A `Fact` has only `H`, and a `Contradiction` has no `H`. The variables of a
statement are its `var:` variables, and the blank nodes scoped to the
statement or to a graph argument in it
([Section 17.2](#172-variables-and-blank-nodes)). A blank node of `P`, or
of a graph goal, is a variable whose name does not matter; a blank node of
`H` is a witness ([Section 19.4](#194-statements-as-sentences)).

A quad pattern's subject or object can be a **graph term pattern**
`⟨F, E⟩`: `F` is the set of its triples, whose terms can again be graph
term patterns, and `E` is the set of the blank nodes scoped to it. This is
the Notation3 graph `(U, E, F)` with `U` empty, since a `var:` variable in
it is scoped to the statement (Arndt and Champin, Definition 4.4).

### 19.2 Terms and interpretations

**Terms.** The terms of a loaded program are:

- the RDF terms of the inputs and the heads;
- the ground terms of [Section 2](#2-terms) that logical terms build;
- closed graph terms.

Each RDF term has one representation
([Section 20](#20-loading-logic-script-files)), and two RDF terms are the
same term exactly when they are equal as RDF terms. Matching compares
terms, not values, as SPARQL does under simple entailment:
`"01"^^xsd:integer` and `"1"^^xsd:integer` are different terms, and so are
`"1.0"^^xsd:decimal` and `1`; a pattern holding one does not match the
other. The value of a literal matters only to an RDF function
([Section 18.3](#183-rdf-functions)) or a primitive.

**Graph terms.** A closed graph term `⟨F, E⟩` stands for itself, up to
isomorphism. Two closed graph terms `⟨F₁, E₁⟩` and `⟨F₂, E₂⟩` are
**isomorphic** when some one-to-one mapping `M` from `E₁` onto `E₂` turns
`F₁` into `F₂`. `M` applies in the same way to nested graph terms, maps
every other term to itself, and keeps each blank node with its own graph
term: a blank node of an outer term maps to one of the outer term, and one
of an inner term to one of the inner term. Isomorphic graph terms are the
same term; others are different terms, as in Notation3 (Notation3
Semantics, Base Semantics; Arndt and Champin, Definitions 4.11 and 5.1).

Graph terms are **opaque**: what a graph term stands for is fixed by its
triples, not by what the resources in them stand for. Even if the data
says that two IRIs name the same thing, a graph term holding one is not
the graph term holding the other.

**Interpretations.** The **Herbrand base** holds:

- the ground quad atoms `rdf(S, P, O, G)`, where `G` is the atom
  `'default_graph'` or a graph name, and `S` and `O` can be closed graph
  terms;
- the ground logical atoms of the program's predicates.

An **interpretation** is a set of such atoms. A quad atom need not be an
RDF quad: `rdf/4` heads can state generalized RDF
([Section 17.5](#175-logical-terms)). The triples inside a graph term are
not atoms of the base: a quad holding a graph term asserts that quad,
never the triples it quotes.

**Input data.** An input dataset is read as the set of its quad atoms.

- A blank node of the data is scoped to its input document
  ([Section 17.2](#172-variables-and-blank-nodes)). Blank nodes of two
  documents are never the same node, even under the same label: the inputs
  are merged, not unioned, as RDF Semantics merges graphs.
- A blank node of the data is a constant of the reasoning: it matches only
  itself, and a variable can bind to it, as in the Skolemized reading of
  RDF Semantics.
- A named graph is a separate set of quads that patterns reach by its
  name: no quad of one graph follows from those of another, and the
  default graph is not their union.

### 19.3 Solutions

This definition concerns ground solutions. Operational search can also
return unbound variables and distinguish derivations that yield the
same bindings.

A **substitution** maps variables to ground terms. A substitution `σ` is
a **solution** of a premise pattern `P` in an interpretation `I` if all
of the following conditions hold.

1. For each quad pattern `t` in `P`, `σ(t)` belongs to `I`.
2. Each variable or blank node in graph position denotes a named graph.
   The value `'default_graph'` is excluded.
3. Each graph term pattern `⟨F, E⟩` in `t` denotes a closed graph term
   isomorphic to `⟨σ(F), E⟩`.

Since `P` is a set, its solutions do not depend on the order of its
patterns. A substitution gives a statement's variables closed values only,
so inside a graph term pattern a `var:` variable never takes a blank node
scoped to the matched graph term, nor a term holding such a blank node
outside a graph term of its own (Arndt and Champin, Definition 5.3). The
pattern's own blank nodes match the matched term's own blank nodes one to
one, as the isomorphism of
[Section 19.2](#192-terms-and-interpretations) requires.

The goals of `G` then extend each solution, in their order:

- a graph goal extends `σ` to the solutions of its pattern in `I`;
- a call extends `σ` as [Section 7](#7-semantics) gives the meaning of that
  goal;
- `not` of a goal keeps `σ` when no extension of `σ` solves the goal in `I`,
  and fails otherwise;
- `findall` and `findall_sorted` bind their result to the list of the
  template's instances under the solutions of their goal, and the RDF
  functions bind their result to a value computed from their arguments.

`sol(P, G, I)` is the set of resulting substitutions, restricted to the
statement's variables. When a program runs, the order of `G` can affect the
answers: a primitive may need an earlier goal to supply its inputs, and
`once` can pick an answer before a later goal rejects it
([Section 7.5](#75-sets-and-operational-behavior)).

Negation is **negation as failure**, relative to the program: `not` of a
pattern holds when the model contains no match, not when the world is
known to lack one. It applies to the pattern it names only, as SPARQL's
`NOT EXISTS` does, and as Notation3's `log:notIncludes` does to a formula.

### 19.4 Statements as sentences

A program without operational controls reads as first-order sentences with
Skolem functions. In each sentence:

- `x̄` are the variables that `P` and `G` bind;
- `B(x̄)` holds when the restriction of a substitution to `x̄` is in
  `sol(P, G, I)`;
- `ȳ` are the variables of a logical head that the premises leave free,
  read universally in facts and backward rules
  ([Section 7.2](#72-variables-and-witnesses)).

| Statement | Sentence |
| --- | --- |
| `Fact` with heads `H` | `∀ȳ H(ȳ)`, where `ȳ` are its variables |
| `Rule` | `∀x̄ (B(x̄) ∧ ok(H, x̄) → ∃w̄ H(x̄, w̄))` |
| `RestrictedRule` | the sentence of a `Rule`, with lean witnesses ([Section 19.5](#195-models)) |
| `BackwardRule` | `∀x̄ ∀ȳ (B(x̄) ∧ ok(H, x̄) → H(x̄, ȳ))` |
| `Query` | no sentence; it defines answers ([Section 19.6](#196-answers-and-conclusions)) |
| `Contradiction` | `∀x̄ ¬B(x̄)` |
| `FactsFrom` | the sentence of a `Fact` for each term it reads |
| `Tabled` | no sentence; it only affects termination ([Section 7.6](#76-termination-and-proof-claims)) |

The blank nodes of a `Fact` are constants, so a fact states ground quads;
the same label in two `Fact` statements of one document is the same
constant ([Section 17.2](#172-variables-and-blank-nodes)). The blank nodes
scoped to a graph term are not quantified: they are part of the term, a
closed value.

**Witnesses.** `w̄` are a forward rule's **witnesses**: the blank nodes of
its heads, and the head variables that `P` and `G` leave unbound. Each
witness `w` is the Skolem term `f_w(ā)`, where `f_w` is a function of the
rule and the witness, and `ā` are the values the solution gives the heads'
other variables, the **frontier**. So two solutions with the same
frontier, and all heads of one firing, share their witnesses: a rule makes
one witness per frontier, however many solutions reach it, unlike a blank
node of a SPARQL `CONSTRUCT` template, which makes one per solution. A
witness is an ordinary term in later matches, and is written as a blank
node ([Section 22](#22-json-ld-conclusions)).

**Eligibility.** `ok(H, x̄)` holds when every triple-pattern head of `H` is
eligible under `x̄` ([Section 18.1](#181-rules-and-queries)); for heads
that are calls to `rdf/4`, and for logical heads, it is true. A rule
without witnesses states one sentence per head, each with the `ok` of its
own head; a rule with witnesses states one sentence for all its heads. An
ineligible instance is left out, as SPARQL leaves an ill-formed triple out
of a `CONSTRUCT` result.

**Unquoting.** An unquoting head `{"unquote": g}` states the sentence
`∀x̄ (B(x̄) → F′)`, where `σ(g)` is the graph term `⟨F, E⟩` and `F′` is `F`
with each blank node `e` of `E` replaced by the Skolem term
`f_e(⟨F, E⟩)`. It depends on the graph term, not on a rule's frontier, so
unquoting the same graph term twice makes the same nodes, as in
Notation3's `{ :simon :says ?x } => ?x`.

Without negation and other controls, a `BackwardRule` and the same rule
written as a single-head `Rule` without witnesses state the same
implication; the direction only decides how search uses it. A rule means
what Notation3's `log:implies` means between graph terms (Arndt and
Champin, Definition 5.29), but its premises and conclusions are patterns,
not graph terms the data could mention.

### 19.5 Models

A program's *model* is the set of everything that holds in the world its
facts and rules describe. Let the **base program** be the input quads, the
`Fact` statements and the rules. The model `M` is a set of atoms:

- **Without negation**, in the positive fragment of
  [Section 7.3](#73-positive-least-model), `M` is the **least Herbrand
  model**: the smallest interpretation that contains the input quads and
  the facts and satisfies every rule sentence, reached by adding each
  eligible head of each rule whose premises hold until nothing changes.
  More input quads never remove a conclusion.
- **With negation**, the rules are ranked by their dependencies, which
  compare the compiled goals with the compiled heads
  ([Section 6.1](#61-dependencies-and-stratification)). A triple pattern
  depends only on heads it can match, so patterns with different constant
  properties or classes are different relations. `M` is built rank by
  rank: each rank's least model over the model of the ranks below, with
  every negation decided by those lower ranks. When the negations lie on a
  dependency cycle, `M` is the one stable model of
  [Section 7.4](#74-negation-and-collection) if the program is
  chain-stratified; otherwise the program is an error.
- **With a `RestrictedRule`**, a witness is made only when no known values
  satisfy the rule's heads, as in the restricted chase. `M` is then the
  lean result of [Section 7.4](#74-negation-and-collection), which the
  order of rule applications can decide.

Collections wait for what they depend on, and collect search solutions,
repeated derivations included. They, `once`, rule inspection and tests of
current bindings depend on goal search; their results follow
Sections [7.4](#74-negation-and-collection)–[8](#8-evaluation-and-conclusions):
a new candidate can change the answer `once` picks. Negation makes a
program nonmonotonic: an added input quad can remove a conclusion that
relied on its absence. Unlike monotonic, open-world RDF, Logic Script
reasons about the quads its model holds, as SPARQL queries its dataset.

`M` can be infinite, for example when witnesses or arithmetic keep making
new terms; evaluation then does not end within its bounds
([Section 8.3](#83-resource-bounds)). When a `Contradiction`'s premises
succeed, the run halts with the conclusion `'false'`
([Section 8.5](#85-contradictions)).

**Example.** Given `ex:alice ex:parent ex:bob` and
`ex:bob ex:parent ex:carol`, and the rules `parent(x, y) → ancestor(x, y)`
and `ancestor(x, y) ∧ parent(y, z) → ancestor(x, z)`, the model holds the
two input quads and three `ancestor` quads, whatever the order of the
rules, of the patterns within `if`, or of the input triples.

**Example with a graph term.** Given
`ex:bob ex:says ⟨{_:s ex:likes ex:pizza}⟩`, the model holds that one quad,
and no quad says that anyone likes pizza: graph terms add values, never
triples. A rule that unquotes the claim
([Section 17.6](#176-graph-terms)) adds a quad saying that some new node
likes pizza.

### 19.6 Answers and conclusions

**Answers.** A `Query` with premises `P`, goals `G` and heads `H` has the
answers `{ σ(h) | σ ∈ sol(P, G, M), h ∈ H, σ(h) eligible }`.

- Its triple heads make no witnesses, so a triple answer has no variables.
- A logical answer can hold variables, when the search returns a solution
  with variables in it.
- Answers are not in `M`: rules and other queries never see them.
- The answers of all queries together form one set.

**Conclusions.** The conclusions of a program
([Section 22](#22-json-ld-conclusions)) are:

- when it halted, the atoms that forward rules added until then, and
  `'false'`;
- otherwise, the answers of its queries, when it has a query;
- otherwise, the atoms that forward rules add to `M`, excluding the input
  quads and facts, and what only backward rules reach.

Each is a set. Written as RDF, the witnesses become blank nodes, and two
results are the same when their datasets are isomorphic: blank node labels
and quad order carry no meaning. Isomorphic graph terms written with
`quote` have one canonical form and count as one value.

### 19.7 Relation to other languages

This section is informative.

| Notion | JSON-LD notation | JavaScript notation | Notation3 | SPARQL and SPARQL RL |
| --- | --- | --- | --- | --- |
| Universal variable | `var:x` | `X` | `?x` | `?x` |
| Variable of a premise only | blank node | a body-only variable | blank node | blank node of a pattern |
| Existential conclusion | blank node, or unbound variable, of a head | witness `skolem/3` | blank node of a consequent | blank node of a template |
| Named graph | `graph` node | fourth argument of `rdf/4` | no counterpart | `GRAPH` |
| Graph term | `quote` node | `graph([rdf(S, P, O), ...])` | formula `{ ... }` | no counterpart |
| Unquoting | `unquote` head | a rule over the triples of `graph(Ts)` | `{ ... } => ?x` | no counterpart |
| Negation | `not` of a pattern | `not` | `log:notIncludes` | `NOT EXISTS` |
| Constraint | `Contradiction` | `contradiction` | rule with conclusion `false` | |
| Alternatives and denials | `or`, `never` | `or`, `never` | eyemind's `log:or`, `log:never` | no counterpart |
| Questions about cases | `certain`, `open_case` | `certain`, `open_case` | eyemind's `log:certain`, `log:openCase` | no counterpart |

Logical English states alternatives with `or`, and has `it is never the case that`,
`it is certain that` and `it is open whether`
([Logical English specification](https://eyereasoner.github.io/eyemind/LE-SPEC#71-reasoning-by-cases-extension)).

**Notation3.** A graph term is a Notation3 formula written in JSON-LD:
closed, opaque, and compared up to isomorphism. It differs in three ways:

- It has no universal variables of its own.
- Matching compares graph terms as wholes, while Notation3's
  `log:includes` asks whether one formula includes another.
- In Notation3 text a blank node label is scoped to the innermost formula
  it is written in, so `_:x :knows :p . :p :says { _:x a :Genius }` has two
  blank nodes. Here it is scoped to the innermost graph term that holds
  *all* its occurrences ([Section 17.2](#172-variables-and-blank-nodes)),
  so that label is one blank node; the inner one needs a label of its own.

**Named graphs and triple terms.** A named graph is a graph of the
dataset, queried by name as in SPARQL, while graph terms are values; Arndt
and Champin note that "for named graphs, there is so far no agreement
about their semantics". An RDF triple term differs again:

| | RDF triple term | Graph term |
| --- | --- | --- |
| Holds | a single triple | a whole graph |
| Position | object only | any |
| Blank nodes | shared with the rest of the graph | its own |
| Meaning | transparent | opaque |

As Arndt and Champin put it, "A singleton N3 graph term is not the same as
a triple term in RDF 1.2".

**SPARQL RL.** A witness depends on the rule's frontier, so a closure is
the same set however often a rule matched. SPARQL RL states rules as a
template over a `WHERE` pattern, as a `Rule` does over `if` and `and`,
and both rank negation after what it depends on.

<a id="20-compilation-of-json-ld-programs"></a>

## 20. Loading Logic Script files

The processor constructs one program for both evaluation and proof
checking. Proofs identify its clauses by number and refer to their
variables by name.

**Data mapping.** Translate each input quad to a fact `rdf(S, P, O, G)`.

| RDF component | LS representation |
| --- | --- |
| IRI | `iri(Iri)` |
| Input blank node | `bnode(Scope, Label)` |
| Default graph | `'default_graph'` |
| Canonical `xsd:integer` value | Integer |
| Other typed or language-tagged literal | `literal/2` |

**Compilation order.**

1. Place companion facts before clauses from rule files.
2. Compile rule files in input order.
3. Within a file, emit clauses in statement-list order.
4. Preserve goal order in each `and` list. For unordered graph fields,
   use the order defined in [Section 19.1](#191-documents-and-their-datasets).

**Statements.**

- A triple pattern compiles to an `rdf/4` goal or head.
- `var:NAME` becomes the variable `NAME` when `NAME` begins with an uppercase
  letter or `_` but not with `V_`, and the variable `V_NAME` otherwise:
  `var:X` is `X`, `var:_1` is `_1`, `var:x` is `V_x` and `var:V_x` is
  `V_V_x`. Each occurrence of `var:_` is an anonymous variable, named as
  [Section 3.3](#33-term-construction) names the occurrences of `_`.
- A blank node becomes a variable numbered within its statement, by kind:
  `B_1`, `B_2`, ... in a premise, and `W_1`, `W_2`, ... as a witness.
- For each source relation the program calls, the compiler adds its ground
  facts from all Logic Script files after their clauses, in document order,
  statements before source quads within each document.
- A `Fact` gives a `fact` clause per head.
- A `Rule` gives one `implies` clause with all its heads, in the order of
  [Section 19.1](#191-documents-and-their-datasets). When a head is a triple
  pattern and no head has a witness, it gives a clause per head instead, so
  that an ineligible head keeps no other from being derived. A
  `RestrictedRule` gives `restricted` likewise.
- A `BackwardRule` gives `implied_by`, a `Contradiction` gives
  `contradiction`, and a `Tabled` declaration gives `tabled`, which is no
  clause.
- A `FactsFrom` gives one fact per term of its document.
- A `Query` gives an `implied_by` clause per head, for `result_rdf/4` or
  `ls_result/1`, whose answers final `query` statements report. A `Query`
  without `if` whose head is the conjunction of its own goals (`G`,
  `and(G1, G2)`, ...) gives `query(G1, ..., Gn)` instead, which reports the
  instances of its goals.
- A graph argument of a call compiles to a backward predicate `ls_patternN`
  over its variables, so a collection rests on that call's table.
- Generated clauses check groundness, and the RDF position of a head
  variable that no premise triple binds in a position of the same kind.
- The compiler adds supporting clauses for the RDF functions the program
  uses.

**Graph terms.** A graph value compiles to the term
`graph([rdf(S, P, O), ...])`, in the canonical form of
`rdf_canonical_graph/2` ([Section 4.3](#43-primitives)).

- Graph terms without variables are made canonical at compilation. A head
  with variables makes its graph term canonical with their values before
  producing it.
- A fact with variables that builds a graph term is a backward clause, to
  apply the caller's bindings.
- In a premise, the graph term in a triple pattern becomes a variable
  `G_1`, `G_2`, ..., followed by the goal `ls_quoted(G, Pattern, Locals)`.
  `Pattern` holds the pattern's own blank nodes as the variables `Q_1`,
  `Q_2`, ... listed in `Locals`, and wraps the statement's variables as
  captures. The goal holds when `G` and `Pattern` have the same triples as
  sets at every level of nesting, with distinct `qbnode` constants for the
  variables of `Locals` and closed values for the captures. A captured
  nested graph takes its standalone canonical form. The compiler adds the
  clauses of `ls_quoted` when the program uses it.
- An unquoting head compiles to a clause of its own,
  `implies([Premises, ls_unquoted(G, U_s, U_p, U_o)], [rdf(U_s, U_p, U_o, Graph)])`.
  `ls_unquoted` gives each eligible triple of the graph term `G`, with each
  of its own blank nodes `qbnode(L)` as `bnode('<Logic Script unquoted>', D)`,
  where `D` is the lowercase hexadecimal SHA-256 digest of the canonical
  text of `f(G, L)`.

The [Logic Script conformance suite](https://eyereasoner.github.io/eyemind/ls-conformance/)
tests these rules as black-box cases.

**Proofs.** Proofs cite clauses of the compiled program, and the checker
verifies them against it, including the queries and the rule firings the
claims need. The limits of
[Section 11.1](#111-what-a-checked-proof-establishes) apply: a run can
derive a witness with a guarded `RestrictedRule`, but a proof request that
needs to certify that firing fails.
[Section 23](#23-json-ld-proofs-and-check-reports) writes proofs and check
reports in JSON-LD.

## 21. Export to JSON-LD

The exporter takes compiled clauses as input. The source language does
not affect the mapping. Each statement has a representation in both
notations.

| JavaScript notation | JSON-LD notation |
| --- | --- |
| `fact(T)` | `Fact` with `then` `T` |
| `facts_from(...)` | a `Fact` for each fact it states |
| `implies(Body, Heads)` | `Rule` with `and` `Body` and `then` `Heads` |
| `restricted(Body, Heads)` | `RestrictedRule` |
| `implied_by(Head, Body)` | `BackwardRule` |
| `query(G1, ..., Gn)` | `Query` with `and` the goals and `then` the reported term: `G1`, or the conjunction `and(and(G1, G2), ...)` |
| `contradiction(Goals)` | `Contradiction` |
| `tabled(Name, Arity)` | `Tabled` |

A term becomes the term form of [Section 17.5](#175-logical-terms):

| Term | JSON-LD form |
| --- | --- |
| a variable | a `var:` IRI |
| an atom | a string |
| an integer | a number or an `xsd:integer` value |
| a float | a `Float` value |
| a list | a `list` node |
| an IRI term `iri(I)` | an `@id` |
| any other compound | a `call` node |

A compiler's own relations, such as `result_rdf/4`, are renamed, and a
compiled query of `result_rdf/4` becomes a `Query` with an `rdf/4` head.
Each fact has its own statement, in source order:

- ground facts that a JSON-LD graph can write exactly become graph
  patterns;
- other quads, and rule heads that are quads, become calls to `rdf/4`;
- graph terms are written as `call` nodes of their terms.

The output stands for the compiled clauses, so its result format and proof
clause numbers can differ from the source input's.

An exporter MUST report an error for a clause it cannot express, such as a
user-defined relation named like an RDF function
([Section 18.3](#183-rdf-functions)), say `rdf_add/3`, or a compiled query
of logical results, `ls_result/1`.

## 22. JSON-LD conclusions

[Section 8.6](#86-reported-conclusions) defines the ordered term
document. A Logic Script file can also produce JSON-LD or another RDF
serialization. In that representation the conclusions form a set.
Serialization order has no semantic significance.

Use the first applicable row to determine the set.

| Condition | Members |
| --- | --- |
| The run halted | Facts added by rules up to the halt, plus the logical conclusion `'false'` |
| The program contains a query | Exactly the query answers, including triples and logical answers |
| Otherwise | Facts added by rules |

In an RDF format, a logical answer or conclusion, `'false'` included, is a
blank node of type `ls:Answer` whose one `ls:term` value is its canonical
text ([Section 9](#9-document-syntax-and-canonical-text)) as a string. A
graph term is written as a Logic Script file writes it: a blank node whose
`ls:quote` is a named graph holding its triples, with its own blank nodes
as blank nodes of that graph. The RDF format's own limits still apply, for
example to triple terms in JSON-LD. The
[command-line reference](https://eyereasoner.github.io/eyemind/BOOK#15-command-line)
describes output selection and how to include the input facts.

## 23. JSON-LD proofs and check reports

The JSON-LD representation preserves every statement of a
[proof document](#10-proof-documents) in its original order.
[Verification](#11-proof-checking) therefore establishes the same
claims in either representation. The term *text document* denotes
the canonical text representation. Check reports also have a JSON-LD
representation.

### 23.1 Proof documents

A proof is a JSON object with these fields, of which only `prefixes` is optional.

| Field | Required value |
| --- | --- |
| `@context` | The URL of the published context |
| `@type` | The string `Proof` |
| `prefixes` | An object from prefix names to IRIs, for the prefixed names of its terms |
| `statements` | An array of statement objects in text-document order |

Each statement object contains `@type` and exactly the additional fields
specified for that type.

| `@type` | Statement | Fields |
| --- | --- | --- |
| `Claim` | a claim `T` | `term`: `T` |
| `Step` | `step(Goal, By, Bindings, Uses)` | `fact`: `Goal`; `by`: `By`; `bindings`: an array with an object `{"variable": N, "value": V}` for each pair `N: V` of `Bindings`, in order; `uses`: an array of the goals of `Uses` |
| `Listing` | `derived(Pattern, Facts)` | `pattern`: `Pattern`; `facts`: an array of the facts of `Facts` |
| `CallTable` | `called(Goal, Answers)` | `goal`: `Goal`; `answers`: an array of the answers of `Answers` |
| `Statement` | any other `step/4`, `derived/2` or `called/2` statement, such as a step whose bindings are no object | `term`: the whole statement |

Variable names and terms are JSON strings; a term holds its canonical text
([Section 9](#9-document-syntax-and-canonical-text)), with the variable
names of the text document. A variable name is local to its statement, so
one name in two fields of a statement is one variable.

**Prefixed names.** In a document with `prefixes`, a term string writes
`iri('NL')` as `P:L`, and `datatype('NL')` as `datatype(P:L)`, when
`prefixes` gives `P` the IRI `N`. The prefix `P` is empty or a letter
followed by letters, digits, `_` and `-`; `L` is a letter, digit or `_`
followed by letters, digits, `_` and `-`. The argument of `datatype(iri('NL'))`
is written in full. So with `"prefixes": {"": "https://example.org/"}`,
`rdf(:ann, :knows, :bob)` stands for
`rdf(iri('https://example.org/ann'), iri('https://example.org/knows'), iri('https://example.org/bob'))`.
Text in quotes holds no prefixed name, and outside quotes canonical text has a
colon only before a space, so the notation is unambiguous. A processor may
choose the prefixes, such as those of the program's input; a term reads the same
with other prefixes or none.

The proof of the Socrates program of [Appendix B](#appendix-b-example) is:

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Proof",
  "statements": [
    { "@type": "Claim", "term": "type('socrates', 'mortal')" },
    { "@type": "Claim", "term": "type('socrates', 'human')" },
    { "@type": "Step", "fact": "type('socrates', 'mortal')", "by": "clause(3)",
      "bindings": [{ "variable": "S", "value": "'socrates'" }, { "variable": "A", "value": "'human'" },
                   { "variable": "B", "value": "'mortal'" }],
      "uses": ["type('socrates', 'human')", "subclass_of('human', 'mortal')"] },
    { "@type": "Step", "fact": "type('socrates', 'human')", "by": "clause(1)", "bindings": [], "uses": [] },
    { "@type": "Listing", "pattern": "type(A, B)", "facts": ["type('socrates', 'mortal')"] },
    { "@type": "CallTable", "goal": "type(A, B)", "answers": ["type('socrates', 'mortal')", "type('socrates', 'human')"] }
  ]
}
```

The published context gives the names of this section only within a node
of type `Proof` or `CheckReport`, in type-scoped contexts that propagate to
the nodes inside it, so they never constrain a program's own context. As
RDF, a proof is a `ls:Proof` node whose `ls:statements` list holds typed
nodes, and every term is a string literal.

A processor writes the JSON-LD proof of a text document by this table, so
that reading it back ([Section 23.2](#232-reading-a-proof)) gives the same
statements; comments are not kept.

### 23.2 Reading a proof

**Decoding.** Process the `statements` array in order. For each
statement, the processor MUST replace the prefixed names of every term string by
the terms they stand for, where a prefix that `prefixes` does not declare is an
error, parse the string independently
as exactly one term under [Section 9.1](#91-accepted-document-syntax)
and serialize it in canonical text before constructing the statement.
A string containing anything other than one term is an error.
This prevents a string from changing the structure of its enclosing
statement.

| Statement type | Text representation |
| --- | --- |
| `Claim` or `Statement` | The term itself |
| `Step` | `step(F, B, {N1: V1, ...}, [U1, ...])`. Quote names that are not plain names. |
| `Listing` | `derived(P, [F1, ...])` |
| `CallTable` | `called(G, [A1, ...])` |

**Failure.** If the input is invalid JSON, a field, type or context
violates [Section 23.1](#231-proof-documents), or any term cannot be
read, the check fails. Report the reason and certify no claim.

**Verification.** Check the reconstructed text document against the
program as specified in [Section 11](#11-proof-checking).

### 23.3 Check reports

A JSON-LD check report is a JSON object. The following fields encode
the result defined in [Section 12](#12-check-reports).

| Field | Value |
| --- | --- |
| `@context` | The URL of the published context |
| `@type` | The string `CheckReport` |
| `prefixes` | Only when an answer has a prefixed name: as in [Section 23.1](#231-proof-documents) |
| `outcome` | `earl:passed` on success and `earl:failed` on failure |
| `valid` | Whether the proof checks, a boolean |
| `claims`, `steps` | How many claims and steps the proof has |
| `answers` | An array of the canonical texts of the claims, in proof order |
| `halted` | Whether the claims contain `'false'`, a boolean |
| `note` | Only when the check succeeds for a non-halted proof of a program with a clause that concludes `'false'`: the string `This check does not show whether the program derives a contradiction.` |
| `failures` | An array of objects, each with a `detail` string and, when a term is concerned, its canonical text as `subject` |

The outcome is a term of the W3C Evaluation and Report Language, as in
other test reports.

## 24. Selective disclosure

The OPTIONAL `GenerateKey`, `Issue`, `Present`, `Verify` and `Revoke` statements let a user prove a ground query
from public rules and signed claims. A claim is an LS fact about one
subject. A credential contains claims and their private openings. A
presentation supplies evidence for the selected derivation. It makes
no claim about the full set of possible answers.

The issuer, holder and verifier use the same LS terms, facts, backward
rules, queries and unification as ordinary programs. This section
defines how a holder can omit private premises from the evidence that
a verifier checks. A presentation has its own verification procedure.
It MUST NOT be accepted as an ordinary [LS proof](#10-proof-documents).

**Status.** The cryptography is unaudited and uses variable-time
arithmetic. Use demonstration data only. [Section 24.10](#2410-threat-model)
states what the protocol protects and what it does not. The
[eligibility example](https://eyereasoner.github.io/eyemind/examples/deck/private-eligibility)
and the [tenancy example](https://eyereasoner.github.io/eyemind/examples/deck/private-rent)
give complete programs for all roles.

### 24.1 Programs and roles

Use one compact LS `Program` with the published context. Include one
of the following statements alongside the facts and rules. Some take JSON
documents as additional inputs, identified by their `@type`.

| Statement | Required fields | Optional fields | Other statements | JSON inputs | Result |
| --- | --- | --- | --- | --- | --- |
| `GenerateKey` | None | `seed`, `count` | None | None | `KeyPair`, or with `count` a `KeyBatch` |
| `Issue` | `issuer`, `holderKey` or `holderKeys`, `validFrom`, `validUntil` | `seed` | Ground facts about one subject | `KeyPair` | `Credential`, or with `holderKeys` a `CredentialBatch` |
| `Present` | `and`, `audience`, `nonce` | `seed`, `at`, `neverUse`, `neverReveal` | Public facts and backward rules | `KeyPair` or `KeyBatch`, any number of `Credential`, `CredentialBatch` and earlier `Presentation` | `Presentation` |
| `Verify` | `and`, `audience`, `nonce`, `trust` | `at` | Public facts and backward rules | Any number of `RevocationList` | Report on a `Presentation` |
| `Revoke` | `issuer`, `validFrom`, `validUntil`, `credentials` | `seed` | None | `KeyPair` | `RevocationList` |

The context scopes the fields to their statement type. The two policy
lists and `holderKeys` use JSON-LD lists. The trust list is a
[JSON-LD 1.1 JSON literal](https://www.w3.org/TR/json-ld11/#json-literals).
A statement may also have a `comment`.

Unknown request fields are errors, and so are inputs of another type. An
issuer name matches `[a-z][a-z0-9_-]*`. The audience names the verifier and
the nonce is the verifier's challenge. Both are nonempty strings that the
holder and the verifier agree on. A verifier SHOULD draw a fresh, unpredictable
nonce of at least 128 bits for each request, and MUST accept each nonce once.

An instant is a UTC date and time of the form `YYYY-MM-DDThh:mm:ssZ` that
exists in the calendar, so instants compare as text. A period runs from
`validFrom` up to and including `validUntil`, which MUST NOT be earlier.
The optional `at` replaces the current time, to reproduce a presentation or
to examine a kept one again. A verifier that decides now omits it.

`Issue`, `Revoke` and a `Present` with credentials sign with one secret key.
It comes from exactly one source, a `KeyPair` input or a `seed`, or for
`Present` a [`KeyBatch`](#2411-single-use-credentials) input. A seed is a
nonempty string in the program, from which every key, salt and blinding
follows. It makes a demonstration reproducible and MUST NOT protect real data.

Each issuer fact MUST be a compound whose first argument is the same
subject atom throughout the program. Public facts MUST be ground.
A `BackwardRule` uses logical calls and the integer comparisons `lt`,
`le`, `gt` and `ge` in its body. An operand of a comparison is an integer, a
variable, or a term `add(X, Y)`, `sub(X, Y)`, `mul(X, Y)` or `neg(X)` of
operands. `Present` and `Verify` MUST each have one ground
logical call as the sole item in `and`. It compiles to an LS query. Other primitives,
controls, projections, graph patterns, forward rules and tabling are
outside these statements. The unary functor `ls:commitment` is reserved for
evidence.

The following holder asks for evidence of eligibility. It takes its
key pair and signed credentials separately.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "statements": [
    {
      "@type": "BackwardRule",
      "and": [
        { "call": "income", "args": [{ "@id": "var:P" }, { "@id": "var:I" }] },
        { "call": "lt", "args": [{ "@id": "var:I" }, 35000] }
      ],
      "then": { "call": "eligible", "args": [{ "@id": "var:P" }] }
    },
    {
      "@type": "Present",
      "and": [{ "call": "eligible", "args": ["ana"] }],
      "audience": "city-hall",
      "nonce": "0b1f6c1ad8e94f27",
      "neverReveal": ["income"]
    }
  ]
}
```

All indexes in the evidence start at zero. Let `T` be the
[canonical LS writer](#9-document-syntax-and-canonical-text). For each
public clause in order, construct `clause(Head, Goal1, ..., GoalN)`.
A fact has only the head argument. Write each term separately, naming
variables in first-occurrence order starting at `A`. Join the strings
with LF and no final LF. Omit the query. The rules identifier is
`D("ls/credential/rules", joined)`. The verifier checks the query separately.

### 24.2 Common encodings

For every hash input, including the domain label, convert the part to
text. Integers and indexes use decimal. Prefix the text with its UTF-8
byte count in decimal and a colon. Concatenate the framed parts in order
and encode as UTF-8. Thus the parts `a` and `é` give `1:a2:é`.

| Notation | Definition |
| --- | --- |
| `D(domain, ...parts)` | SHA-256 of the framed input, as lowercase hex |
| `S(domain, ...parts)` | SHA-512 of the framed input, interpreted as an unsigned big-endian integer modulo `q` |
| `p` | `2^255 - 19` |
| `q` | `2^252 + 27742317777372353535851937790883648493` |
| `s(x)` | Scalar reduced modulo `q`, padded to 64 lowercase hexadecimal digits, most significant digit first |
| `E(P)` | Compressed point encoding below, as 64 lowercase hexadecimal digits in byte order |

Use the order-`q` subgroup of edwards25519. The curve over the field modulo
`p` is `-x² + y² = 1 + d x² y²`, with `d = -121665/121666`. Encode `y` in
32 little-endian bytes with the parity of `x` in the top bit. Decoders MUST
require canonical coordinates, a valid sign bit and curve membership, and
check that multiplying the point by `q` gives the identity. Scalar decoders
MUST require the exact hex format and a value below `q`.

The base point `G` has even `x` and `y = 4/5`. For `H`, start a counter at
zero. Interpret `D("ls/credential/generator/H", counter)` as a big-endian integer
modulo `p` for `y`. Recover the even `x` if possible and multiply the point
by eight. Take the first nonidentity result, incrementing the counter
after each unsuccessful attempt.

```text
E(G) = 5866666666666666666666666666666666666666666666666666666666666666
E(H) = 273657d4be7fcc686e2e699af34eb50e92fb63fb69c5c637f2e1e69984da5188
```

Write `C(v,r) = vG + rH` for a Pedersen commitment. Arithmetic on
scalars is modulo `q`. When a hash takes a point, supply its encoded text.

`J(object)` is the [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785)
canonical JSON serialization of an object. Signatures are Ed25519, as
[RFC 8032](https://www.rfc-editor.org/rfc/rfc8032#section-5.1) defines it, over
the UTF-8 bytes of such a serialization. The signed object includes its
`@type`, so a signature on one kind of document never serves as one on another.
Secret keys (32 bytes) and public keys are 64 lowercase hexadecimal digits,
signatures 128, all in the byte order of RFC 8032. A verifier MUST also apply
the decoding rules above to the public key and to the point of the signature,
reject the identity as a public key, and require a response scalar below `q`.

A `KeyPair` document has the members `@type`, `public` and `secret`.
`GenerateKey` draws the secret key from a cryptographic random generator.
With a seed, the secret key is `D("ls/credential/key", seed)`. A reader MUST
check that the public key belongs to the secret key. With `count`, the result
is a [`KeyBatch`](#2411-single-use-credentials).

### 24.3 Issuing credentials

Let `X` be the issuer's public key. Require the `holderKey` to be a public key.
The issuer SHOULD first have the holder prove possession of its secret key, for
example by a signature on a challenge. Draw a random `id` of 16 bytes, written
as 32 lowercase hexadecimal digits. Process claims in document order. For claim
index `i`, let `claim = T(term)`. For each **direct integer argument** at
position `j`, in order, perform the following steps. An issuer MUST refuse an
integer below `-(2^53 - 1)` or above `2^53 - 1`. Verifiers rely on this range
([Section 24.6](#246-integer-comparisons)), which holds the integers that JSON
carries exactly.

1. Draw a uniformly random scalar `r`.
2. Replace the integer `v` in the committed form with the unary term
   `struct('ls:commitment', Point)`, where `Point` is the atom `E(C(v,r))`.
3. Record an opening with numeric `position` equal to `j`, decimal string
   `value` equal to `v` and `blinding` equal to `s(r)`.

Preserve every other argument, including nested integers. Let `form` be
the resulting term text. The salt is 16 random bytes as 32 lowercase
hexadecimal digits. Append `D("ls/credential/claim/int54", salt, form)`
to the ordered digest array. The label states the range: every committed
integer of the claim is a signed integer of 54 bits.

With a seed, let `k` be the secret key and derive these values as follows,
keeping the first 32 digits of each `D`.

```text
id   = D("ls/credential/id", k, issuer, holderKey, validFrom, validUntil, claim0, claim1, ...)
r    = S("ls/credential/blinding", k, id, i, j)
salt = D("ls/credential/salt", k, id, i)
```

| Credential member | Content |
| --- | --- |
| `@type` | `Credential` |
| `issuer`, `key` | Issuer name and public key `X` |
| `id` | Identifier of this credential, for revocation |
| `holder` | Subject atom as a string, or null for no claims |
| `holderKey` | Public key of the holder |
| `validFrom`, `validUntil` | Period in which the credential is valid |
| `digests` | One digest per claim |
| `signature` | Issuer's signature |
| `claims` | Holder’s private array of objects with `claim`, `form`, `salt` and `openings` |

The signature is over `J` of the object containing exactly the members
`@type`, `issuer`, `key`, `id`, `holder`, `holderKey`, `validFrom`,
`validUntil` and `digests`. It covers the digest list. A recipient checks
each disclosed form against its digest separately.

### 24.4 Holder search and policy

A holder MUST check each supplied credential’s signature, digest list,
claim forms and openings and require that the reconstructed clear facts
match the private claim texts. It MUST require its own public key as the
`holderKey` of each. This checks internal consistency. The verifier
chooses its own trusted issuers. Credentials outside their period are left out.

Prepend these clear facts to the public clauses, preserving credential
and claim order. Ask the query’s call by LS backward search with proof
recording. Start at depth zero and abandon branches deeper than 32.
Consider at most the first 64 proof trees, including rejected trees.

1. Visit children in body order before recording their parent step.
   Record each credential and claim index pair once at first use.
2. Both policy members are arrays of predicate names, empty by default.
   Reject a tree citing any claim named in `neverUse`. For each claim
   named in `neverReveal`, require at least one opening and use the
   committed form. Reveal all direct integer arguments of other claims.
3. Replay each candidate on the resulting views as in
   [verification](#248-verification). Discard any tree whose steps cannot
   establish the same ground query with those views.
4. Minimize the number of cited claims plus the number of hidden
   comparisons. Break ties in favor of the earliest candidate.
   Generate the comparison proofs for that candidate and check the
   resulting presentation before returning it.

If no candidate qualifies or evidence construction fails, report an error.
This score counts items in the bounded search. It does not measure
information content. A holder MUST omit rejected trees, private claim
texts, unselected openings and search diagnostics from the presentation.

### 24.5 Presentation format

A holder emits a JSON object with the following members. Term strings
use [canonical LS notation](#9-document-syntax-and-canonical-text).

| Member | Content |
| --- | --- |
| `@type` | `Presentation` |
| `conclusion` | Text of the ground term established at the root |
| `rules` | Rules identifier |
| `audience`, `nonce` | The verifier addressed, and its challenge |
| `credentials` | Used credentials in first-use order, omitting each private `claims` array |
| `claims` | Views of the cited claims in first-use order |
| `steps` | Rule applications in children-first order |
| `root` | Reference to the final step or a single claim |
| `comparisons` | One [range proof](#247-range-proofs) for each hidden comparison in derivation order |
| `signature` | Holder's signature, exactly when the presentation has credentials |

The holder signs `J` of the whole presentation without its `signature`
member. The signature thus covers every other member, including the
audience, the nonce and the evidence. A presentation without credentials
rests on public facts alone and is unsigned. It says nothing about who made it.

A claim view has a `credential` index into the presentation’s credentials,
an `index` into that credential’s digests, the `salt` and the exact `form`
string. A revealed claim includes all its `openings`, even when the array
is empty. A hidden claim omits the member. A step has a `rule` index and
a `body` array with one reference per condition.

| Reference | Meaning |
| --- | --- |
| `{"claim": i}` | Entry i of the presentation’s claims |
| `{"step": k}` | Conclusion of step k |
| `"compare"` | Comparison in the corresponding body position |

For example, the eligibility presentation uses two claims and one step.

```json
{
  "steps": [
    { "rule": 0, "body": [{ "claim": 0 }, { "claim": 1 }, "compare"] }
  ],
  "root": { "step": 0 }
}
```

### 24.6 Integer comparisons

A comparison may contain hidden integers, one or several, from one credential
or several. It reduces to a sum of hidden integers with public coefficients,
of which one range proof shows that it is not negative.

Resolve the operands after matching the conditions of the rule. Reduce each to
`k1 v1 + ... + km vm + c`, where the `v` are different committed integers and
the coefficients `k` and the constant `c` are public integers:

- a clear integer is a constant, and a committed one has coefficient 1;
- `add`, `sub` and `neg` add, subtract and negate these sums;
- `mul` multiplies a sum by a constant. A product of two operands
  that both contain hidden integers is an error, as is any other operand.

Two arguments are the same committed integer when their commitments are equal.
Let `L` and `R` be the reduced operands, and drop terms with coefficient zero
from the distance `d`.

| Condition | Distance `d` |
| --- | --- |
| `lt`, `L < R` | `R − L − 1` |
| `le`, `L ≤ R` | `R − L` |
| `gt`, `L > R` | `L − R − 1` |
| `ge`, `L >= R` | `L − R` |

If no hidden integer remains in `d`, check that `d >= 0`. Otherwise it is an
obligation. With `d = k1 v1 + ... + km vm + c` and `C_i` the commitment to
`v_i`, compute

```text
B = k1 C_1 + ... + km C_m + cG          the commitment to d
A = (2^53 − 1)(|k1| + ... + |km|)       the most the hidden integers can add
```

The comparison is an error when `A + |c| >= 2^128`, or when `A + c < 0`, as no
hidden integers then satisfy it. The width `n` is the number of binary digits
of `A + c`, and at least 1.

The presentation has the range proof of [Section 24.7](#247-range-proofs) for
`B`, width `n` and the context
`D("ls/credential/context", audience, nonce, rules, holderKey, E(B))`. The
holder computes the integer `d` and its blinding `k1 r1 + ... + km rm` modulo
`q` from its openings. The verifier computes `B`, `n` and the context from the
claims and its own rules, and MUST NOT take them from the proof.

**Why this suffices (informative).** A range proof shows that `d` is a number
from 0 up to `2^n − 1` modulo `q`. By the range every issuer guarantees, `d`
lies between `−2^128` and `2^128`, and `2^n − 1` is below `2^128`. The order `q`
exceeds `2^252`, so a negative `d` is never equal modulo `q` to a number the
proof allows.

A sum can count one claim twice. A rule that adds two wages with the
conditions `wage(P, W1)` and `wage(P, W2)` holds for a holder who cites the same
wage for both. Use a different predicate for each amount, or conditions that
only different claims can match.

### 24.7 Range proofs

A range proof for integer `w`, blinding `r`, width `n` and context `t`
has members `commitment = E(C(w,r))`, `bits = n` and `proofs`, an array
of `n` bit proofs, least significant bit first. Let `B = C(w,r)`.
Require `0 <= w < 2^n`.

The following procedure specifies the deterministic output of the
eyemind holder. All scalar calculations use the order `q`.

1. Set `seed = D("ls/credential/range/seed", s(r), w, t, n)`. Each draw returns
   `S("ls/credential/range/random", seed, counter)`, incrementing the counter
   after each draw, starting at zero for each range proof.
2. Draw the first `n − 1` bit blindings in order. Choose the last
   blinding so the sum of `2^i r_i` over the `n` positions equals `r`.
3. For each bit `j` at index `i`, compute `B_i = C(j,r_i)`. Define
   `P_0 = B_i` and `P_1 = B_i − G`. Let `k = 1 − j`.
4. Draw `a`, `c_k` and `z_k` in that order. Compute `A_k = z_k H − c_k P_k`
   and `A_j = aH`.
5. Compute the challenge
   `e = S("ls/credential/range/bit", t, E(B), n, i, E(B_i), E(A_0), E(A_1))`.
   Set `c_j = e − c_k` and `z_j = a + c_j r_i`.
6. Append a bit proof with `commitment = E(B_i)` and the four scalar
   strings `c0`, `c1`, `z0` and `z1`, encoded with `s`.

The verifier MUST check the width and array length, decode the points
and scalars and reconstruct both `A_j = z_j H − c_j P_j` at each index.
It MUST require that `c_0 + c_1` equals the recomputed challenge modulo
`q` for every bit and that the sum of `2^i B_i` equals `B`.

### 24.8 Verification

The verifier’s `trust` array contains entries with an `issuer` name,
a public `key`, optionally a `predicates` array of permitted predicate
names and optionally a boolean `revocation`. An absent array permits every predicate from that issuer. An
empty array permits none. Duplicate issuers and unknown trust fields
are errors. Obtain the keys independently of the presentation.

A verifier MUST perform these checks without running a search.

1. Require a `Presentation` with the verifier’s rules identifier, audience
   and nonce. Check every included credential signature under the key
   configured for that issuer, and that the credential is valid at the time
   of verification and not [revoked](#249-revocation). Require the same
   `holderKey` in every credential and check the holder's signature under
   it. Without credentials, require that there is no `signature` member.
2. Check the digest of each supplied claim form at its cited index.
   Parse the form as a ground LS fact. Match its first argument to the
   credential subject. Check the predicate against the trust entry. If
   openings are present, recompute each commitment, replace it with its
   opened integer, which MUST lie in the range of
   [Section 24.3](#243-issuing-credentials), and require that no commitment
   remains.
3. For each step, start with empty bindings for the indexed public
   clause. Require one reference per condition, in order. Match ordinary
   conditions by LS unification against cited claims or strictly earlier
   conclusions. Each comparison requires a `"compare"` reference.
4. After the ordinary matches, reduce the comparisons in body order as in
   [Section 24.6](#246-integer-comparisons). Check those without hidden
   integers directly and record an obligation for each of the others.
   Require a ground head containing no commitment.
5. The root MUST cite the last step, or a claim if there are no steps.
   Every claim must be used. Every nonfinal step must be cited by a later
   one. The root must contain no commitment and its canonical text MUST
   equal both the supplied conclusion and the verifier’s ground query.
6. Match comparison proofs one for one in obligation order. Require the
   computed commitment and width, and verify each range proof in its context.

Any failed check precludes a checked verdict. The verifier establishes
the cited derivation. It does not evaluate the holder’s policy or search
for a smaller proof. Its report states the holder key, the time and, for
each issuer cited, whether revocation was checked.

**Privacy and interoperability (informative).** The roles follow the
[W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model-2.0/).
The signed payload and presentation are LS-specific. Neither is a W3C
Verifiable Credential or Verifiable Presentation. Selective disclosure
in [SD-JWT](https://www.rfc-editor.org/rfc/rfc9901.html) or
[Data Integrity BBS](https://www.w3.org/TR/vc-di-bbs/) can convey an
issuer’s signed assertion that a threshold is met. LS additionally
checks comparisons that a rule makes on sums of committed integers.
These proof formats are not interchangeable.

[AnonCreds](https://anoncreds.github.io/anoncreds-spec/) also supports
all four integer comparisons on hidden attributes. Its issuer keys,
credentials, presentation requests and proof verification form a
different protocol. A verifier for that protocol would need to associate
each authenticated predicate with the corresponding LS premise. `Verify`
accepts only the evidence defined above.

### 24.9 Revocation

An issuer withdraws credentials before they expire by publishing a
`RevocationList` with the members `@type`, `issuer`, `key`, `validFrom`,
`validUntil`, `revoked` and `signature`. The `credentials` field of `Revoke`
is an array of credential identifiers. `revoked` holds them without
duplicates, in ascending order. The signature is over `J` of the object
without its `signature` member. An issuer publishes a new list before the
last one lapses, also when nothing has changed.

A verifier takes the current lists as inputs, from the issuer and never from
the holder. It MUST reject a list that is malformed, that is not signed under the key
trusted for its issuer, or that is outside its period. A credential whose
`id` is in a list of its issuer is revoked. When a trust entry has
`"revocation": true`, a current list of that issuer is REQUIRED.
Otherwise a verifier without one proceeds and reports that revocation was
not checked.

### 24.10 Threat model

This section states what an attacker may do, what the protocol is designed
to prevent and what it leaves open. These are design goals, argued here and
exercised by tests. They have not been proved formally or reviewed by an
independent expert.

**Parties.** The *issuer* is trusted by the verifier to state true claims
about the right person. The *holder* may try to convince the verifier of
something the issuer never signed. The *verifier* may try to learn more than
the presentation tells, or to use it elsewhere. A *third party* may read,
change, withhold or replay any message, and may hold credentials of its own.
Issuers and verifiers may compare what they have seen.

**Assumptions.** Discrete logarithms are hard in the group of
[Section 24.2](#242-common-encodings), nobody knows the logarithm of `H` to
base `G`, and SHA-256 and SHA-512 behave as random functions. Random
generators are sound. Each party keeps its secret key, runs unmodified
software and has a roughly correct clock. A verifier gets issuer keys and
revocation lists by an authentic route.

| Threat | Protection |
| --- | --- |
| The holder invents or alters a claim | The issuer's signature covers a digest of each claim's committed form |
| The holder proves a false comparison | Commitments are binding, the issuer bounds each integer, and a range proof shows that the distance is not negative |
| The holder misapplies or invents a rule | The verifier replays each step against its own rules |
| Somebody presents a stolen credential | Only the secret key of `holderKey` can sign the presentation |
| Verifiers compare presentations to follow a holder | With [single-use credentials](#2411-single-use-credentials), no key, identifier, digest, commitment or signature recurs |
| Two holders pool their credentials | All credentials of a presentation carry one `holderKey` |
| A presentation is replayed, to the same verifier or another | The holder signs the audience and the nonce, which the verifier accepts once |
| Evidence is moved into another presentation | The holder signs the whole presentation, and range proofs are bound to its audience, nonce, rules and holder key |
| A credential is used after it lapsed or was withdrawn | Signed periods and revocation lists |
| The verifier derives a hidden integer from its commitment | The commitment hides it whatever the computing power, and the range proofs reveal only the comparison |
| The verifier guesses an undisclosed claim from its digest | Each digest has its own random salt of 128 bits |
| An issuer's key leaks later | Salts and blindings are random, so the key does not open past commitments |
| A signature is taken for one on another document | Signed objects carry their type |

**What it leaves open.**

- **Side channels.** Arithmetic takes time that depends on secret values.
  An attacker who can measure it closely may learn keys or hidden integers.
- **Linkability.** The credential's `id`, signature and digests and the
  `holderKey` are the same in every presentation of one credential. Verifiers
  can recognize a holder by them. [Single-use credentials](#2411-single-use-credentials)
  prevent this among verifiers. An issuer that compares notes with a verifier
  still recognizes its own credentials.
- **Left-out claims.** A holder chooses which claims to cite. The absence of
  a claim proves nothing, so a rule about a maximum needs a claim that states a total.
- **What is shown.** A presentation shows the issuer, the subject's name,
  the number of claims in each credential, the rules used, their bounds and every
  argument that is not a direct integer. Repeated questions with different
  bounds narrow a hidden integer down. A verifier chooses the bounds, so the
  holder decides which rules to answer.
- **Lent keys.** A holder can give the secret key to somebody else, or sign on
  their behalf. The protocol proves possession of a key, not who is present.
- **Forwarding.** A verifier can show a signed presentation to others, who
  can check it too.
- **Dishonest issuers.** An issuer can sign false claims, commit to integers
  outside the range, bind claims to the wrong
  key or leave a credential off its list. It knows every value it signs.
- **Endpoints.** Lost keys, stolen devices and unencrypted transport are for
  the application. Send credentials and key pairs over confidential channels
  only.
- **Quantum computers.** A large one could forge signatures and range proofs.
  Commitments would still hide their values.

An implementation MUST NOT describe a checked presentation as establishing
more than this section claims.

### 24.11 Single-use credentials

A credential shown twice is recognized by its key, identifier, digests and
signature. A holder who does not want verifiers to link presentations asks each
issuer for a batch of credentials that say the same, each for another key, and
shows each key once.

`GenerateKey` with `count`, an integer from 1 to 100, makes a `KeyBatch`. Its
members are `@type` and the arrays `public` and `secret`, which hold the public
and the secret keys in the same order. With a seed, the secret key at index
`i` is `D("ls/credential/key", seed, i)`. The holder sends the `public` array to
each issuer and keeps the document.

`Issue` takes either `holderKey` or `holderKeys`, an array of 1 to 100
different public keys. The latter gives a `CredentialBatch` with the members
`@type` and `credentials`. It holds one credential for each key in the given order, each
issued as in [Section 24.3](#243-issuing-credentials) with its own identifier,
salts and blindings. The credentials of a batch MUST NOT tell more
than the claims do:

- the subject of every fact MUST be the atom `holder`;
- `validFrom` MUST be at `T00:00:00Z` and `validUntil` at `T23:59:59Z`.

An issuer SHOULD give the same period to everybody it issues to in the same week
or month, and the same predicates in the same order, since an unusual period
or number of claims also sets a holder apart.

`Present` takes a `KeyBatch` in place of a `KeyPair`, credentials for its
keys, and the presentations that the holder made before. It MUST NOT use a key
that is the `holderKey` of a credential in one of those presentations. It
uses the first other key, in the order of the batch, for which a supplied
credential is current. The credentials bound to that key take part, from every issuer.
If no key is left, report an error. A holder MUST supply every
earlier presentation made with the batch, including those it is not sure
that a verifier received. A new attempt with the same key links the two.

A verifier treats these credentials as any others. The question names the
subject `holder`, and the signature shows that whoever asks holds the key.

**What still links presentations.** The issuer knows which keys it signed
together. Revoking a batch puts its identifiers on a list at the same
time, which tells verifiers that saw them that they may belong together. The
values a holder reveals, its network address, and the time of its requests can also give it away.

## Appendix A. Document grammar

This grammar defines document expressions. Quoted strings are literal
tokens; `|` separates alternatives, `[ ... ]` marks an optional part,
`{ ... }` repetition, parentheses grouping, and `? ... ?` a lexical class
defined in prose. String literals, reserved names and layout follow
[Section 9.1](#91-accepted-document-syntax). Line feeds are layout inside
brackets and separate statements outside them.

```ebnf
document   = { separator | expression separator }, [ expression ] ;
separator  = ";" | LF ;
expression = string | number | "-", number | name | call | array | object
           | "(", expression, ")" ;
call       = name, "(", [ arguments ], ")" ;
arguments  = expression, { ",", expression }, [ "," ] ;
array      = "[", [ items ], "]" ;
items      = expression, { ",", expression }, [ ",", "...", expression ], [ "," ]
           | "...", expression, [ "," ] ;
object     = "{", [ pair, { ",", pair }, [ "," ] ], "}" ;
pair       = ( identifier | string ), ":", expression ;
number     = integer, [ "n" ] | float ;
integer    = "0" | nonzero, { digit } ;
float      = ( integer, ".", { digit } | ".", digits ), [ exponent ]
           | integer, exponent ;
exponent   = ( "e" | "E" ), [ "+" | "-" ], digits ;
digits     = digit, { digit } ;
digit      = "0" | nonzero ;
nonzero    = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" ;
identifier = ( letter | "_" ), { letter | digit | "_" } ;
letter     = ? ASCII letter A-Z or a-z ? ;
name       = ? identifier excluding the reserved names of Section 9.1 ? ;
string     = ? quoted string literal as defined in Section 9.1 ? ;
LF         = ? U+000A line feed ? ;
```

## Appendix B. Example

The program `socrates.js`:

```js
fact(type('socrates', 'human'))
fact(subclass_of('human', 'mortal'))
implies([type(S, A), subclass_of(A, B)], type(S, B))
query(type(X, Y))
```

Its conclusions:

```js
// Answers: each instance of a query() that holds.
type('socrates', 'mortal')
type('socrates', 'human')
```

Its proof document ([Section 10](#10-proof-documents)):

```js
// Answers: each instance of a query() that holds.
type('socrates', 'mortal')
type('socrates', 'human')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(type('socrates', 'mortal'), clause(3), {S: 'socrates', A: 'human', B: 'mortal'}, [type('socrates', 'human'), subclass_of('human', 'mortal')])
step(type('socrates', 'human'), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(type(A, B), [type('socrates', 'mortal')])
called(type(A, B), [type('socrates', 'mortal'), type('socrates', 'human')])
```

Its check report ([Section 12](#12-check-reports)):

```js
// Checked answers: these follow from the input program and are every answer of its questions.
type('socrates', 'mortal')
type('socrates', 'human')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
```

## Appendix C. JSON-LD examples

The Socrates rule joins a person's `@type` with an `rdfs:subClassOf` link,
and derives that Socrates is mortal:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "subClassOf": { "@id": "rdfs:subClassOf", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Rule",
      "if": [
        { "@id": "var:person", "@type": "var:class" },
        { "@id": "var:class", "subClassOf": "var:super" }
      ],
      "then": { "@id": "var:person", "@type": "var:super" }
    }
  ]
}
```

A graph term records what someone said, and a rule recognizes a claim by
its shape. Bob says that someone likes both pizza and pasta; the rule's
blank node matches Bob's whatever its label, so Bob is a gourmet. With
`var:who` in its place the pattern would not match: a variable never takes
a blank node of the graph term it matches.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "ex": "http://example.org/",
      "says": { "@id": "ex:says", "@type": "@id" },
      "likes": { "@id": "ex:likes", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Fact",
      "then": { "@id": "ex:bob", "says": { "quote": { "@id": "_:x", "likes": ["ex:pasta", "ex:pizza"] } } }
    },
    {
      "@type": "Rule",
      "if": { "@id": "var:s", "says": { "quote": { "@id": "_:y", "likes": ["ex:pizza", "ex:pasta"] } } },
      "then": { "@id": "var:s", "@type": "ex:Gourmet" }
    }
  ]
}
```

The [example catalog](https://eyereasoner.github.io/eyemind/examples/)
links Logic Script files to their answers, checked proofs and decks. Five
of them compare directly with the examples they port:

| Logic Script | Original | Comparison |
| --- | --- | --- |
| [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) | Three ancestry triples |
| [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) | Input and inferred RDF |
| [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) | Input and inferred RDF up to blank node labels |
| [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) | The same seven conclusions, a graph term among them |
| [Train network from Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/train-network) | [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le) | Same reachable and unreachable cities |

## Appendix D. Design notes on JSON-LD

This appendix is informative.

**Patterns are graphs.** Gregg Kellogg, an editor of JSON-LD, observed that
anonymous JSON-LD named graphs "are already very much like formulae" in
Notation3, and sketched rules as a graph of premises beside a graph of
conclusions
([public-n3-dev, March 2019](https://lists.w3.org/Archives/Public/public-n3-dev/2019Mar/0002.html);
[September 2020](https://lists.w3.org/Archives/Public/public-n3-dev/2020Sep/0001.html)).
Logic Script files follow that design: a pattern reuses the data's own
context, nesting, `@type`, `@reverse` and `@list`, so it reads like the data
it matches.

**Variables are IRIs.** A JSON-LD processor resolves a `?x` variable, as in
those sketches, against the document base, and drops it as a key. A `var:`
compact IRI survives every JSON-LD algorithm in every position. Blank nodes
keep their RDF meaning: "something" in a premise, a new node in a head.

**Order where it matters.** A graph is a set, which suits a basic graph
pattern. Negation, collection, arithmetic and recursion need an order, so
they go in the `and` list.

**Rules are a program, not a graph of `log:implies`.** A `Program` lists its
statements apart from the data. JSON-LD input without a `Program` node
stays data, even when it uses this vocabulary.

**Graph terms are quoted.** A `graph` node names a graph of the dataset,
whose triples hold; `quote` uses the same syntax for a value that only
describes triples. Its meaning is Notation3's, as Arndt and Champin give
it:

- closed, so that a premise can be shown to hold;
- opaque, so that what someone said does not change when two names turn out
  to mean one thing;
- compared up to isomorphism, so that the labels of blank nodes never
  matter.

**Export uses logical terms.** A call to `rdf/4` reaches the quads a JSON-LD
graph cannot write ([Section 21](#21-export-to-json-ld)).

**The type states the role.** Logic Script files and JSON-LD data share the
extension `.jsonld`; a node of type `Program` makes a document a program,
which any JSON-LD processor can still expand.

## Appendix E. JSON-LD glossary

This appendix is informative.

| Term | Meaning |
| --- | --- |
| Blank node | A node without a name: in data, some particular thing; in a premise, anything; in a forward rule's conclusion, a new node ([Section 17.2](#172-variables-and-blank-nodes)). |
| Closed | A graph term is closed when every blank node in it is scoped to it or to a graph term inside it ([Section 17.6](#176-graph-terms)). |
| Conclusion | What a run reports: the answers of its queries, or else the facts its rules added; when it halts, those facts and `'false'` ([Section 22](#22-json-ld-conclusions)). |
| Dataset | The default graph and any named graphs of the data, as RDF defines it. |
| Eligible | A triple head is eligible when its terms can form a triple, for example when its predicate is an IRI ([Section 18.1](#181-rules-and-queries)). |
| Fact | A statement that something holds, with no conditions ([Section 16.2](#162-programs-and-statements)). |
| Forward rule | A `Rule` or `RestrictedRule`: it adds its conclusions whenever its premises hold. A backward rule only answers when asked. |
| Frontier | The values a rule's match gives the variables of its heads; firings with the same frontier share their witnesses ([Section 19.4](#194-statements-as-sentences)). |
| Graph term | A graph used as a value, written with `quote`; its triples are quoted, not asserted ([Section 17.6](#176-graph-terms)). |
| Ground | Without variables. |
| Head | One conclusion in `then`: a triple pattern, a logical head or an unquoting head ([Section 17.2](#172-variables-and-blank-nodes)). |
| IRI | A global name for a thing, such as `http://example.org/bob`, often abbreviated as `ex:bob`. |
| Isomorphic | Two graph terms are isomorphic when a one-to-one renaming of the blank nodes of one turns it into the other ([Section 19.2](#192-terms-and-interpretations)). |
| Literal | A value such as a string, a number or a date. |
| Logic Script (LS) | The rule language defined here, in both its notations. |
| Model | The smallest world in which the program's facts and rules hold ([Section 19.5](#195-models)). |
| Named graph | A graph of the dataset under its own name; its triples hold ([Section 17.3](#173-named-graphs)). |
| Pattern | Triples with variables, which match data ([Section 17.1](#171-graph-patterns)). |
| Premise | A condition of a rule: the triples of `if` and the goals of `and`. |
| Quad | A triple together with the graph it is in. |
| Scope | The part of a document in which a variable or blank node name means one thing: the document, as in RDF, for the blank nodes of data and of `Fact` statements; otherwise a statement, a graph term or a graph argument of a call ([Section 17.2](#172-variables-and-blank-nodes)). |
| Solution | Values for a rule's variables that make all its premises hold ([Section 19.3](#193-solutions)). |
| Statement | One item of a program: a fact, rule, query, contradiction, table declaration or import of a saved document ([Section 16.2](#162-programs-and-statements)). |
| Triple | One statement of data: a subject, a predicate and an object, such as `ex:bob ex:likes ex:pizza`. |
| Unquoting | Making the triples of a graph term hold, with `unquote` ([Section 17.6](#176-graph-terms)). |
| Variable | A `var:` name in a statement, standing for any value ([Section 17.2](#172-variables-and-blank-nodes)). |
| Witness | The new node a forward rule makes for a blank node or an unbound variable of its conclusion ([Section 19.4](#194-statements-as-sentences)). |
