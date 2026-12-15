# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Prolog specification

```text
Title:      Prolog Input with Set Semantics
Version:    eyemind 0.10.11
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

This document specifies the pure subset of Prolog that eyemind reads from
`.pl` files: its syntax, its meaning under set semantics, its compilation to
Logic Script (LS), and the document that reports its answers. eyemind is an
implementation of this specification.

Related specifications: [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)

## Table of Contents

- [1. Scope and Conventions](#1-scope-and-conventions)
  - [1.1 Scope](#11-scope)
  - [1.2 Requirements and notation](#12-requirements-and-notation)
  - [1.3 Terminology](#13-terminology)
- [2. Documents](#2-documents)
- [3. Syntax](#3-syntax)
  - [3.1 Layout and comments](#31-layout-and-comments)
  - [3.2 Names, variables and quotes](#32-names-variables-and-quotes)
  - [3.3 Operators](#33-operators)
- [4. Terms](#4-terms)
- [5. Clauses and Goals](#5-clauses-and-goals)
  - [5.1 Binding modes](#51-binding-modes)
  - [5.2 Evaluation](#52-evaluation)
  - [5.3 Grammar rules](#53-grammar-rules)
- [6. Built-in Predicates](#6-built-in-predicates)
  - [6.1 Library predicates](#61-library-predicates)
- [7. Arithmetic](#7-arithmetic)
- [8. Negation](#8-negation)
- [9. Aggregates](#9-aggregates)
  - [9.1 findall, bagof and setof](#91-findall-bagof-and-setof)
- [10. Witnesses](#10-witnesses)
- [11. Requests](#11-requests)
  - [11.1 Output](#111-output)
- [12. Compilation to LS](#12-compilation-to-ls)
- [13. Not Supported](#13-not-supported)
- [14. Conformance](#14-conformance)
- [15. Security](#15-security)
- [Appendix A. Example](#appendix-a-example)

---

## 1. Scope and Conventions

### 1.1 Scope

This specification defines the Prolog texts a processor accepts, the meaning
of their facts, rules and requests, their compilation to an LS program, and
the document that reports their answers. The subset has facts and rules over
structural terms and lists, disjunction, exact arithmetic, stratified
negation, aggregates with `findall/3`, `bagof/3` and `setof/3`, grammar rules,
a library of list and atom predicates, fresh witnesses, and requests that ask
queries and check goals. Each of these keeps set semantics: no answer depends
on the order of clauses or on the order in which a search finds solutions.

[ISO/IEC 13211-1:1995](https://www.iso.org/standard/21413.html), with
Technical Corrigenda 1:2007, 2:2012 and 3:2017, defines the notation and the
operations that this subset shares with ISO Prolog. Evaluation differs from
ISO Prolog. Relations are sets of ground facts, and
[Section 5.2](#52-evaluation) defines how rules run. Where this specification
and ISO differ, this specification governs. The compiled program, its proofs
and their checking follow the
[LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC). A Logical
English document can include a `.pl` file as a Prolog resource.
[LE-SPEC Section 2](https://eyereasoner.github.io/eyemind/LE-SPEC#2-documents)
says how it reads such a resource's clauses with Sections
[3](#3-syntax)–[9](#9-aggregates) of this specification.

Command-line options, exit codes, library APIs and browser interfaces are
outside this specification. Where the text names an eyemind option, such as
`--proof`, that reference is informative.

### 1.2 Requirements and notation

The uppercase requirement terms follow [BCP 14](https://www.rfc-editor.org/info/bcp14)
(RFC 2119 and RFC 8174). This applies to MUST, MUST NOT, REQUIRED, SHALL,
SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, NOT RECOMMENDED, MAY and OPTIONAL.

"Is an error" means that a conforming processor MUST reject the document, or
stop the run, and report the error without writing answers. The wording of
an error message is informative.

`Name/Arity` identifies a predicate by its name and number of arguments.
`Goal`, `Goals`, `T` and `E` stand for a goal, a conjunction of goals, a term
and an arithmetic expression. Code blocks marked `prolog` show source text
and blocks marked `text` show output.

### 1.3 Terminology

- **Statement**: a fact, unit clause, rule, request or directive, ended by a
  full stop ([Section 2](#2-documents)).
- **Ordinary predicate**: a predicate that is not built in. Its clauses are
  the ones the program gives it, and it can have none
  ([Section 5](#5-clauses-and-goals)).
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
  defines it. Exceeding a resource bound is an error.

## 2. Documents

A document is UTF-8 text of statements, each ended by a full stop that is
followed by layout, a comment or the end of the text:

| Statement | Form |
| --- | --- |
| Fact | `Head.` with a ground head |
| Unit clause | `Head.` with a variable in its head |
| Rule | `Head :- Goal1, ..., GoalN.` |
| Grammar rule | `Head --> Body.` ([Section 5.3](#53-grammar-rules)) |
| Request | `?- Goals.`, `?- why.`, `?- why(Goals).`, `?- check.`, `?- check(Goals).` |
| Directive | `:- table Name/Arity, ... .` |

The whole input is read before anything runs, so a request can use facts and
rules that come after it. Several `.pl` files are read as one program, in the
order given, and their table directives are joined. The `table` directive
takes predicate names and nonnegative arities. Wherever the directive
appears, it makes the ordinary rules of those predicates
[demand-driven](#52-evaluation). Facts, and rules with `fresh/1`, remain
available to forward reasoning. A declared predicate may have no clauses. Any
other directive, such as `:- dynamic p/1.`, is an error.

When RDF data is given with the program, each quad states one fact
`rdf(S, P, O, G)`, as for an LS program. An IRI is `iri('...')`, a literal is
`literal(Lexical, datatype(IRI))` or `literal(Lexical, lang(Tag))`, an
`xsd:integer` is an integer, and the default graph is `default_graph`. With
eyemind's `--stream-messages`, each RDF message supplies its own facts for a
separate run. A whole RDF Message Log, without it, is replayed in the default
graph: its envelopes, and each payload that an envelope's `payload` links,
with a `triple` triple term, `triple(S, P, O)`, for each triple of its
message. A Prolog run takes only `.pl` sources and RDF data as direct
inputs, and the RDF logic profiles are unavailable.

## 3. Syntax

### 3.1 Layout and comments

Whitespace separates tokens. `%` starts a comment that runs to the end of the
line. `/*` starts one that runs to the first `*/` and does not nest. A block
comment that is not closed is an error. Comment markers inside quotes are
text.

### 3.2 Names, variables and quotes

| Token | Form |
| --- | --- |
| Name | A lowercase ASCII letter, then ASCII letters, digits and `_`: `socrates`, `rule_1` |
| Quoted atom | `'...'`, with `''` for a quote inside: `'red-fox'`, `'Élodie'` |
| Variable | An uppercase ASCII letter or `_`, then ASCII letters, digits and `_` |
| String | `"..."`, with `""` for a double quote inside |
| Integer | Decimal digits: `0`, `42`, `123456789012345678901234567890` |
| Real | Digits with a fraction, an exponent or both: `2.5`, `1.0e-3`, `1e21` |

Unquoted names and variables are ASCII. A name with other characters is
quoted. A quoted atom that could be written without quotes is the same atom,
as in `socrates` and `'socrates'`. Each occurrence of the anonymous variable
`_` is a new variable. Other variables that begin with `_` are ordinary and
are shared within their statement. [Binding records](#111-output) omit these
names.

Inside quotes, `\n`, `\r`, `\t`, `\b`, `\f`, `\\`, `\'` and `\"` escape a
line feed, carriage return, tab, backspace, form feed, backslash and the two
quotes. `\uXXXX` and `\UXXXXXXXX` escape the character with that hexadecimal
code. A `\u` high surrogate MUST be followed by a `\u` low surrogate, and the
pair is one character. Any other escape is an error.

