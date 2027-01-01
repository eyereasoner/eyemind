# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Prolog specification

```text
Title:      Prolog input with set semantics
Version:    eyemind 1.5.10
Date:       2027-01-01
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

This specification defines a pure subset of Prolog for `.pl` documents.
Relations are sets of ground facts. A query returns each distinct answer
once, even when several derivations establish it.

The specification defines syntax, evaluation, compilation to
Logic Script (LS) and the representation of query answers and goal checks.

**Status of this document**

This is the PL specification for the eyemind release identified above.
The [conformance requirements](#14-conformance) define what an
implementation can claim. The [conformance suite](https://eyereasoner.github.io/eyemind/pl-conformance/)
provides executable tests for a selection of those requirements.

**Related specifications** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)
· [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC)

## Table of contents

- [1. Scope and conventions](#1-scope-and-conventions)
  - [1.1 Scope](#11-scope)
  - [1.2 Requirements and notation](#12-requirements-and-notation)
  - [1.3 Terminology](#13-terminology)
- [2. Documents](#2-documents)
- [3. Syntax](#3-syntax)
  - [3.1 Layout and comments](#31-layout-and-comments)
  - [3.2 Names, variables and quotes](#32-names-variables-and-quotes)
  - [3.3 Operators](#33-operators)
- [4. Terms](#4-terms)
- [5. Clauses and goals](#5-clauses-and-goals)
  - [5.1 Binding modes](#51-binding-modes)
  - [5.2 Evaluation](#52-evaluation)
  - [5.3 Grammar rules](#53-grammar-rules)
- [6. Built-in predicates](#6-built-in-predicates)
  - [6.1 Library predicates](#61-library-predicates)
- [7. Arithmetic](#7-arithmetic)
- [8. Negation](#8-negation)
- [9. Aggregates](#9-aggregates)
  - [9.1 findall, bagof and setof](#91-findall-bagof-and-setof)
- [10. Witnesses](#10-witnesses)
- [11. Requests](#11-requests)
  - [11.1 Output](#111-output)
- [12. Compilation to LS](#12-compilation-to-ls)
- [13. Not supported](#13-not-supported)
- [14. Conformance](#14-conformance)
- [15. Security](#15-security)
- [Appendix A. Example](#appendix-a-example)

---

## 1. Scope and conventions

### 1.1 Scope

**Data model.** An ordinary predicate denotes a set of ground facts.
Clause order and the order in which the search finds solutions do not
affect the answer set. They can affect termination and the order of
output records ([Section 5.2](#52-evaluation)).

**Language features.** Programs can use structural terms, lists, facts,
rules, disjunction, exact arithmetic, stratified negation, aggregates,
`findall/3`, `bagof/3`, `setof/3`, grammar rules, list and atom library
predicates, and fresh witnesses. A request either asks for the distinct
answers to a query or checks whether a goal has a solution.

**Relationship to ISO Prolog.** [ISO/IEC 13211-1:1995](https://www.iso.org/standard/21413.html)
and Technical Corrigenda 1:2007, 2:2012 and 3:2017 define the shared
notation and operations. This specification takes precedence in case
of conflict. In particular, [Section 5.2](#52-evaluation) defines the
evaluation strategy for this subset.

**Dependencies.** The [LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC)
governs compiled programs, proofs and proof checking. A `.pl` file
included as a Logical English resource follows
[LE-SPEC Section 2](https://eyereasoner.github.io/eyemind/LE-SPEC#2-documents)
and Sections [3](#3-syntax)–[9](#9-aggregates) of this specification.

**Informative material.** Command-line options, exit codes, library APIs
and browser interfaces are outside the scope of this specification.
References to eyemind options illustrate one implementation.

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

**Error handling.** When this specification identifies an error, the
processor MUST reject the document or stop the run, report the error
and produce no answers. The wording of the diagnostic is informative.

**Metasyntax.** Code blocks marked `prolog` show source documents.
Blocks marked `text` show output.

| Symbol | Meaning |
| --- | --- |
| `Name/Arity` | Predicate identifier |
| `Goal` | A single goal |
| `Goals` | A conjunction of goals |
| `T` | A term |
| `E` | An arithmetic expression |

### 1.3 Terminology

- **Statement**: a fact, unit clause, rule, request or directive, ended by a
  full stop ([Section 2](#2-documents)).
- **Ordinary predicate**: a predicate that is not built in, with only the
  clauses the program gives it ([Section 5](#5-clauses-and-goals)).
- **Range-restricted rule**: a rule whose body, read from no bindings, meets
  every goal's binding requirements and binds every variable of its head
  ([Section 5.1](#51-binding-modes)).
- **Demand-driven rule**: a rule used only for the calls that need it, with
  the bindings those calls supply ([Section 5.2](#52-evaluation)).
- **Group** and **producer**: the variables an aggregate groups by, and the
  goal whose solutions it collects ([Section 9](#9-aggregates)).
- **Library predicate**: a predicate of [Section 6.1](#61-library-predicates),
  available to a program that does not define it.
- **Witness**: the new value `fresh/1` gives a variable
  ([Section 10](#10-witnesses)).
- **Request**: a query, which asks for answers, or a goal check, which asks
  whether goals have a solution ([Section 11](#11-requests)).
- **Resource bound**: a limit on the work of a run, as
  [LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)
  defines it. Exceeding one is an error.

## 2. Documents

A document is a sequence of statements encoded in UTF-8. Each statement
ends with a full stop. The next input is layout, a comment or the end of
the document.

| Statement | Form |
| --- | --- |
| Fact | `Head.` with a ground head |
| Unit clause | `Head.` with a variable in its head |
| Rule | `Head :- Goal1, ..., GoalN.` |
| Grammar rule | `Head --> Body.` ([Section 5.3](#53-grammar-rules)) |
| Request | `?- Goals.`, `?- why.`, `?- why(Goals).`, `?- check.`, `?- check(Goals).` |
| Directive | `:- table Name/Arity, ... .` |

**Program assembly.** The processor reads all input before evaluating
requests. It combines `.pl` files in input order and merges their table
directives. A request can therefore use a clause that occurs later in
the input.

**Directives.** A `table` directive names predicates with nonnegative
arities. Its position has no effect on its scope. The processor evaluates
their ordinary rules [on demand](#52-evaluation). Facts and rules with
`fresh/1` remain available to forward reasoning. A declared predicate can
have zero clauses. Any other directive, including `:- dynamic p/1.`, is
an error.

**RDF input.** A run accepts `.pl` sources and RDF data as direct inputs.
RDF logic profiles do not apply. Each quad contributes one fact
`rdf(S, P, O, G)` using the LS representation.

| RDF component | Prolog term |
| --- | --- |
| IRI | `iri('...')` |
| Typed literal | `literal(Lexical, datatype(IRI))` |
| Language-tagged literal | `literal(Lexical, lang(Tag))` |
| `xsd:integer` | An integer |
| Default graph | `default_graph` |

**RDF messages.** With eyemind’s `--stream-messages` option, each message
supplies facts for a separate run. Otherwise the processor replays the
log in the default graph. Each envelope links to its payload via
`payload`. Each triple in a message contributes one `triple` link from
the payload to the term `triple(S, P, O)`.

## 3. Syntax

### 3.1 Layout and comments

Whitespace separates tokens. Inside quoted text, comment delimiters
represent literal characters. Outside quotes, the following rules apply.

| Opening delimiter | Comment ends at |
| --- | --- |
| `%` | End of line |
| `/*` | First following `*/` |

Block comments do not nest. An unterminated block comment is an error.

### 3.2 Names, variables and quotes

| Token | Form |
| --- | --- |
| Name | A lowercase ASCII letter, then ASCII letters, digits and `_`: `socrates`, `rule_1` |
| Quoted atom | `'...'`, with `''` for a quote inside: `'red-fox'`, `'Élodie'` |
| Variable | An uppercase ASCII letter or `_`, then ASCII letters, digits and `_` |
| String | `"..."`, with `""` for a double quote inside |
| Integer | Decimal digits: `0`, `42`, `123456789012345678901234567890` |
| Real | Digits with a fraction, an exponent or both: `2.5`, `1.0e-3`, `1e21` |

Unquoted names and variables are ASCII; a name with other characters is
quoted. A quoted atom that could be written without quotes is the same atom:
`socrates` and `'socrates'`. Each occurrence of the anonymous variable `_` is
a new variable. Other variables that begin with `_` are ordinary, shared
within their statement, and omitted from [binding records](#111-output).

Inside quotes, `\n`, `\r`, `\t`, `\b`, `\f`, `\\`, `\'` and `\"` escape a
line feed, carriage return, tab, backspace, form feed, backslash and the two
quotes, and `\uXXXX` and `\UXXXXXXXX` the character with that hexadecimal
code. A `\u` high surrogate MUST be followed by a `\u` low surrogate; the pair
is one character. Any other escape is an error.