A real needs digits on both sides of its decimal point, so `1.` ends a
statement and `.5` is not a number. An exponent needs digits. A sign is not
part of a number token. A minus written before a number makes a negative
number, as in `-3` and `- 3`. Numbers in other bases, `0'c` character codes
and digit groups such as `1_000` are errors.

### 3.3 Operators

The operators are fixed, after ISO 6.3.4.4. This table lists them from the
loosest binding to the tightest:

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
operator, and an operand in a `y` position can also have the same priority.

The arguments of a compound and the items of a list are terms of priority 999
at most, and parentheses group any term. A negative number is a term of
priority 0, so `2 ** -2` is read, and `-2^2` is `-(2^2)`, which is -4. Both
operands of `**`, and the left operand of `^`, bind tighter than 200, so
`2 ** 3 ** 2` and `2 ** 3 ^ 2` are errors and `2 ^ 3 ** 2` is
`2 ^ (3 ** 2)`.

A name directly followed by `(`, without layout, starts a compound:
`point(2, 3)`, `'+'(1, 2)`, `-(3)`. `xor`, `is`, `div`, `rem` and `mod` are
names that act as infix operators.

The operators of priority 700, `\+`, `;`, `->`, `:-`, `-->` and `?-`, and
curly terms `{...}`, build goals, not data:
`p(X = Y)` is an error, while `p('='(X, Y))` is the term. The arithmetic
operators build ordinary compounds: `p(1 + 2)` has the argument `'+'(1, 2)`,
which is evaluated only where arithmetic is.

Cut `!`, if-then-else and operator declarations are not supported, and using
them is an error. `->` is read only to report if-then-else, and a curly term
is a goal only in the body of a grammar rule.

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
as in ISO, and `'[]'` is the same term. A non-empty list is the compound
`'.'(Head, Tail)`, and its tail MUST be a list or a variable. `[a | b]` is an
error, and so is an answer that would contain such a list. `-0.0` is read as
`0.0`.

Unification is syntactic and checks for cycles, so `X = f(X)` fails. It
never evaluates arithmetic or converts between numbers.

A predicate name, or the name of a compound, MUST NOT begin with `$`. Such
names are reserved for the compiled program
([Section 12](#12-compilation-to-ls)).

## 5. Clauses and Goals

A fact's head is ground. A head with a variable makes a unit clause, which is
a rule with an empty body. A rule body is goals joined by `,`, which
parentheses can group, and groups are flattened. A head is an atom or a
compound. It MUST NOT be a variable, a number or a built-in predicate, and
the names `aggregate_all`, `fresh`, `why` and `check` cannot be defined at
any arity. Every other predicate is ordinary and has no clauses until the
program gives it some. So `?- call(true).` has no answers unless the program
defines `call/1`, and `fail` is an ordinary predicate too.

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

A variable's scope is its statement. A variable is not a goal, and `call/N`
is not supported.

### 5.1 Binding modes

A sequence of goals is read from left to right. The compiler uses the binding
requirements below to select forward rules and to plan demand-driven calls.
In a demand-driven rule ([Section 5.2](#52-evaluation)), arithmetic (`is` and the comparisons
`<`, `=<`, `>`, `>=`, `=:=` and `=\=`) and negation (`\+`) **wait** for
their needs: when the goals before them, with the bindings of the call, do
not meet them, they are set aside, tried again after each later goal of the
clause, and run as soon as their needs are met, as
[LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search) lets a goal wait. A goal that still waits at
the end of its clause does not meet its needs. Any other goal MUST have its
needs met where it is written.
This is a conservative static analysis. For example, `X = Y` can link two
unbound variables at run time, but the analysis treats that goal as binding
both only after one of them is bound.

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

A range-restricted rule normally runs forward and derives every fact it can,
whether or not a request asks for it. Three kinds of rule are
**demand-driven**: unit clauses with variables, the ordinary rules of
predicates named in a `table` directive, and rules that need bindings from
their caller. Rules with `fresh/1` always run forward. A demand-driven rule is
used only for the calls that need it, with the bindings those calls supply.
Every answer it gives MUST be ground, so an answer that leaves a variable of
its head unbound is an error.

Each ground fact and each distinct query answer counts once, however many
derivations produce it. Goals run in source order, except that arithmetic
and negation wait for their needs ([Section 5.1](#51-binding-modes)), and the order of answers
in the output reflects the search. Clause order can decide whether a search
completes or reaches a resource bound. For example,
`:- table p/1. p(X) :- p(f(X)). ?- p(a).` demands `p(a)`, `p(f(a))` and ever
deeper calls until a bound stops the run with an error.

A disjunction `(Goals1 ; Goals2)` has the solutions of each branch, and
nested disjunctions have those of every branch. Its variables that the rest of
its clause also uses are passed to it and returned from it, so every answer
MUST bind them, as an answer of a demand-driven rule does: a branch that
leaves such a variable unbound is an error when it answers. In a request, every
variable of a disjunction is an answer variable.

### 5.3 Grammar rules

A grammar rule `Head --> Body.` is a clause over a difference list, as in
ISO Prolog's DCGs. Its head gets two more arguments, the list it starts from
and the list that remains, and its body passes them on from left to right:

| Body | Meaning |
| --- | --- |
| `[]` | Consumes nothing |
| `[T1, ..., Tn]` | Consumes `T1`, ..., `Tn` |
| `p(A1, ..., Ak)` or `p` | Calls `p(A1, ..., Ak, S0, S)`, a grammar rule or any predicate with those arguments |
| `B1, B2` | `B1`, then `B2` on what remains |
| `(B1 ; B2)` | `B1` or `B2` |
| `\+ B` | Consumes nothing, when `B` cannot be read here |
| `{ Goals }` | Runs `Goals` and consumes nothing |

A grammar rule is demand-driven, like the rules of
[Section 5.2](#52-evaluation) that need bindings from their caller: it reads
the list its call gives it, even when its body would bind its head from no
bindings.

`phrase(Body, List)` holds when `Body` reads all of `List`, and
`phrase(Body, List, Rest)` when it reads `List` up to `Rest`. A string is not
a terminal, since strings and lists are distinct terms here: write `[h, i]`.
Pushback, `call//N` and a variable as a grammar body are errors.

```prolog
greeting --> [hello], name.
name --> [world].
name --> [prolog].

?- phrase(greeting, [hello, prolog]).
```

## 6. Built-in Predicates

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
of the same names. When `number_chars/2` reads a character list, it also skips
leading spaces, tabs, carriage returns and line feeds. `string_codes/2` takes
a string or a list of code points. `string_concat/3` takes two input strings,
`string_length/2` one, and `contains_text/2` two. Any other argument is an
error.

### 6.1 Library predicates

A program can call the library predicates below without defining them.
A program that defines a predicate of the same name and arity uses its own
definition instead, and the library's is not added. Each library predicate is
pure: it has the same answers in any order, and a proof checks its answers
like those of the program's own rules.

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
as aggregates do, and its list MUST be ground. As [Section 5.1](#51-binding-modes)
says of the other goals, the library predicates need some arguments bound:
`length/2` its list or its length, `between/3` and `numlist/3` their bounds,
`succ/2` one argument, `sub_atom/5`, `atom_length/2` and the case conversions
their atom, `atom_number/2`, `number_codes/2` and `char_code/2` one argument,
and the sorts their list. The list predicates need `append/3` both lists or
the whole, `member/2`, `select/3` and the `nth` predicates their list,
`subtract/3` both lists, and the others their first argument. The binding
analysis of [Section 5.1](#51-binding-modes) uses these needs, so a rule such
as `queens(N, Q) :- numlist(1, N, Rows), ...` is demand-driven and answers
calls that bind `N`. A list predicate called with too little bound, such as
`append(X, Y, Z)`, has infinitely many answers and stops at a resource bound
with an error.

## 7. Arithmetic

An integer is exact and unbounded, and a real is a finite binary64 value. An
expression is evaluated only by `is/2`, by the numeric comparisons and by the
`sum`, `min` and `max` aggregates. Elsewhere `1 + 2` is a compound. A variable
in an expression can be bound to a number or to an expression, and that
expression is evaluated too.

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
integers and the base `0` is an error. Any other integer base is also an
error, which asks for a real base, as ISO Corrigendum 3 does. `2.0 ^ -1` is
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
and `float_fractional_part` need a real. So `round(3)` is an error, and
`round(float(3))` is the way to write it. Evaluation is an error for:

- an unbound variable that no later goal of its clause binds
  ([Section 5.1](#51-binding-modes));
- a term that is not a number;
- a function that the tables do not list;
- a division by zero;
- a result that is not a finite real;
- a nonzero power that underflows to zero.

A host's math library can give a different last bit for the transcendental
functions, as
[LS-SPEC Section 13](https://eyereasoner.github.io/eyemind/LS-SPEC#13-conformance)
allows.

## 8. Negation

`\+ Goals` succeeds when `Goals` has no solution, once everything that derives
it is complete, and it binds nothing. `Goals` can be one goal, a conjunction,
a disjunction, another negation or an aggregate. Its variables that the rest
of its clause also uses MUST be bound when it runs; its other variables stand
for any value, as `_` does. A negated witness is an error. `\+ X = Y` is
`\+ (X = Y)`.

`forall(Condition, Action)` succeeds when every solution of `Condition`
meets `Action`: it is `\+ (Condition, \+ Action)`. For example,
`all_daughters(X) :- parent(X, _), forall(parent(X, C), \+ male(C)).`

The compiled rules MUST allow LS to stratify each negation, so that it reads
completed relations
([LS-SPEC Section 6.1](https://eyereasoner.github.io/eyemind/LS-SPEC#61-dependencies-and-stratification)).
[Section 12](#12-compilation-to-ls) says how the compiler handles the
dependencies that demands introduce.

## 9. Aggregates

```prolog
?- aggregate_all(count, mortal(Person), Count).
?- aggregate_all(sum(Value), score(Person, Value), Total).
?- aggregate_all(min(Value), score(Person, Value), Minimum).
?- aggregate_all(max(Value), score(Person, Value), Maximum).
?- aggregate_all(list(Person - Value), score(Person, Value), Results).
```

`aggregate_all(Template, Producer, Result)` collects the solutions of
`Producer` once everything that derives them is complete. The producer is one
goal or a parenthesized conjunction. The variables bound before the
aggregate form its group. The producer's other variables are its own, and no
later goal or head sees their bindings. The solutions are the distinct tuples
of the producer's own variables. Repeated facts and other derivations of the
same tuple add nothing, but equal template values from distinct tuples count
separately.

| Template | Result |
| --- | --- |
| `count` | The number of tuples. |
| `sum(V)` | The sum of the values of `V`; `0` when there are none. |
| `min(V)`, `max(V)` | The least or greatest value of `V`; fails when there are none. |
| `list(T)` | The list of the instances of `T`, one per tuple. An empty producer gives `[]`. |

The producer MUST bind every variable of the template outside the group. A
tuple lists the producer's own variables in order of first occurrence, first
in the template and then in the producer. The collected tuples are visited
in the
[LS standard order](https://eyereasoner.github.io/eyemind/LS-SPEC#24-standard-order).
This order determines the list, the order in which `sum` adds, and which
value `min` or `max` keeps among numerically equal values of different
kinds. The final value is unified with `Result` after collection.

For example, with `score(b, 1)`, `score(a, 2)` and `score(c, 1)`,
`aggregate_all(list(Value), score(Person, Value), Results)` binds `Results`
to `[1, 1, 2]`. The two instances of `1` come from different tuples.

In a range-restricted rule, only the goals before the aggregate form its
group, even when a call binds the rule's head. For example,
`total(X, N) :- aggregate_all(count, p(X), N), q(X).` counts every `p` fact,
whatever `total(a, N)` asks. A rule that is not range-restricted can group by
the bindings its calls supply.

### 9.1 findall, bagof and setof

`findall(Template, Producer, List)` is
`aggregate_all(list(Template), Producer, List)`: `List` has the instances of
`Template`, one per distinct tuple of the producer's own variables, in the
LS standard order of those tuples, and is `[]` when there are none. ISO Prolog
lists them in the order its search finds them; set semantics gives that order
no meaning.

`bagof(Template, Producer, List)` groups the solutions by the producer's free
variables: those not in `Template` and not hidden with `^`, as in
`bagof(C, P^parent(P, C), L)`. It binds the free variables to each group in
turn, and `List` to that group's instances of `Template`, in the same order as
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

`fresh(W)`, as the last goal of a rule, binds the named variable `W` to a new
value. The variable occurs in the head, and no preceding goal can mention it.
The value is a witness, distinct from every atom, number and string. The
rule's body MUST bind every other variable of its head. The rule makes one
witness for each binding of the other variables of its head, and none when a
known fact already fits its head with some value for `W`. A witness is LS's
Skolem term
([LS-SPEC Section 8.2](https://eyereasoner.github.io/eyemind/LS-SPEC#82-forward-evaluation-and-witnesses)),
`skolem(Rule, 'W', [Values])`. It is built from the number of its compiled
rule, the variable's name and the values of the head's other variables, and
answers write it in that form.

## 11. Requests

| Request | Effect |
| --- | --- |
| `?- Goals.` | A query: its distinct answers. |
| `?- check(Goals).` | A goal check: whether `Goals` has a solution. |
| `?- why(Goals).` | A query, as `?- Goals.` |
| `?- why.`, `?- check.` | Markers accepted after a query. They produce no output records. |

Queries and goal checks are numbered together, from 1, in the order of the
program. A bare `why` or `check` with no query before it is an error. A
request is read with no variables bound. At run time, unification can link
two unbound variables, and `X \= a` fails while `X` is unbound. Arithmetic
expressions and negation wait within their clause for their input bindings
([Section 5.1](#51-binding-modes)), and are an error when no goal of the clause supplies them. A proof of the run
covers every request. eyemind makes one with `--proof`, and makes and checks
one with `--prove-and-check`.

### 11.1 Output

The output of a run is a Prolog document. It has one group of records per
query or goal check, in order, and the groups are separated by an empty line:

| Heading | Records |
| --- | --- |
| `% Answer N` | The answers of query `N`, or `no_answer(N).` |
| `% Goal check N` | `check_result(N, true).` or `check_result(N, false).` |

When every goal of a query is an ordinary call and no goal has `_`, each
distinct ground instance of each goal is written as a fact. For a
conjunction, this form writes each goal separately. Otherwise an answer is
`answer(N, [binding("Name", Value), ...])`, with the variables in order of
first occurrence. This form leaves out the variables that begin with `_` and
the variables that belong to the producer of an aggregate. Every value written
MUST be ground, so an answer that leaves a written variable unbound is an
error. Answers come in the order the search finds them, and that order has no
meaning.

A program without requests writes each fact that its rules derive for a user
predicate, one per line, without a heading.

A term is written so that Prolog reads it back:

- an atom bare when it is a name, and quoted otherwise;
- a string in double quotes;
- an integer in decimal;
- a real with the shortest digits that give it back, and always with a
  fraction or an exponent (`2.5`, `15.0`, `1e21`, `4.8e-5`);
- a compound in functional notation (`'+'(1, 2)`);
- a list in brackets.

Inside quotes, a line feed, carriage return, tab, backslash and the quote
are escaped, and other control characters are written `\uXXXX`. A record that
fits in 88 columns is written on one line. A longer record puts each argument
on its own line, indented by four spaces. The argument of a one-argument
compound stays beside it, and the items of a list of atoms, numbers and
strings fill lines. The bindings of an answer are always one per line:

```text
% Answer 4
answer(4, [
    binding("M", 7),
    binding("Who", ada)
]).
```

eyemind writes this document by default for a Prolog run, and with
`--to pl`. With `--to eyemind`, it writes the answers of the compiled program.

## 12. Compilation to LS

The extensions are lowered first, to clauses of the subset. A disjunction
becomes a call of a helper predicate `$pl:or:N` with one clause for each
branch, over the variables it shares with the rest of its clause. A negation
of anything but one call or built-in test negates a helper `$pl:not:N`, and
`forall(C, A)` negates `$pl:forall:N`, whose body is `C, \+ A`. `findall/3`
becomes an aggregate, and `bagof/3` and `setof/3` an aggregate after a helper
`$pl:group:N` that gives each group of their free variables. A grammar rule
becomes a clause with two more arguments, and `phrase/2` and `phrase/3`
become its body over the list. The library's clauses join the program's for
the library predicates it calls and does not define, and run only for the
calls that need them; its atom, length, sorting and `succ/2` predicates
compile to helpers of their own.

Each fact compiles to an LS `fact`, and each ordinary forward rule compiles
to `implies`. A demand-driven rule normally compiles to a backward rule
(`implied_by`), which a search answers. The rule ends with a goal that raises
an error when an answer is not ground. When a forward rule calls such a
predicate, that search answers the call.

A demand-driven predicate on a cycle of calls compiles instead to forward
rules gated by demand facts. This is the magic-set transformation, and it
answers each call once, as a table would. Each argument of a call is marked
`b` when the goals before the call bind it and `f` otherwise. These marks
form the call's adornment. From those goals, the call derives the demand fact
`'$pl:call:NAME/ARITY:ADORNMENT'(Bound...)`. For that pattern, each of the
predicate's demand-driven rules becomes a forward rule whose first goal is
the demand. The demand for `fibonacci(N, F)` with `N` bound is
`struct('$pl:call:fibonacci/2:bf', N)`.

A demand-driven predicate whose demand-driven rules call such a predicate
compiles the same way. Each of its rules is split into a chain of rules, with
one link for each later goal that facts answer. A link concludes a
supplementary fact, `'$pl:sup:K:I'(...)`, of the variables bound so far that
later goals or the head need, and the next link joins it with that goal. The
same supplementary facts supply the demands of the rule's calls. They also
let forward evaluation join new matches to partial bindings.

A negation or an aggregate can sit on a cycle of LS dependencies when the
demand of its call depends on that negation or aggregate, even though Prolog
decides it once the call is complete. Such a negation or aggregate gets its
own copy of the predicates it reaches that demand facts or forward rules
answer. The copy is named `$pl:ctxN:NAME` and has its own demands. When even
the copy is on a cycle, as when a recursive rule negates a call whose demand
its own recursion derives, the copy's gated predicates are searched instead,
without tables. A search that meets a cycle of calls then continues until a
resource bound stops it.

A query `N` compiles to a backward rule for `'$pl:answer'(N, [V1, ...])` and
the statement `query('$pl:answer'(N, [V1, ...]))`. `V1, ...` are the query's
variables outside the producers of its aggregates. A goal check compiles to
`'$pl:check'(N)`, solved once. A rule with `fresh/1` compiles to a forward
rule whose head-only variable gets the witness. That rule is `restricted`
([LS-SPEC Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses))
when another clause defines the same predicate or companion RDF supplies
facts for `rdf/4`, and a proof cannot certify its firings.

`\+ G` compiles to `not(G)`. An aggregate compiles to `findall_sorted` over
the tuples of the producer's own variables, renamed apart, with helpers that
keep the distinct tuples and compute the result. An arithmetic expression
compiles to an LS expression where the two languages give the same value, so
`X + Y` becomes `add(X, Y)`. Helper rules compute the remaining cases first:
an operator whose types ISO checks, a variable, which can be bound to an
expression, and any other term. A string is the compound `'$string'(Text)`.

A predicate whose name and arity belong to LS, such as `call/1` or
`compare/3`, is renamed with a leading `$`. So is a compound named
`implies/2`, `implied_by/2`, `forward/2` or `backward/2`. Output writes the
Prolog names. The helpers' names begin with `$pl:`, and the helpers follow
the program's clauses. eyemind's `--program` writes the compiled program as a
standalone LS script.

Proofs and check reports are `.js` documents of the compiled program, and they
check against it, as for every input that compiles to LS. eyemind's `--proof`,
`--check-proof` and `--prove-and-check` work on `.pl` inputs. A checked proof
establishes the answers under the compiled rules. Whether the program means
what the Prolog text says depends on the compiler and its tests.

## 13. Not Supported

The following Prolog features are outside this subset, because their
answers depend on the order of a search or they change the program while it
runs. The reader raises an error where it meets them: cut, if-then-else,
operator declarations, directives other than `table`, variables as goals,
and pushback and `call//N` in grammar rules. The names `call/N`, `once/1`,
`var/1`, `nonvar/1`, `assert/1`, `retract/1`, `dif/2`, `maplist/N`, I/O,
streams, exceptions, `catch/3`, flags and modules have no built-in meaning.
Each such name is an ordinary predicate without clauses unless the program
defines it.

## 14. Conformance

A conforming processor MUST accept the documents that Sections
[2](#2-documents)–[11](#11-requests) describe. It MUST raise an error for the
constructs that those sections and [Section 13](#13-not-supported) reject.
It MUST give the answers that Sections [5](#5-clauses-and-goals)–[11](#11-requests)
define, written as [Section 11.1](#111-output) specifies.

[Section 12](#12-compilation-to-ls) is normative for what a proof can
establish. The names of helper predicates and the numbering of compiled
clauses are implementation-defined. A proof cites the clauses of the compiled
program it was made from, so a proof checks on another processor only when
both compile the same program. Resource bounds are implementation-defined, as
[LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)
says. Float results of transcendental functions MAY differ in the last place,
as [Section 7](#7-arithmetic) allows.

The [Prolog conformance suite](https://eyereasoner.github.io/eyemind/pl-conformance/)
has cases for Sections [2](#2-documents)–[13](#13-not-supported). Run them with
`node pl-conformance/run.js` or in the
[Prolog browser runner](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).
Passing the suite is evidence of conformance and does not replace these
requirements. When a case or an implementation disagrees with this
specification, this specification governs.

## 15. Security

A processor MUST read a Prolog document as data. No part of the document is
executed as host code. Demand-driven searches and witnesses can make a run
unbounded, as the example in [Section 5.2](#52-evaluation) shows. A
deployment that accepts untrusted programs SHOULD therefore bound the size of
the input, the reasoning work of
[LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds),
the time and the memory. A checked proof establishes only what
[Section 12](#12-compilation-to-ls) says it establishes.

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