A real needs digits on both sides of its decimal point, so `1.` ends a
statement and `.5` is not a number. An exponent needs digits. A sign is not
part of a number token; a minus before a number makes a negative number, as
in `-3` and `- 3`. Numbers in other bases, `0'c` character codes and digit
groups such as `1_000` are errors.

### 3.3 Operators

The operators are fixed, after ISO 6.3.4.4, and listed from the loosest
binding to the tightest:

| Priority | Type | Operators |
| --- | --- | --- |
| 1200 | `xfx` | `:-`, `-->` |
| 1200 | `fx` | `:-`, `?-` |
| 1150 | `fx` | `table` |
| 1100 | `xfy` | `;` |
| 1050 | `xfy` | `->` |
| 1000 | `xfy` | `,` |
| 900 | `fy` | `\+` |
| 700 | `xfx` | `=`, `\=`, `is`, `<`, `=<`, `>`, `>=`, `=:=`, `=\=`, `@<`, `@=<`, `@>`, `@>=`, `=..` |
| 500 | `yfx` | `+`, `-`, `\/`, `/\`, `xor` |
| 400 | `yfx` | `*`, `/`, `//`, `div`, `rem`, `mod`, `<<`, `>>` |
| 200 | `xfx` | `**` |
| 200 | `xfy` | `^` |
| 200 | `fy` | `-`, `+`, `\` |

Lower priorities bind more tightly. In the type column, `f` marks the
operator. An operand in an `x` position MUST have a lower priority than the
operator; one in a `y` position can also have the same priority.

Compound arguments and list items are terms of priority 999 at most, and
parentheses group any term. A negative number is a term of priority 0, so
`2 ** -2` is read, and `-2^2` is `-(2^2)`, which is -4. Both operands of `**`,
and the left operand of `^`, bind tighter than 200: `2 ** 3 ** 2` and
`2 ** 3 ^ 2` are errors, and `2 ^ 3 ** 2` is `2 ^ (3 ** 2)`.

A name directly followed by `(`, without layout, starts a compound:
`point(2, 3)`, `'+'(1, 2)`, `-(3)`. `xor`, `is`, `div`, `rem` and `mod` are
names that act as infix operators.

The operators of priority 700, `\+`, `;`, `->`, `:-`, `-->` and `?-`, and
curly terms `{...}`, build goals, not data: `p(X = Y)` is an error, while
`p('='(X, Y))` is the term. The arithmetic operators build ordinary
compounds: `p(1 + 2)` has the argument `'+'(1, 2)`, evaluated only where
arithmetic is.

Cut `!`, if-then-else and operator declarations are errors. `->` is read only
to report if-then-else, and a curly term is a goal only in the body of a
grammar rule.

## 4. Terms

| Kind | Examples |
| --- | --- |
| Atom | `socrates`, `'Élodie'`, `'7'` |
| Integer | `0`, `-42`, unbounded |
| Real | `2.5`, `1.0e-3`, a finite binary64 value |
| String | `"text"` |
| Variable | `X`, `_Total`, `_` |
| Compound | `point(2, 3)` |
| List | `[]`, `[a, b]`, `[H \| T]` |

Integers, reals, atoms and strings are distinct: `1`, `1.0`, `'1'` and `"1"`
are four terms, and none is converted into another. `[]` is the empty list,
as in ISO, and the same term as `'[]'`. A non-empty list is the compound
`'.'(Head, Tail)`, whose tail MUST be a list or a variable: `[a | b]` is an
error, and so is an answer that would contain such a list. `-0.0` is read as
`0.0`.

Unification is syntactic and checks for cycles, so `X = f(X)` fails. It never
evaluates arithmetic or converts between numbers.

A predicate name, or the name of a compound, MUST NOT begin with `$`; such
names are reserved for the compiled program
([Section 12](#12-compilation-to-ls)).

## 5. Clauses and goals

**Head.** A head is an atom or a compound. It MUST NOT be a variable, a
number or a built-in predicate. The names `aggregate_all`, `fresh`, `why`
and `check` are reserved at every arity. Other predicates, including
`fail` and `call/1`, have only the clauses the program supplies
([Section 13](#13-not-supported)).

**Body.** The processor flattens parenthesized groups of goals joined
by `,`. A standalone ground head is a fact. A standalone head containing
a variable is a unit clause with an empty body.

| Goal | Meaning |
| --- | --- |
| `p(T1, ..., Tn)` or `p` | A call of an ordinary predicate |
| `true`, `false` | Succeeds; fails |
| `Left Op Right` | A built-in comparison or unification ([Section 6](#6-built-in-predicates)) |
| A built-in call, such as `string_length(S, N)` | A built-in predicate ([Section 6](#6-built-in-predicates)) |
| `(Goals1 ; Goals2)` | Disjunction: a solution of either |
| `\+ Goals` | Negation ([Section 8](#8-negation)) |
| `forall(Condition, Action)` | Every solution of `Condition` meets `Action` ([Section 8](#8-negation)) |
| `aggregate_all(Template, Goal, Result)` | An aggregate ([Section 9](#9-aggregates)) |
| `findall/3`, `bagof/3`, `setof/3` | Collections ([Section 9.1](#91-findall-bagof-and-setof)) |
| `phrase(Body, List)`, `phrase(Body, List, Rest)` | A grammar body over a list ([Section 5.3](#53-grammar-rules)) |
| A library call, such as `append(A, B, C)` | A library predicate ([Section 6.1](#61-library-predicates)) |
| `fresh(W)` | A new witness, as the last goal of a rule ([Section 10](#10-witnesses)) |

**Variable scope.** A variable is local to one statement. A variable
cannot occupy goal position. A call to `call/N` has only the clauses
defined by the program and does not provide built-in meta-call behavior.

### 5.1 Binding modes

Goals are read from left to right. The compiler uses the binding requirements
below to select forward rules and plan demand-driven calls. In a
demand-driven rule ([Section 5.2](#52-evaluation)), arithmetic (`is` and the
comparisons `<`, `=<`, `>`, `>=`, `=:=` and `=\=`) and negation (`\+`)
**wait** for their needs: if the goals before them, with the call's bindings,
do not meet them, they are retried after each later goal of the clause and
run once their needs are met
([LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search)).
A goal still waiting at the end of its clause does not meet its needs. Any
other goal MUST have its needs met where it is written. The analysis is
static and conservative: `X = Y` can link two unbound variables at run time,
but counts as binding both only once one of them is bound.

| Goal | Needs bound | Binds |
| --- | --- | --- |
| Ordinary call | nothing | all its variables |
| `true`, `false` | nothing | nothing |
| `X = Y`, `T =.. L`, `atom_chars(A, L)`, `atom_codes(A, L)`, `number_chars(N, L)`, `string_codes(S, L)` | one argument | all its variables |
| `X is E` | `E` | all its variables |
| `atom_concat(A, B, C)` | `C`, or both `A` and `B` | all its variables |
| `string_concat(A, B, C)` | `A` and `B` | `C` |
| `string_length(S, N)` | `S` | `N` |
| `X \= Y`, comparisons, `contains_text/2` | every variable | nothing |
| `(G1 ; G2)` | nothing | all its variables |
| `\+ Goal`, `forall(C, A)` | every variable it shares with the rest of its clause | nothing |
| `aggregate_all(T, G, R)`, `findall(T, G, R)` | nothing | the variables of `R` |
| `bagof(T, G, R)`, `setof(T, G, R)` | nothing | `R` and the free variables of `G` |
| `phrase(B, L)`, `phrase(B, L, R)` | as the goals of `B` | all its variables |
| `fresh(W)` | nothing; `W` MUST NOT be bound | `W` |

A rule is **range-restricted** when its body, read in written order from no
bindings, with no goal waiting, meets every goal's needs and binds every
variable of its head.

### 5.2 Evaluation

**Evaluation strategy.** Apply the first matching row to each rule.

| Condition | Strategy |
| --- | --- |
| The rule contains `fresh/1` | Forward |
| The rule is a grammar rule ([Section 5.3](#53-grammar-rules)) | Demand-driven |
| The rule is a unit clause with variables | Demand-driven |
| The predicate appears in a `table` directive | Demand-driven |
| The rule requires bindings from its caller | Demand-driven |
| Otherwise, the rule is range-restricted | Forward |

A **forward** rule derives all its facts independently of requests.
A **demand-driven** rule evaluates only for calls that need it, using
the bindings each call supplies. Its answers MUST be ground. An answer
that leaves a head variable unbound is an error.

Each ground fact and each distinct query answer counts once, however many
derivations produce it. Goals run in source order, except for waiting goals
([Section 5.1](#51-binding-modes)), and the output order of answers reflects
the search. Clause order can decide whether a search completes or reaches a
resource bound:
`:- table p/1. p(X) :- p(f(X)). ?- p(a).` demands `p(a)`, `p(f(a))` and ever
deeper calls until a bound stops the run with an error.

A disjunction `(Goals1 ; Goals2)` has the solutions of each branch, and
nested disjunctions those of every branch. Its variables that the rest of its
clause also uses are passed in and out, so every answer MUST bind them: a
branch that leaves one unbound is an error when it answers. In a request,
every variable of a disjunction is an answer variable.

### 5.3 Grammar rules

A grammar rule `Head --> Body.` is a clause over a difference list, as in
ISO Prolog's DCGs: its head gets two more arguments, the list it starts from
and the list that remains, which its body passes on from left to right:

| Body | Meaning |
| --- | --- |
| `[]` | Consumes nothing |
| `[T1, ..., Tn]` | Consumes `T1`, ..., `Tn` |
| `p(A1, ..., Ak)` or `p` | Calls `p(A1, ..., Ak, S0, S)`, a grammar rule or any predicate with those arguments |
| `B1, B2` | `B1`, then `B2` on what remains |
| `(B1 ; B2)` | `B1` or `B2` |
| `\+ B` | Consumes nothing, when `B` cannot be read here |
| `{ Goals }` | Runs `Goals` and consumes nothing |

A grammar rule is always [demand-driven](#52-evaluation): it reads the list
its call gives it, even when its body would bind its head from no bindings.

`phrase(Body, List)` holds when `Body` reads all of `List`, and
`phrase(Body, List, Rest)` when it reads `List` up to `Rest`. A string is not
a terminal, since strings and lists are distinct terms: write `[h, i]`.
Pushback, `call//N` and a variable as a grammar body are errors.

```prolog
greeting --> [hello], name.
name --> [world].
name --> [prolog].

?- phrase(greeting, [hello, prolog]).
```

## 6. Built-in predicates

| Predicate | Meaning |
| --- | --- |
| `true`, `false` | Succeeds; fails. |
| `X = Y` | Unifies `X` and `Y`. |
| `X \= Y` | `X` and `Y` do not unify with the current bindings; binds nothing. `X \= a` fails while `X` is unbound. |
| `V is E` | Evaluates `E` and unifies the value with `V`: `1 is 1.0` fails. |
| `A < B`, `A =< B`, `A > B`, `A >= B` | Compares the values of `A` and `B`, exactly across integers and reals. |
| `A =:= B`, `A =\= B` | The values are equal, or not: `1 =:= 1.0` succeeds. |
| `A @< B`, `A @=< B`, `A @> B`, `A @>= B` | Compares two atoms, or two strings, by the code points of their characters; anything else is an error. |
| `T =.. L` | `L` is `T`'s name followed by its arguments. For an atom, number, string or empty list, it is `[T]`. For a nonempty list with head `H` and tail `Tail`, it is `['.', H, Tail]`. |
| `atom_chars(A, L)`, `atom_codes(A, L)` | `L` is the list of `A`'s characters as one-character atoms, or as code points. |
| `atom_concat(A, B, C)` | `C` is `A` followed by `B`; with `C` alone bound, every split, shortest `A` first. |
| `number_chars(N, L)` | `L` spells `N`; a bound `L` is read as a number after leading layout, and fails if it spells none. |
| `string_codes(S, L)` | `L` is the list of the code points of the string `S`. |
| `string_concat(A, B, C)` | `C` is the string `A` followed by the string `B`. |
| `string_length(S, N)` | `N` is the number of characters of the string `S`. |
| `contains_text(T, P)` | The string `P`, lowercased, occurs in the string `T`, lowercased, by Unicode default case conversion; an empty `P` occurs in every `T`. |

The atom and number predicates take the argument patterns, and raise the
errors, of the
[LS primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#43-primitives)
of the same names; when `number_chars/2` reads a character list, it also
skips leading spaces, tabs, carriage returns and line feeds. `string_codes/2`
takes a string or a list of code points; `string_concat/3` takes two input
strings, `string_length/2` one, and `contains_text/2` two. Any other argument
is an error.

### 6.1 Library predicates

A program can call the library predicates below without defining them; a
program that defines one, by name and arity, uses its own definition instead.
Each library predicate is pure: its answers do not depend on order, and a
proof checks them like those of the program's own rules.

| Predicate | Meaning |
| --- | --- |
| `append(A, B, C)` | `C` is `A` followed by `B` |
| `member(X, L)` | `X` is an element of `L` |
| `select(X, L, R)` | `R` is `L` without one occurrence of `X` |
| `permutation(L, P)` | `P` is a permutation of the list `L` |
| `reverse(L, R)` | `R` is `L` reversed |
| `nth0(I, L, E)`, `nth1(I, L, E)` | `E` is the element of `L` at index `I`, counted from 0 or 1 |
| `last(L, X)` | `X` is the last element of `L` |
| `length(L, N)` | `L` has `N` elements; with `L` unbound, `L` is a list of `N` fresh variables |
| `sum_list(L, S)`, `max_list(L, M)`, `min_list(L, M)` | The sum, greatest or least of a list of numbers; `max_list` and `min_list` fail for `[]` |
| `between(L, H, X)` | `X` is an integer from `L` to `H` |
| `numlist(L, H, R)` | `R` is the list of the integers from `L` to `H` |
| `succ(X, Y)` | `Y` is `X + 1`, both nonnegative integers |
| `list_to_set(L, S)` | `S` is `L` with each later duplicate removed |
| `subtract(L, D, R)` | `R` is `L` without the elements of `D` |
| `msort(L, S)`, `sort(L, S)` | `S` is `L` sorted; `sort/2` also removes duplicates |
| `keysort(L, S)` | `S` is the pairs `Key-Value` of `L` sorted by key, equal keys keeping their order |
| `atom_length(A, N)` | `N` is the number of characters of the atom `A` |
| `sub_atom(A, B, L, F, S)` | `S` is the part of the atom `A` after `B` characters, `L` long, with `F` after it |
| `atom_number(A, N)` | The atom `A` spells the number `N`; fails when it spells none |
| `number_codes(N, L)` | `L` is the list of the code points that spell `N` |
| `char_code(C, X)` | `X` is the code point of the one-character atom `C` |
| `upcase_atom(A, U)`, `downcase_atom(A, D)` | `U` or `D` is `A` in upper or lower case |

Sorting uses the
[LS standard order](https://eyereasoner.github.io/eyemind/LS-SPEC#24-standard-order),
as aggregates do, and its list MUST be ground. The binding analysis of
[Section 5.1](#51-binding-modes) takes these needs of the library predicates:

- `length/2`: its list or its length;
- `between/3` and `numlist/3`: their bounds;
- `succ/2`, `atom_number/2`, `number_codes/2` and `char_code/2`: one
  argument;
- `sub_atom/5`, `atom_length/2` and the case conversions: their atom;
- the sorts: their list;
- `append/3`: both lists or the whole;
- `member/2`, `select/3` and the `nth` predicates: their list;
- `subtract/3`: both lists;
- the other list predicates: their first argument.

So `queens(N, Q) :- numlist(1, N, Rows), ...` is demand-driven and answers
calls that bind `N`. A list predicate called with too little bound, such as
`append(X, Y, Z)`, has infinitely many answers and stops at a resource bound
with an error.

## 7. Arithmetic

Integers are exact and unbounded. Reals are finite binary64 values.

**Evaluation contexts.** Only `is/2`, numeric comparisons, and the `sum`,
`min` and `max` aggregates evaluate arithmetic expressions. In other
contexts, `1 + 2` denotes the compound `'+'(1, 2)`. A variable in an
expression can denote a number or another expression. In the latter
case, the processor evaluates that expression too.

| Operator | Value |
| --- | --- |
| `X + Y`, `X - Y`, `X * Y` | An integer for two integers, a real otherwise. |
| `-X`, `+X` | `X` negated, or `X`, of the same type. |
| `X / Y` | A real, for integers too: `1 / 4` is `0.25`; two integers give their exact quotient rounded once. |
| `X // Y` | The integer quotient rounded toward zero. |
| `X div Y` | The integer quotient rounded down. |
| `X rem Y` | The integer remainder with the sign of `X`. |
| `X mod Y` | The integer remainder with the sign of `Y`. |
| `X ** Y` | A real power; a negative `X` needs an integer `Y`. |
| `X ^ Y` | An exact integer for two integers and `Y >= 0`, so `0 ^ 0` is `1`; a real when either is a real. |
| `X /\ Y`, `X \/ Y`, `X xor Y`, `\X` | Bitwise and, or, exclusive or and complement of integers. |
| `X << Y`, `X >> Y` | Integer shifts; `>>` keeps the sign. |

With `-7` and `3`, `//`, `div`, `rem` and `mod` give `-2`, `-3`, `-1` and
`2`. For an integer `^` with a negative exponent, the bases `1` and `-1` give
integers; the base `0` is an error, and so is any other integer base, with
an error that asks for a real base, as ISO Corrigendum 3 does. `2.0 ^ -1` is
`0.5`.

| Function | Value |
| --- | --- |
| `abs(X)` | The absolute value, of `X`'s type. |
| `sign(X)` | `-1`, `0` or `1`, of `X`'s type. |
| `min(X, Y)`, `max(X, Y)` | The smaller or larger operand, unchanged; the first when they are equal. |
| `sqrt(X)`, `exp(X)`, `log(X)` | Square root, exponential and natural logarithm, as reals. |
| `sin(X)`, `cos(X)`, `tan(X)`, `asin(X)`, `acos(X)`, `atan(X)` | Trigonometric functions of radians and their inverses. |
| `atan2(Y, X)` | The angle of the point (`X`, `Y`); two zero arguments are an error. |
| `float(X)` | `X` as a real. |
| `floor(X)`, `ceiling(X)`, `truncate(X)` | The integer below, above or toward zero from the real `X`. |
| `round(X)` | The integer nearest to the real `X`, halfway toward positive infinity: `round(-2.5)` is `-2`. |
| `float_integer_part(X)`, `float_fractional_part(X)` | The real `X`'s integral part, truncated, and the rest. |
| `gcd(X, Y)` | The nonnegative greatest common divisor of two integers. |
| `pi`, `e` | The binary64 values of π and e. |

As ISO requires, `//`, `div`, `rem`, `mod` and the bit operations need
integers, and `floor`, `ceiling`, `round`, `truncate`, `float_integer_part`
and `float_fractional_part` need a real: write `round(float(3))`, since
`round(3)` is an error. Evaluation is an error for:

- an unbound variable that no later goal of its clause binds
  ([Section 5.1](#51-binding-modes));
- a term that is not a number;
- a function that the tables do not list;
- a division by zero;
- a result that is not a finite real;
- a nonzero power that underflows to zero.

Transcendental functions can differ in the last bit between hosts' math
libraries, as
[LS-SPEC Section 13](https://eyereasoner.github.io/eyemind/LS-SPEC#13-conformance)
allows.

## 8. Negation

**Negation as failure.** Evaluate `\+ Goals` only after the relations
that can derive `Goals` are complete. If `Goals` has a solution, the
negation fails. Otherwise it succeeds. Neither outcome binds variables.

`Goals` may be a single goal, a conjunction, a disjunction, a nested
negation or an aggregate. A negated witness is an error. The parser
reads `\+ X = Y` as `\+ (X = Y)`.

Variables shared with the rest of the clause MUST be bound when the
negation runs. Each remaining variable ranges over any value, as `_` does.

`forall(Condition, Action)` is `\+ (Condition, \+ Action)`: it succeeds when
every solution of `Condition` meets `Action`. For example,
`all_daughters(X) :- parent(X, _), forall(parent(X, C), \+ male(C)).`

The compiled rules MUST let LS stratify each negation, so that it reads
completed relations
([LS-SPEC Section 6.1](https://eyereasoner.github.io/eyemind/LS-SPEC#61-dependencies-and-stratification));
[Section 12](#12-compilation-to-ls) handles the dependencies demands
introduce.

## 9. Aggregates

```prolog
?- aggregate_all(count, mortal(Person), Count).
?- aggregate_all(sum(Value), score(Person, Value), Total).
?- aggregate_all(min(Value), score(Person, Value), Minimum).
?- aggregate_all(max(Value), score(Person, Value), Maximum).
?- aggregate_all(list(Person - Value), score(Person, Value), Results).
```

**Input.** In `aggregate_all(Template, Producer, Result)`, `Producer` is
a single goal or a parenthesized conjunction. Evaluation waits for all
relations that derive its solutions to complete.

**Grouping.** The variables bound before the aggregate form the group.
All other variables of `Producer` are local to it. Their bindings do not
escape to the head or to later goals.

**Multiplicity.** Count each distinct tuple of local variables once.
Two tuples that yield the same template value contribute separately.
Two derivations of the same tuple contribute only once.

| Template | Result |
| --- | --- |
| `count` | The number of tuples. |
| `sum(V)` | The sum of the values of `V`; `0` when there are none. |
| `min(V)`, `max(V)` | The least or greatest value of `V`; fails when there are none. |
| `list(T)` | The list of the instances of `T`, one per tuple. An empty producer gives `[]`. |

**Evaluation.** The producer MUST bind every template variable outside
the group. For each group, the processor performs the following steps.

1. Order the local variables by first occurrence, scanning the template
   first and the producer second.
2. Form the distinct tuples of their values in that variable order.
3. Visit the tuples in [LS standard order](https://eyereasoner.github.io/eyemind/LS-SPEC#24-standard-order).
   This determines list order, addition order for `sum`, and which of
   two numerically equal values of different kinds `min` or `max` keeps.
4. Compute the result according to the table. If the aggregate succeeds,
   unify the value with `Result`.

For example, with `score(b, 1)`, `score(a, 2)` and `score(c, 1)`,
`aggregate_all(list(Value), score(Person, Value), Results)` binds `Results`
to `[1, 1, 2]`: the two instances of `1` come from different tuples.

In a range-restricted rule, only the goals before the aggregate form its
group, even when a call binds the rule's head:
`total(X, N) :- aggregate_all(count, p(X), N), q(X).` counts every `p` fact,
whatever `total(a, N)` asks. A rule that is not range-restricted can group by
the bindings its calls supply.

### 9.1 findall, bagof and setof

`findall(Template, Producer, List)` is
`aggregate_all(list(Template), Producer, List)`, so its list follows the LS
standard order of the tuples, not ISO Prolog's search order.

`bagof(Template, Producer, List)` groups the solutions by the producer's free
variables: those neither in `Template` nor hidden with `^`, as in
`bagof(C, P^parent(P, C), L)`. It binds the free variables to each group in
turn, and `List` to that group's instances of `Template`, ordered as by
`findall/3`. It fails when there is no solution. `setof/3` is `bagof/3` with
its list sorted and its duplicates removed.

```prolog
parent(tom, bob). parent(tom, liz). parent(bob, ann).

?- setof(C, parent(P, C), L).
```

```text
% Answer 1
answer(1, [
    binding("P", tom),
    binding("L", [bob, liz])
]).
answer(1, [
    binding("P", bob),
    binding("L", [ann])
]).
```

## 10. Witnesses

```prolog
ticket(Person, Ticket) :- registered(Person), fresh(Ticket).
```

**Placement.** `fresh(W)` is the last goal of a rule. The named variable
`W` occurs in the head and in no earlier goal. The body MUST bind all
other head variables.

**Allocation.** For each binding of the other head variables, check
whether a known fact already matches the head for some value of `W`.
If so, create no witness. Otherwise bind `W` to one new witness. A
witness is distinct from every atom, number and string.

**Representation.** The processor uses the LS [Skolem term](https://eyereasoner.github.io/eyemind/LS-SPEC#82-forward-evaluation-and-witnesses)
`skolem(Rule, 'W', [Values])`. Its arguments identify the compiled rule
by number, the variable by name and the other head variables by value.
Answers use the same representation.

## 11. Requests

| Request | Effect |
| --- | --- |
| `?- Goals.` | A query: its distinct answers. |
| `?- check(Goals).` | A goal check: whether `Goals` has a solution. |
| `?- why(Goals).` | A query, as `?- Goals.` |
| `?- why.`, `?- check.` | Markers accepted after a query. They produce no output records. |

**Numbering.** Assign consecutive numbers starting at 1 to queries and
goal checks in program order. A bare `why` or `check` without a preceding
query is an error.

**Initial state.** Each request starts with no variable bindings.
Unification can link two unbound variables. The goal `X \= a` fails
while `X` is unbound.

**Waiting.** Arithmetic and negation wait for their required bindings
within the clause ([Section 5.1](#51-binding-modes)). If no goal in the
clause supplies those bindings, evaluation raises an error.

**Proof coverage.** A proof of the run covers every request. In eyemind,
`--proof` and `--prove-and-check` request such a proof.

### 11.1 Output

The output of a run is a Prolog document with one group of records per query
or goal check, in order, separated by an empty line:

| Heading | Records |
| --- | --- |
| `% Answer N` | The answers of query `N`, or `no_answer(N).` |
| `% Goal check N` | `check_result(N, true).` or `check_result(N, false).` |

**Answer records.** Select the representation for the entire query.

1. If every goal is an ordinary call and no goal contains `_`, write
   each distinct ground instance of each goal as a fact. For a
   conjunction, process the goals in order.
2. Otherwise, write `answer(N, [binding("Name", Value), ...])`. List
   variables in order of first occurrence. Omit names beginning with
   `_` and variables local to an aggregate producer.

Every value written MUST be ground. An unbound variable in a value to
be written is an error. Records follow search order. That order has no
semantic significance.

A program without requests writes each fact its rules derive for a user
predicate, one per line, without a heading.

A term is written so that Prolog reads it back:

- an atom bare when it is a name, and quoted otherwise;
- a string in double quotes;
- an integer in decimal;
- a real with the shortest digits that give it back, and always with a
  fraction or an exponent (`2.5`, `15.0`, `1e21`, `4.8e-5`);
- a compound in functional notation (`'+'(1, 2)`);
- a list in brackets.

Inside quotes, a line feed, carriage return, tab, backslash and the quote are
escaped, and other control characters are written `\uXXXX`. A record that
fits in 88 columns takes one line. A longer record puts each argument on its
own line, indented by four spaces; the argument of a one-argument compound
stays beside it, and the items of a list of atoms, numbers and strings fill
lines. The bindings of an answer are always one per line:

```text
% Answer 4
answer(4, [
    binding("M", 7),
    binding("Who", ada)
]).
```

eyemind writes this document by default and with `--to pl`; `--to eyemind`
writes the answers of the compiled program.

## 12. Compilation to LS

The extensions are first lowered to clauses of the subset:

- A disjunction becomes a call of a helper predicate `$pl:or:N`, with one
  clause per branch, over the variables it shares with the rest of its
  clause.
- A negation of anything but one call or built-in test negates a helper
  `$pl:not:N`, and `forall(C, A)` negates `$pl:forall:N`, whose body is
  `C, \+ A`.
- `findall/3` becomes an aggregate, and `bagof/3` and `setof/3` an aggregate
  after a helper `$pl:group:N` that gives each group of their free variables.
- A grammar rule becomes a clause with two more arguments, and `phrase/2`
  and `phrase/3` become its body over the list.
- The library's clauses join the program's for the library predicates it
  calls and does not define, and run only for the calls that need them; its
  atom, length, sorting and `succ/2` predicates compile to helpers of their
  own.

**Clause mapping.** Translate a fact to `fact` and an ordinary forward
rule to `implies`. By default, translate a demand-driven rule to
`implied_by`. Append a goal that raises an error if the answer is not
ground. A forward rule calling this predicate uses the same backward
search.

**Recursive demand.** For a demand-driven predicate on a call cycle,
use the magic-set transformation. Forward rules guarded by demand
facts answer each call once, as a table would.

1. Mark each argument `b` if preceding goals bind it and `f` otherwise.
   The sequence of marks is the call’s *adornment*.
2. From the preceding goals, derive the demand fact
   `'$pl:call:NAME/ARITY:ADORNMENT'(Bound...)`.
3. For that adornment, compile each demand-driven rule of the predicate
   to a forward rule whose first goal is the demand.

The demand for `fibonacci(N, F)` with `N` bound is
`struct('$pl:call:fibonacci/2:bf', N)`.

A demand-driven predicate whose demand-driven rules call such a predicate
compiles the same way, each rule split into a chain with one link for each
later goal that facts answer. A link concludes a supplementary
fact `'$pl:sup:K:I'(...)` of the variables bound so far that later goals or
the head need, and the next link joins it with that goal. These supplementary
facts also supply the demands of the rule's calls, and let forward evaluation
join new matches to partial bindings.

A negation or an aggregate can sit on a cycle of LS dependencies when the
demand of its call depends on it, even though Prolog decides it once the
call is complete. It then gets its own copy, named `$pl:ctxN:NAME` with its
own demands, of the predicates it reaches that demand facts or forward rules
answer. When even the copy is on a cycle, as when a recursive rule negates a
call whose demand its own recursion derives, the copy's gated predicates are
searched instead, without tables; a search that meets a cycle of calls then
continues until a resource bound stops it.

A query `N` compiles to a backward rule for `'$pl:answer'(N, [V1, ...])` and
the statement `query('$pl:answer'(N, [V1, ...]))`, where `V1, ...` are the
query's variables outside the producers of its aggregates. A goal check
compiles to `'$pl:check'(N)`, solved once. A rule with `fresh/1` compiles to
a forward rule whose head-only variable gets the witness. That rule is
`restricted`
([LS-SPEC Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses))
when another clause defines the same predicate or companion RDF supplies
facts for `rdf/4`; a proof then certifies its firings through the rounds
that made them
([LS-SPEC Section 11.3](https://eyereasoner.github.io/eyemind/LS-SPEC#113-answering-calls)).

`\+ G` compiles to `not(G)`. An aggregate compiles to `findall_sorted` over
the tuples of the producer's own variables, renamed apart, with helpers that
keep the distinct tuples and compute the result. An arithmetic expression
compiles to an LS expression where the two languages agree, so `X + Y`
becomes `add(X, Y)`; helper rules first compute the other cases: an operator
whose types ISO checks, a variable (which can be bound to an expression), and
any other term. A string is the compound `'$string'(Text)`.

A predicate whose name and arity belong to LS, such as `call/1` or
`compare/3`, is renamed with a leading `$`, and so is a compound named
`implies/2`, `implied_by/2`, `forward/2` or `backward/2`; output writes the
Prolog names. Helper names begin with `$pl:`, and the helpers follow the
program's clauses. eyemind's `--program` writes the compiled program as a
standalone LS script.

Proofs and check reports are `.js` documents of the compiled program and
check against it, as for every input compiled to LS; eyemind's `--proof`,
`--check-proof` and `--prove-and-check` work on `.pl` inputs. A checked proof
establishes the answers under the compiled rules; whether those rules mean
what the Prolog text says depends on the compiler and its tests.

## 13. Not supported

**Rejected syntax.** The reader reports an error for cut, if-then-else,
operator declarations, directives other than `table`, variables in goal
position, and grammar rules with pushback or `call//N`.

**Ordinary predicates.** The following have no built-in semantics.
Calls use only clauses supplied by the program.

- Meta-calls and control — `call/N`, `once/1`, `maplist/N`.
- Variable tests and constraints — `var/1`, `nonvar/1`, `dif/2`.
- Program updates — `assert/1`, `retract/1`.
- I/O, streams, exceptions (including `catch/3`), flags and modules.

## 14. Conformance

A conforming processor satisfies all three requirements.

1. **Acceptance.** It MUST accept documents defined by Sections
   [2](#2-documents)–[11](#11-requests).
2. **Rejection.** It MUST report an error for constructs rejected by
   those sections or [Section 13](#13-not-supported).
3. **Results.** It MUST produce the answers defined by Sections
   [5](#5-clauses-and-goals)–[11](#11-requests) in the format specified
   by [Section 11.1](#111-output).

[Section 12](#12-compilation-to-ls) is normative for what a proof can
establish. Helper names and the numbering of compiled clauses are
implementation-defined. A proof cites the clauses of the compiled program it
was made from, so it checks on another processor only when both compile the
same program. Resource bounds are implementation-defined, as
[LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)
says. Float results of transcendental functions MAY differ in the last place,
as [Section 7](#7-arithmetic) allows.

The [Prolog conformance suite](https://eyereasoner.github.io/eyemind/pl-conformance/)
has cases for Sections [2](#2-documents)–[13](#13-not-supported). Run them with
`node pl-conformance/run.js` or in the
[Prolog browser runner](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).
Passing it is evidence of conformance, not a replacement for these
requirements; where a case or an implementation disagrees with this
specification, the specification governs.

## 15. Security

**Input handling.** A processor MUST treat the document as data and
execute no part of it as host code.

**Resource limits.** Demand-driven search and witness generation can
produce unbounded computations ([Section 5.2](#52-evaluation)). A
deployment that accepts untrusted programs SHOULD limit input size,
[reasoning work](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds),
elapsed time and memory.

**Proof scope.** The guarantees of a checked proof are limited to those
defined in [Section 12](#12-compilation-to-ls).

## Appendix A. Example

```prolog
human(socrates).
mortal(Person) :- human(Person).

?- mortal(Who).
?- why.
?- check(mortal(socrates)).
```

```text
% Answer 1
mortal(socrates).

% Goal check 2
check_result(2, true).
```

The query asks who is mortal, and the goal check asks whether Socrates is.
`?- why.` is a marker after a query ([Section 11](#11-requests)). eyemind's
`--proof` makes a proof of the run, which checks against the compiled
program.
