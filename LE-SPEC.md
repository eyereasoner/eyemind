# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logical English (LE) specification

```text
Title:      Logical English Input for Logic Script
Version:    eyemind 0.9.86
```

This document specifies the Logical English (LE) that eyemind reads from
`.le` files, in twelve languages: its syntax, its meaning, its compilation to
Logic Script (LS), and the sentences that report its answers. eyemind is an
implementation of this specification.

Related specifications: [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)

## Table of Contents

- [1. Scope and Conventions](#1-scope-and-conventions)
  - [1.1 Scope](#11-scope)
  - [1.2 Requirements and notation](#12-requirements-and-notation)
  - [1.3 Terminology](#13-terminology)
- [2. Documents](#2-documents)
- [3. Templates](#3-templates)
- [4. Sentences](#4-sentences)
- [5. Facts and Rules](#5-facts-and-rules)
- [6. Functions](#6-functions)
- [7. Negation](#7-negation)
- [8. Embedded Prolog](#8-embedded-prolog)
- [9. Arithmetic, Comparisons and Built-in Templates](#9-arithmetic-comparisons-and-built-in-templates)
- [10. Scenarios, Queries and Expected Answers](#10-scenarios-queries-and-expected-answers)
- [11. Abduction](#11-abduction)
- [12. Flip Queries](#12-flip-queries)
- [13. RDF Data](#13-rdf-data)
  - [13.1 Quoted graphs](#131-quoted-graphs)
- [14. Compilation to LS](#14-compilation-to-ls)
- [15. Output](#15-output)
- [16. Explanations](#16-explanations)
- [17. Not Supported](#17-not-supported)
- [18. Languages](#18-languages)
  - [18.1 Sections and sentences](#181-sections-and-sentences)
  - [18.2 Rules and conditions](#182-rules-and-conditions)
  - [18.3 Articles, variables and values](#183-articles-variables-and-values)
  - [18.4 Values and conditions](#184-values-and-conditions)
  - [18.5 Collections](#185-collections)
  - [18.6 Built-in conditions](#186-built-in-conditions)
  - [18.7 Scenarios, assumptions and sources](#187-scenarios-assumptions-and-sources)
  - [18.8 Words in answers](#188-words-in-answers)
  - [18.9 German and Dutch clauses](#189-german-and-dutch-clauses)
  - [18.10 Swedish, Danish, Norwegian, Greek and Polish](#1810-swedish-danish-norwegian-greek-and-polish)
- [19. Conformance](#19-conformance)
- [20. Security](#20-security)
- [Appendix A. Logisch Nederlands](#appendix-a-logisch-nederlands)
  - [A.1 Een eerste document](#a1-een-eerste-document)
  - [A.2 Documenten en secties](#a2-documenten-en-secties)
  - [A.3 Sjablonen en waarden](#a3-sjablonen-en-waarden)
  - [A.4 Feiten, regels en voorwaarden](#a4-feiten-regels-en-voorwaarden)
  - [A.5 Rekenen, datums en lijsten](#a5-rekenen-datums-en-lijsten)
  - [A.6 Scenario’s en vragen](#a6-scenarios-en-vragen)
  - [A.7 RDF-gegevens](#a7-rdf-gegevens)
  - [A.8 Benoemde en geciteerde grafen](#a8-benoemde-en-geciteerde-grafen)
  - [A.9 Bronnen, aannames en wijzigingen](#a9-bronnen-aannames-en-wijzigingen)
  - [A.10 Compilatie naar Logic Script](#a10-compilatie-naar-logic-script)
  - [A.11 Antwoorden, uitleg en bewijzen](#a11-antwoorden-uitleg-en-bewijzen)
  - [A.12 Gebruik vanuit JavaScript](#a12-gebruik-vanuit-javascript)

---

## 1. Scope and Conventions

### 1.1 Scope

[Logical English](https://github.com/LogicalContractsOrg/LogicalEnglish) is
the controlled natural language of Robert Kowalski, Jacinto Dávila, Miguel
Calejo, Galileo Sartor and their colleagues. It writes legal and business
rules as English that a computer runs. This specification covers the core
that the original implementation, LE 1.0 with its
[syntax document](https://github.com/LogicalContractsOrg/LogicalEnglish/blob/main/le_syntax.md),
shares with [Logical English 2](https://github.com/LogicalContractsOrg/LogicalEnglish2).
It also covers the twelve languages of [Section 18](#18-languages), and four
additions of eyemind: witnesses for `some` in facts and conclusions
([Section 5](#5-facts-and-rules)), indefinite pronouns such as `someone`
([Section 4](#4-sentences)), inline negation such as `is not`
([Section 7](#7-negation)) and RDF data ([Section 13](#13-rdf-data)).

For the shared core, the upstream implementations decide what is correct:
their examples that state expected answers show it. Where this specification
departs from them, it says so. The compiled program, its proofs and their
checking follow the [LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC).
A Prolog resource included in a document is read with the
[Prolog specification](https://eyereasoner.github.io/eyemind/PL-SPEC)
([Section 2](#2-documents)). A `.pl` file given on its own is a Prolog
program, not an LE document.

Command-line options, exit codes, library APIs and browser interfaces are
outside this specification. Where the text names an eyemind option, such as
`--explain`, or a library function, such as `compileLe`, that reference is
informative. [Appendix A](#appendix-a-logisch-nederlands) is an informative
reference in Dutch. Where it differs from the normative sections, the
normative sections govern.

### 1.2 Requirements and notation

The uppercase requirement terms follow [BCP 14](https://www.rfc-editor.org/info/bcp14)
(RFC 2119 and RFC 8174). This applies to MUST, MUST NOT, REQUIRED, SHALL,
SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, NOT RECOMMENDED, MAY and OPTIONAL.

"Is an error" means that a conforming processor MUST reject the document, or
stop the run, and report the error without writing answers. The wording of
an error message is informative.

`NAME` stands for a name the author chooses. `C`, `D` and `S` stand for
conditions and sentences, and `A`, `B` and `N` for values or variable phrases.
Code blocks marked `text` show LE source or output. Unless
[Section 18](#18-languages) gives other words, the English words of the
normative sections apply.

### 1.3 Terminology

- **Section**: a part of a document that starts with a header ending in `:`
  ([Section 2](#2-documents)).
- **Template**: a sentence pattern of words and places, each of which is a
  relation ([Section 3](#3-templates)).
- **Place**: a phrase between asterisks in a template, which a sentence fills
  with a term ([Section 4](#4-sentences)).
- **Variable phrase**: a phrase that introduces a variable, such as
  `a person`, or refers back to one, such as `the person`
  ([Section 4](#4-sentences)).
- **Knowledge base**: the facts and rules that hold in every scenario
  ([Section 2](#2-documents)).
- **Scenario**: a named set of facts and rules, with expected answers, in
  which every query is answered ([Section 10](#10-scenarios-queries-and-expected-answers)).
- **Witness**: the value a `some` phrase gives an existing thing in a fact or
  conclusion ([Section 5](#5-facts-and-rules)).
- **Assumable template**: a template whose sentences an answer can assume
  when the program cannot prove them. The assumed sentences are the answer's
  **unknowns** ([Section 11](#11-abduction)).
- **Source**: the document or authority a scenario fact names
  ([Section 2](#2-documents)).
- **Language**: the language a document's declaration selects
  ([Section 18](#18-languages)).


## 2. Documents

A language declaration, when present, comes before the sections. The first
declaration among the directly supplied `.le` inputs selects the language
for the run. With no such declaration, the run uses English. Included files
inherit the run's language, and every explicit declaration must agree with
it. See [Languages](#18-languages) for the forms of the declaration.

A document is a sequence of sections. Each section starts with a header that
ends with `:`:

| Header | Section |
| --- | --- |
| `the templates are:`, `the predicates are:` | Templates, separated by full stops, and by commas at the end of a line or before a place. |
| `the functions are:` | Templates of the form `... is *a value*`, also written without their value. |
| `the knowledge base NAME includes:`, `the contract NAME states that:` | Facts and rules. |
| `the ontology is:` | Facts and rules; a fact `a student is a person.` relates the kinds `student` and `person`. |
| `the constants are:` | Named values, one sentence each: `the fee is 5.` |
| `the knowledge base NAME includes these resources:` | Other files, separated by commas, whose templates, facts, rules, ontologies and constants join the document. |
| `the knowledge base NAME includes these scenarios:` | Other files, as resources, whose scenarios and queries join the document too. |
| `scenario NAME is:` | Facts and rules of one scenario, and its expected answers. |
| `query NAME is:` | One query. |
| `the prefixes are:` | eyemind's prefixes of IRIs, one sentence each: `ex is https://example.org/.` See [RDF data](#13-rdf-data). |
| `the RDF properties are:` | eyemind's templates of RDF properties, one sentence each. See [RDF data](#13-rdf-data). |

`the target language is: prolog.` is the English declaration. Section
markers `section NAME is:` and `the annexes to the contract are:` and labels
`rule NAME:` give names to rules and sections. The system predicates in
[Embedded Prolog](#8-embedded-prolog) can read these names. Sections may
appear in any order, and a template may be used before its declaration.
Several `.le` files are read as one document.

An included file is named as in LE2: a path relative to the file that
includes it, or a web address, without `.le` if one likes. It is read once,
and a chain of includes stops at five. The command line reads included files
and web addresses; the library reads them through `io.readFile` and
`io.readDocument` when `compileLe(inputs, io)` is given them. A Prolog
resource, a file ending in `.pl`, gives its facts and rules: Prolog clauses
`Head.` and `Head :- Body.`, read and compiled as the
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) reads a
program's clauses, with its arithmetic, comparisons, negation, `aggregate_all`
and other built-in predicates. Its directives and requests are left out
unread. Its rules run backward, as Prolog runs them for LE: a call's bindings
reach a rule's body, and an `aggregate_all` is grouped by them. A variable
that occurs only in a negation stands for any value there. `fresh/1` is an
error in a resource.

`the facts background includes these resources: ...` names the programs that
help an assistant read facts from a text; as in LE2, the answers do not depend
on them, and eyemind reads past the section.

LE2's provenance syntax lets a fact name a source and lets a rule label
carry an annotation.

- trailers after a fact, each after a comma: `, according to SOURCE`,
  `, as stated in DOCUMENT at LOCATOR`, `, because "..."` and `, confer "..."`;
- `scenario NAME is, as stated in DOCUMENT:`, the default document of the
  scenario's facts;
- `rule NAME with provenance DOCUMENT, confer "...":`;
- `DOCUMENT is published at "..."` and `the text of DOCUMENT is at "..."`,
  which eyemind reads past.

A fact's source is its `according to` value when present. Otherwise it is
the fact's stated document or the scenario's default document. Source-scoped
conditions use this source to decide which scenario facts they can read.
See [Negation](#7-negation).

Sentences end with a full stop followed by white space or the end of the file;
a sentence can span lines. `%` or `#` starts a comment through the end of the
line, and `/* ... */` is a block comment. Section and template words are
compared without case.

A token is a word (letters, digits and underscores, joined by hyphens or
apostrophes, as in `JE-201` and `don't`), a final `'s` as a word of its own, a
number (`42`, `3.14`, `1,000,000`), a date (`2021-10-09`), a quoted text
(`"..."` or `'...'`), a web address (`https://example.org/a::b`, up to white
space and without a final `.`, `,`, `;` or `:`), a date followed at once by a
time (`2018-06-29T10:30:00Z`, `2018-06-29:00:00`), or a punctuation sign. A web
address and a date with a time are words of a name, written as they are; only
a date has a calendar meaning. The indentation of a line counts a
space as one and a tab as four, as LE's editor shows it.

## 3. Templates

A template is a sentence pattern: words and places. A place is a phrase between
asterisks, such as `*a person*`; LE1 also writes templates without asterisks.
In a document without any, `a` or `an` and the word after it make a place in a
template that starts with `a` or `an`, such as `a person has a balance`; a
template such as `the applicant has a good credit score` keeps its words.

```text
the templates are:
    *a person* acquires British citizenship on *a date*,
    *a person* says that *a sentence*,
    a person has a balance.
```

Each template is a relation whose name joins its words with underscores and
whose arguments are its places in order: `acquires_British_citizenship_on/2`,
`says_that/2`, `has/2`. A name that is an LS primitive or control, or `date`,
gets the prefix `le_`. Two templates with different words for one name and
arity are an error. A place after the word `that` holds a sentence. A document
with an asterisk in any template reads `a` and `an` in its other templates as
words.

LE2's additions follow a template after `;`:

| Addition | Meaning in eyemind |
| --- | --- |
| `; synonym TEMPLATE` | A second wording of the same relation, with its places in the same order. |
| `; opposite: TEMPLATE`, `; opposite TEMPLATE` | The wording of a separate relation, concluded only by its own rules and by `only if` rules. |
| `; assumable`, `; unknown`, `; assumed` | Marks the template as assumable. See [Abduction](#11-abduction). |
| `; judged`, `; open textured`, `; evaluative` | Marks the template as assumable and as eligible for changes in [flip queries](#12-flip-queries). |
| `; undefined`, `; scenario element` | Marks the template as eligible for changes in [flip queries](#12-flip-queries). |
| `; memorable`, `; memoised`, `; memoized`, `; cached`, `; one value`, `; single valued`, `; image ...` | Accepted annotations with no effect on answers. |

Other additions, such as `; prepositional` and `; via service NAME`, are errors.

## 4. Sentences

A sentence matches a template when it has the template's words in order, with
at least one token in each place and balanced brackets in each. eyemind tries
the templates with a `that` place first, as LE does, then the templates with the
most words, a declared template before a built-in one, and takes the first that
matches with a valid term in every place. A sentence that matches no template
is an error that quotes it.

The tokens in a place are a term:

- Numbers are integers, exact decimals or binary floats. A leading `-`
  negates a number. Commas may group thousands.
- A date is the compound `date(Year, Month, Day)`.
- The unquoted words `true` and `false` are boolean values. Quoting either
  word makes it text.
- A quoted text is a name.
- `[A, B, C]` is a list of terms.
- `a`, `an`, `some`, `each` or `which`, followed by at most six words,
  introduces a variable: `a person`, `an other person`, `a second date`. The
  same phrase again is the same variable. `another person` is `an other
  person`, so `the other person` refers to it.
- `the` followed by the words of a variable introduced earlier in the clause
  refers to it: `the person`, `the other person`. A definite phrase that refers
  to no variable is a name, written with its article: `the UK`, `the white
  rabbit`. This follows LE2; the same phrase names the same thing everywhere.
- Variable phrases with an article are compared without case. Without an
  article, the words must match the spelling of the introduction, including
  capitalization. Spaces and underscores are interchangeable in variable
  phrases.
- A phrase whose last word is an id names its variable by the id: `a person X`
  is the variable `X`, and `X` alone then refers to it. At the end of an
  introducing phrase, an id is an ASCII capital with optional digits, a
  word of up to six characters starting with a capital and using only
  capitals, digits and underscores (except `UK`), or a capital followed
  by up to two ASCII letters or digits, as in `a number MyD`.
- In a rule or query, a bare capital with optional digits such as `L` or
  `T1` can introduce a variable. In a fact, a bare token of this form is a
  name. A bare acronym such as `GST` or a proper name such as `Bob` is a
  name unless it already refers to a variable in the clause.
- `*a name*` between asterisks, LE2's explicit variable, is the variable of
  that phrase, introduced or referred to. It is a term wherever one fits,
  also as a side of a comparison or an operand of a formula:
  `*the weight* * 2 > 7`.
- A lone `which`, `what`, `who`, `when` or `where` introduces a variable.
- An indefinite pronoun, `someone`, `somebody` or `something` in English,
  introduces a variable on its own, and the same pronoun again in the clause
  refers to it. A pronoun commits to no gender, number or noun: Portuguese
  `alguém gosta de gatos.` says that someone, one being or more, likes cats.
  This is an addition of eyemind; each language has its own pronouns
  ([Section 18.3](#183-articles-variables-and-values)).
- A phrase that names a constant of `the constants are:` is its value, unless a
  variable of the clause has that name.
- Other words are a name, written as they are, such as `Socrates` or
  `cash at bank`. After its first word, a name may hold words in brackets, as
  in `Core Statistical Areas (Branch)`; brackets around anything else make a
  formula.

In the place of a `that`, a sentence of a template is a term: the template's
relation with its arguments, as data.

## 5. Facts and Rules

In a knowledge base or a scenario, a sentence is a fact, or a rule
`conclusion if conditions.` The conclusion matches a declared template or the
type template `*an object* is a *type*` (the relation `is_a/2`, whose type is a
name). A fact with a variable holds for every value: `a person likes cats.`
states that anyone likes cats, LE's generic reading. In an ontology, a fact
whose subject starts with `a` or `an` is about the kind: `a student is a person.`
states `is_a('student', 'person')`. An ontology's kinds are transitive: for
each such ground fact `b is a c`, whatever is a `b` is a `c`. A fact or rule
may end with LE2's `; image ...`, which is ignored.

`some` in a fact or in a rule's conclusion says that something exists. A
variable that `some` introduces there, and that no condition binds, is a
witness: the term `le:some(Article, Noun, N, Others)`, where `Article` and
`Noun` are the words that introduced it, `N` numbers the witnesses of the
program in the order they are read, and `Others` lists the clause's other
variables in the order of their names, so that a rule gives a witness of its
own to each instance. `some person likes cats.` states
`likes(le:some('some', 'person', 1, []), 'cats')`, so `42 likes cats` does not
follow, and an answer writes the witness as the words that introduced it:
`some person likes cats.` An indefinite pronoun says the same: a variable it
introduces in a fact or conclusion, and that no condition binds, is a witness
whose `Noun` is empty. `someone likes cats.` states
`likes(le:some('someone', '', 1, []), 'cats')`, and an answer writes it as
`someone likes cats.` The rule

```text
a person has some parent as parent
    if the person is human.
```

concludes `has_as_parent(P, le:some('some', 'parent', N, [P]))` for each `P`
that is human. In conditions and queries `some` reads as `a`, and a pronoun
introduces an ordinary variable. Each language
has its own words for `some` ([Section 18.3](#183-articles-variables-and-values)).
LE2 reads `some` in a fact or a conclusion as it reads `a`, for each value,
warns about every fact that has a variable, and recommends not writing `some`
there ([LE2 language reference, 6.3](https://le2.logicalcontracts.com/docs/user/reference/language#63-a-variable-in-a-fact-each-not-one)). eyemind departs from it here, as
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)
discusses. This difference concerns witnesses introduced by `some` in facts
and rule conclusions. Both readings treat `a` and `an` as ordinary variables,
as well as `some` in conditions and queries.

`Head only if Body.` makes Body necessary for Head, as in LE2: it concludes the
opposite of Head, the template's `; opposite` wording or else an internal
relation, when it is not the case that Body. The other rules of Head's relation
then conclude a base relation, and Head holds when the base holds and its
opposite does not.

The conditions are joined by `and` and `or`. Each connective has the
indentation of its line; a connective in the middle of a line has the
indentation of that line, and a line break without a connective joins the lines
with `and` where both lines are conditions. eyemind reads the connectives as
LE's indentation does: the conditions are split at the least indented
connectives, joined from the top down, and each part is read in the same way.
So a deeper indentation binds tighter. These two rules differ only in the
indentation of `and`. With every connective at one indentation, this rule
means *(resident or citizen) and adult*:

```text
a person is eligible
    if the person is a resident
    or the person is a citizen
    and the person is an adult.
```

With `and` indented deeper, this one means *resident or (citizen and adult)*:

```text
a person is eligible
    if the person is a resident
    or the person is a citizen
        and the person is an adult.
```

LE1 rejects different connectives at one indentation;
eyemind reads them from the top down, as LE2 does. A body may start with `and`
after `if`, as some LE1 programs write it.

A condition is a sentence of a template, a comparison, or one of the following,
each of which takes the lines that follow it up to the next line that starts
with a connective at the same or a lesser indentation:

| Condition | LS |
| --- | --- |
| `it is not the case that C`, `not the case that C` | `not(C)` |
| `for all cases in which C it is the case that D` | `not([C, not(D)])` |
| `R is the sum of each X such that C` | The sum of the values collected by `findall_sorted(X, C, L)`. The empty sum is `0`. |
| `R is the count of each X such that C` | The length of that sorted collection. The empty count is `0`. |
| `R is the average of each X such that C` | the sum divided by the count; none for none |
| `R is the min of each X such that C`, `minimum`, `max`, `maximum` | the least or greatest of `L`; none for none |
| `R is the list of each X such that C` | `findall(X, C, R)` |
| `R is a collection of X where C` | `findall(X, C, R)`, as LE1 writes it |

LE2 also groups conditions without connectives. `any of`, `either` or
`at least one of`, and `all of`, each followed by `:` or a line break, join the
conditions on the lines below them, one per line at the least indentation,
with `or` or with `and`.

A rule whose `if` is followed by `:` has a numbered body, as LE2 writes one
after a statute:

```text
an entity must register for GST if:
    1. the entity is a not-for-profit; and
    2. either:
    2.1. the entity has a turnover
    2.2. all of:
    2.2.1. the entity projected turnover is a projection; and
    2.2.2. the projection >= 150000.
```

A designator such as `2.2.1.` begins its line. An item's trailing `and` or
`or`, after an optional `;`, joins it to the next item of its level, and an
item without one joins with `and`. An item `either:`, `any of:`,
`at least one of:`, `all of:` or `it is not the case that:` stands for the
items numbered below it, joined as the group says, or denied.

An aggregate collects one value for every solution of its conditions. A
value found twice counts twice. Numeric aggregates sort the values in
Logic Script's standard order. List collections preserve search order.
The result phrase is the phrase before `is the` or `is a collection of`,
after any connective.

## 6. Functions

A template of `the functions are:` is an ordinary template whose last place
follows `is`, such as `the price of a cup with capacity *a number* ml is *an
amount*`. Wherever a value is needed (a place of another template, a side of a
comparison, an operand of a formula or the conclusion of a rule), the template
can be written without `is` and its last place:
`the price of a cup with capacity the capacity ml > 10`. That phrase is a
variable that a call of the function binds, asked before the condition that
uses it, or after the conditions of a rule for its conclusion; a fact whose
conclusion calls a function is such a rule. One clause asks one call once. A
variable or a constant of the same name comes first. In a formula, an operand
is the words up to the next operator, and a function's last argument may be a
formula in brackets: `the double of (the fee + 1)`.

## 7. Negation

Besides `it is not the case that C`, a condition can carry its negation
inline, as natural sentences do: `the contrary is not shown for the person`
is `it is not the case that the contrary is shown for the person`. When a
condition matches no template, and removing its negating word gives a
sentence of a template, the condition is the negation of that sentence.
[Section 18.2](#182-rules-and-conditions) gives the negating words of each
language; a negating word that a declared template writes is matched as a
word, and a place of a condition never holds one, except a place after
`that`. This is an addition of eyemind.

Variables that occur only inside a negation stand for any value there; eyemind
renames them `_0`, `_1`, ..., which LS negation treats as anonymous. LE's rules
are written for Prolog, whose negation also succeeds when no instance of its
goal holds if one of its variables is unbound. LS requires the named variables
of a negation to be bound, so a negation with a variable no earlier condition
binds, up to three such variables, tests each one at run time: while it is
unbound (`is_var`), the negation stands for any value there; once bound
(`is_nonvar`), it is that value. When a fact or rule of the document leaves a
variable of its conclusion open, no condition surely binds a variable, and
every negation tests its variables in this way.

LE runs a rule top-down, so a negation or a collection may reach the rule's own
relation, through other rules, as long as the data never closes the cycle. LS
stratifies statically, so eyemind unfolds such a group of relations into eight
levels: a negation or collection at level k calls level k + 1, a relation of
its own, `NAME#k`. If a run reaches the limit, it reports an unstratified
negation or collection dependency and gives the templates and source lines
of the rules involved.

`C according to S`, written at the end of a condition or on a line indented
below it, is LE2's source-scoped proof: C must follow from the knowledge base
and only the scenario facts whose source is admissible under S. Every relation
C can reach compiles to a second relation, `NAME:sc`, with the scope as one
more argument, in which a scenario fact holds when its source is admissible
under the scope; a scenario fact without a source is never admissible. The
built-in template `*a source* is admissible under *a scope*` holds for a source
under itself and as the program's facts and rules say. When a template's own
words contain `according to`, a condition is read as that template first.

## 8. Embedded Prolog

A condition `prolog GOAL` runs a Prolog goal, as LE2 writes one: goals joined
by `,` and `;`, `\+ GOAL` for negation, `Module:GOAL`, and the tests `=`,
`\=`, `==`, `\==`, `<`, `>`, `=<`, `>=`, `atom/1`, `number/1`, `integer/1`,
`var/1`, `nonvar/1`, `true` and `fail`. `member/2` tests list membership
unless a Prolog resource supplies its definition. An argument is a Prolog variable, atom,
number, list or compound, or an LE phrase such as `the person`; a definite
phrase that refers to no variable starts one. Other goals call the relations of
Prolog resources. LE2's system predicates are:

| Goal | Holds for |
| --- | --- |
| `le_my_kb(K)`, `le_kb(K)` | the name of the rule's knowledge base |
| `le_my_id(L)` | the rule's label |
| `le_source_element(L, D, G)` | the label of a rule with a numbered body, and each designator `D` of its conditions |
| `le_source_section(S, L)` | the section of a labelled rule: `main`, `annexes`, or the name of `section NAME is:` |

## 9. Arithmetic, Comparisons and Built-in Templates

A comparison has `=`, `==`, `!=`, `\=`, `\==`, `<`, `>`, `<=`, `=<` or `>=`
between two sides. A side is a term, or a formula of terms with `+`, `-`, `*`,
`/`, `//`, `mod`, parentheses and the functions `ceiling`, `floor`, `round`,
`truncate`, `integer`, `abs` and `sqrt`. A term in a formula is any of the terms
above, such as `the gain = the proceeds - the cost base`.

| Comparison | LS |
| --- | --- |
| `A = B`, `A == B`, `A is equal to B` | `unify(A, B)` between terms; `is` when one side is a formula; `eq` between formulas |
| `A != B`, `A \= B`, `A is different from B`, `A is not equal to B` | `not_unify(A, B)` between terms; `ne` otherwise |
| `A \== B` | `not_identical(A, B)` |
| `<`, `>`, `<=` or `=<`, `>=`, and `is less than`, `is greater than`, `is less than or equal to`, `is greater than or equal to`, `is less or equal to`, `is greater or equal to` | `lt`, `gt`, `le`, `ge` |

`/` gives an integer when two integers divide exactly and a float when they
do not. Dividing a decimal uses decimal arithmetic. `//` is floor division.
LE1's `A is B` equates or evaluates as `=` does when a side is a variable
or a formula. It requires a matching template between two names.

In a formula, eyemind also accepts the names and positive arities of the
[Logic Script arithmetic functions](https://eyereasoner.github.io/eyemind/LS-SPEC#52-functions-and-arities).
For example, `div(4, 2)` returns a float, `log(X)` takes the natural logarithm,
`log(X, B)` uses base `B`, and `hypot(X, Y, Z)` takes three arguments.
Literals with a decimal point and no exponent are exact decimals.
Addition, subtraction, multiplication and comparison preserve decimal
precision. Division is exact when its decimal expansion terminates.
Repeating quotients use the SPARQL RL precision policy of at least 34
significant digits with ties to even. Scientific notation and `float(X)`
produce binary64 values. Mixing a decimal with a binary float uses binary
arithmetic. Functions such as `sqrt` and `log` use binary64.

`round(X)` rounds a decimal to an integer with ties away from zero.
`round(X, Digits)` rounds a decimal to that many places. A negative
precision rounds to tens, hundreds, and so on. An optional mode selects
`half_up` for ties away from zero, `half_even` for ties to even, `down`
for toward zero or `up` for away from zero. For example,
`round(-1.005, 2, half_up)` gives `-1.01`. Rounding a binary float defaults
to the Logic Script policy of ties to even.

| Built-in template | LS |
| --- | --- |
| `*a* is after *b*`, `is before`, `is after or equal to`, `is before or equal to`, `is not before` | the standard order with `compare`, so dates compare in time order |
| `*a* is *n* days after *b*`, `*a* is *n* day after *b*` | days in the proleptic Gregorian calendar; any two of the three give the third |
| `*a* is in *b*` | `a` is a member of the list `b` |
| `*a* is known` | `is_nonvar(a)` |
| `the minimum of *a* and *b* is *c*`, `the maximum of ...` | `is(c, min(a, b))`, `max` |
| `the length of *a* is *b*` | the length of the list `a` |
| `*a* is the reverse of *b*` | `a` is the list `b` reversed |
| `appending *a* then *b* gives *c*` | `c` is `a` followed by `b` |
| `*a* has *b* as head before *c*` | `unify(a, [b, ...c])` |

## 10. Scenarios, Queries and Expected Answers

A query has one sentence of conditions, read as a rule's conditions are.
`which person`, like `a person`, introduces a variable, and LE1's prefix
`for which event:` introduces one too. A scenario has facts and rules, and
expectations:

```text
scenario alice is:
    John is born in the UK on 2021-10-09.
    one expects answers ["John acquires British citizenship on 2021-10-09"].
```

`NAME expects answers [...]` and `NAME expects [...]` state the answers the
query `NAME` gives in the scenario. The answers may be quoted sentences or, as
some examples write them, words up to a comma. An expectation with
`and unknowns [...]` also states the union of the unknowns the answers rest
on, and one with `and any unknowns` compares only the answers; one without
`and unknowns` wants answers that rest on none. Each query is answered in each
scenario, or once when the document has none.

## 11. Abduction

When the program cannot prove a sentence of an assumable template, an answer
can rest on the assumption that the sentence holds, as in LE2. The sentence is
then one of the answer's unknowns. `it is unknown whether SENTENCE.`, in the
knowledge base or in one scenario, makes the sentences that SENTENCE describes
assumable there, as in `it is unknown whether a payment is approved.`

Every relation that can reach an assumable sentence also compiles to a second
relation, `NAME:ab`, with one more argument: the list of the sentences it
assumes. Its rules are those of `NAME`, each condition that can reach an
assumable sentence called through its own `:ab` relation, and the lists
appended. An assumable relation also has the rule that assumes its sentence.
Each answer, `'le:answer'(..., U)`, gets the list `U` of its assumptions,
without each ground sentence that the facts and rules prove after all, through
`'le:unknowns'` and `'le:holds'`. An answer that holds with no assumption is
definite; otherwise each of its sets of assumptions is written after it:

```text
% query explain with scenario observation
the grass is wet.
% assuming that it rained
% or assuming that the sprinkler was on
```

A negation of a sentence that can rest on an assumption follows LE2. It finds
every way the sentence holds, with its assumptions; it fails when one way needs
none, and otherwise assumes, for each way, one of its assumptions false,
leaving out a way that contradicts what the answer assumes already. A
negative assumption is written `it is not the case that S`. A collection, and
the conditions of a universal, count every way with all its assumptions, as
LE2's maximal reading does. An assumption is not made when, at the time it is
asked, its sentence is proved, or a scenario denies it with
`it is not the case that S.`

An answer is rejected when it assumes a sentence and its negation, or assumes
false a sentence that the facts and rules prove. `it must not be true that C.`
is an integrity constraint: with the answer's assumptions as the only ones,
C must not hold. A violation whose missing piece is a negated assumable
sentence, as in `... and it is not the case that the second person is married
to the person`, is repaired by assuming that sentence too; another violation
rejects the answer. Facts that break a constraint alone leave the scenario
without answers. The constraints compile to `NAME:w` relations, in which an
assumable sentence holds when proved or assumed, and `'le:violation'`.

## 12. Flip Queries

`query NAME is: which minimal change to the scenario makes it the case that
GOAL.` asks, for each scenario, for the sets with the fewest changes after
which GOAL holds without assumptions. A change adds or removes a fact of a
template marked as eligible in [Templates](#3-templates). When the program
has no such marks, eligible templates are those that no rule concludes
and that are not functions. A place is filled with
the individuals the scenario names as of the place's type, or with all its
individuals when it names none; a kind is no individual, and a template of more
than two places is not filled. A set has at most three changes. Each changed
world `'le:flip'(S, CHANGES)` states its facts as ground facts, so a search
whose worlds would need more than 200000 facts is refused. An answer is written
`add: S and remove: T`, or `no change is needed`, and
`NAME expects changes [["add: S"], ...]` states the expected sets.

## 13. RDF Data

This section is an eyemind extension of LE; neither LE implementation has it.
An LE run may take RDF data besides its `.le` files: Turtle, TriG, N-Triples,
N-Quads, RDF/XML, JSON-LD or Jelly. `the prefixes are:` declares the prefixes
of IRIs, and `the RDF properties are:` binds templates to RDF properties.

```text
the prefixes are:
    ex is https://example.org/.

the RDF properties are:
    *a person* works for *an organisation* is ex:worksFor.
    *a thing* is a *a kind* is rdf:type.
```

A binding is a template, `is`, and a prefixed name or a web address. The
template must be declared, or be the built-in `*a thing* is a *a kind*`. Each
triple of a bound property states a fact with its subject in the first
place and its object in the second. A two-place template reads triples
from every graph. A three-place template reads only named graphs and puts
the graph name in the third place. The facts hold in every scenario.
Several templates may share a property.

```text
the RDF properties are:
    *a person* has a walking score of *a score* in *a graph* is ex:walkingScore.
```

The [named graphs example](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)
uses this binding to retrieve scores with their graph names.

In a document that declares prefixes, a word such as `ex:hr`, a declared
prefix, `:` and a local name with no space, is the IRI `iri('...')`; a prefix
that is not declared is an error. Web addresses remain names, as in LE2. RDF
values become LE values: an IRI is an IRI, a string or a language-tagged
string is its text, an `xsd:date` is a date, an integer type is an integer,
`xsd:decimal` is an exact decimal, and `xsd:double` and `xsd:float` are
binary floats. An `xsd:boolean` written as `true` or `1` matches `true`
in an LE rule. Both `false` and `0` match `false`. A boolean literal
with an invalid spelling keeps its RDF term. A
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html) list,
a well-formed `cdt:List` literal, is the list of its elements' values, and a
`cdt:Map` literal is the list of its `[key, value]` pairs; `null` is the
name `null`. A rule reads them with the list conditions, as in
`[H, V] is in the table` after `an hour H` and `a value V` name the
variables. Blank nodes and other literals
stay the terms of the RDF reader. An answer writes an IRI as a prefixed name
with the longest declared prefix whose remainder is a local name, or as the IRI.

An RDF Message Log is read one message at a time, with `--stream-messages`:
each message's triples are the RDF data of a run of their own, together with
the other RDF inputs, and its answers follow a line `% message N`. Without
`--stream-messages` a log is refused. Data needs a `the RDF properties are:`
section. The RDF logic switches do not combine with LE.

### 13.1 Quoted graphs

An LE run can also take `.n3` data files. Top-level N3 triples use two-place
bindings. A quoted graph written as `{ ... }` is a value that the subject or
object of a triple can hold. The built-in condition for testing its
immediate contents is:

```text
the graph contains the triple (ex:milan, ex:walkingScore, 4)
```

Bind the graph first. Any of the three positions in the triple can be a
variable. Literal values in the condition use the same conversions as RDF
data. Quoted triples stay inside their graphs, including when a graph
contains another graph. Top-level N3 rules and queries are rejected in
this data mode. The [quoted report example](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)
queries a report's claim and the recorded measurement separately.

## 14. Compilation to LS

Facts and rules compile to LS facts and backward rules (`implied_by`), as LE's
Prolog target runs them; a ground fact is `fact(...)`, a fact with a variable a
backward rule with the body `'true'`. LE1 runs recursive rules with tabling and
LE2 with a loop check, so a group of relations that depend on themselves
compiles to forward rules (`implies`), which reach the least fixpoint, when
each of its rules binds every variable of its conclusion through the relations
of its conditions; a rule that depends on how it is called, such as a counter
that goes down, stays backward. With `--tabling`, as the `tabling` option of
`compileLe`, each relation of a recursive group that stays backward is
declared `tabled(Name, Arity)`, as LE1 tables it: a call met again waits for
the answers of the first rather than recurring, so a rule whose first
condition calls its own conclusion, such as a route extended by one more leg
under a cost bound, ends on a cyclic graph. A tabled call's answers come in
the standard order and must be ground ([LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search)),
and an open question with infinitely many answers, such as `which number is
reachable` with a rule that counts up without a bound, does not end. A
ground question, such as `3 is reachable`, ends once it has its answer, even
when the open question its rule asks has infinitely many.

When a document has scenarios, every relation gets the scenario as its first
argument, a scenario's clauses have the scenario's name there, and the
knowledge base's clauses have a variable there, bound by the facts
`'le:scenario'(NAME)`. A ground knowledge-base fact is stated once in each
scenario, and another becomes a rule whose body is `'le:scenario'(S)`. So the
knowledge base holds in every scenario and a
scenario's facts in that one, and one program and one proof answer every query
in every scenario.

A query `NAME` compiles to a backward rule and a query statement for
`'le:answer'(NAME, S, V1, ...)`. The rule starts with `'le:scenario'(S)`.
Without scenarios, the compiler omits both the scenario argument `S` and
the scenario goal. `V1, ...` are the variables of the query outside
negations and collections, in the order they appear.

A sum, count, average, minimum or maximum collects its values with
`findall_sorted`. The sorted values give the reduction a fixed order
and allow a proof to certify a collection of ground values derived by
forward rules. `list` and `collection` use `findall` in search order.

Aggregates, divisions, lists and dates use backward helper rules whose names
start with `le:` (`le:sum`, `le:count`, `le:days_after`, ...); no template name
can contain `:`. The helpers follow the document's clauses. `--program` prints
the compiled program as a standalone LS script.

## 15. Output

The default output of an LE run is LE text: for each scenario, in the order of
the document, and each query, a heading comment and the answers as sentences.
An answer is the query's words with each variable it found a value for
written as that value; an open variable is written `_`, as LE writes it. A date
is written `YYYY-MM-DD`, a list in brackets, an RDF blank node of the data as
`_:` and the label it has in its document, as in `_:p likes ex:cats.`, and a
sentence term through its template. An opening parenthesis attached to its preceding word in the query
stays attached in the answer, as in `the computation of add(2, 3) gives 5`, and
so does a number written against its minus sign, as in `-7 gives -9`; a minus
with space around it keeps that space.

```text
% query one with scenario alice
John acquires British citizenship on 2021-10-09.
```

A query without answers has the line `% no answers`. When the scenario states
expected answers for the query and they differ from the answers, a line
`% not as expected: NAME expects answers [...]` follows. LE2 writes the
underscores of names as spaces and repeats an answer for each proof, so the
comparison reads underscores as spaces, ignores spaces around hyphens, and
compares the answers as a set.

`--to le` writes the answers of an LE run only; `--to eyemind` writes the
`'le:answer'` terms. Proofs and check reports are `.js` documents of the
compiled LS program, and check against it; with abduction, a checked proof
establishes each answer with the assumptions it lists. That the program reads the English
as intended is a matter of the compiler and its tests; a checked proof
establishes the answers under the compiled rules.

## 16. Explanations

`--explain` writes each answer with the derivation its checked proof
records, using the document's language. In English, it prints the
answer's sentence, then `because` and its conditions joined by `and`.
The conditions of an inferred sentence appear on indented lines below it.
The last line of an answer ends with a full stop.

```text
% query q with scenario s
Socrates owes 7 by 2024-03-16
    because Socrates is mortal
        because Socrates is human
        and it is not the case that Socrates is exempt
    and Socrates charged 6 for wine on 2024-02-15
    and 2024-03-16 is 30 days after 2024-02-15
    and 10 is the sum of each fee such that Socrates charged the fee for a thing on a day, namely 4 and 6
    and 7 = 10 - 6 / 2.
```

The proof is made and checked first; a proof that does not check explains
nothing. An answer of a call table is explained by expanding the table's call
one level against the program, as the checker does, and taking the first
solution that gives the answer; a fact that forward rules derive, by the
firing its step records. The inner calls are answered by the proof's own
tables and listings, so nothing is searched for. Each condition is written
through its template, with the values of that solution:

- a variable left open is the phrase that named it, `a thing` and then
  `the thing`, or the noun of its place when it had none, as in `an article`;
  a variable named by an id is the id;
- a negation is `it is not the case that` and the sentence it denies; it rests
  on the complete tables of the proof, and has no derivation of its own.
  An open variable inside it keeps its source wording, as in `an end date`
  and then `the end date`, or its explicit id, such as `E`.
- an aggregate gives its value, its condition and the values it collected, after
  `namely`;
- a comparison of dates is `is before`, `is after` or `is the same day as`, a
  date count `is N days after`, and arithmetic the formula with its values and
  parentheses to preserve the order of operations;
- a sentence a relation states at another level of an unfolding, or the base
  relation of an `only if` rule, gives its own conditions instead of
  repeating the answer;
- a fact, and a sentence already explained earlier in the same answer, ends
  its line.

The explanation mode rejects a run that uses abduction or contains a flip
query. The answer and proof modes still apply.

## 17. Not Supported

eyemind rejects undefined [template additions](#3-templates) such as
`; prepositional` and `; via service`. It also rejects dynamic and meta
sections such as `the fluents are:` and `the events are:`, and constructs
such as `otherwise`, `unless`, decision tables, services, views, LPS
and s(CASP). A `prolog` condition accepts the forms in
[Embedded Prolog](#8-embedded-prolog). [Prolog resources](#2-documents) can
define additional predicates. A place's head noun names the variable.
[Flip queries](#12-flip-queries) also use it to select candidate individuals.

Some of LE2's readings are lenient, and eyemind follows them: a name's
underscores are spaces (`Sales Associates` refers to `a Sales_Associates`); a
formula over a name, which Prolog stops with an error, fails; a scenario fact
`A is B` that no template matches states the relation `le_is`; after a type, a
short capitalized word is an id, as in `a number MyD`; and an expected number
with decimals matches an answer rounded to as many decimals.

## 18. Languages

A document is written in one of twelve languages, which its declaration
selects ([Section 2](#2-documents)). The declaration is the first sentence of
a `.le` document. Comments can precede it, and its opening words are compared
without case.

| Language | Opening sentence |
| --- | --- |
| Logical English | `the target language is: prolog.` |
| Logisch Nederlands | `de doeltaal is: prolog.` |
| Português Lógico | `a linguagem alvo é: prolog.` |
| Español Lógico | `el lenguaje objetivo es: prolog.` |
| Français Logique | `la langue cible est: prolog.` |
| Italiano Logico | `il linguaggio obiettivo è: prolog.` |
| Logisches Deutsch | `die Zielsprache ist: prolog.` |
| Logisk svenska | `målspråket är: prolog.` |
| Logisk dansk | `målsproget er: prolog.` |
| Logisk norsk | `målspråket er: prolog.` |
| Λογικά Ελληνικά | `η γλώσσα-στόχος είναι: prolog.` |
| Logiczny Polski | `językiem docelowym jest: prolog.` |

Sections [2](#2-documents)–[17](#17-not-supported) apply to all twelve
languages, with the words of the tables below and of
[Section 18.10](#1810-swedish-danish-norwegian-greek-and-polish). In each table, commas between
code spans separate alternative forms, and a dash marks a feature without a
spelling of its own in that language, which the English words then provide.
Punctuation, operators, the `prolog` condition and Prolog syntax are the same
in every language. The declarations and vocabulary of the first seven
languages follow the
[Logical English 2 language guide](https://github.com/LogicalContractsOrg/LogicalEnglish2/blob/main/docs/user/guide/languages.md);
Swedish, Danish, Norwegian, Greek and Polish are additions of eyemind, in the
same pattern.
A run writes its answers in the language of its documents. The program, proof
and check report are the same LS documents in every language, and
explanations ([Section 16](#16-explanations)) use the document's language.

### 18.1 Sections and sentences

Write a colon after a section heading and a full stop after a sentence.
Replace `NAME` with the name of the section, rule or query. A place in a
template is a phrase between asterisks. Authors supply its words.

| Form | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Templates | `the templates are:` | `de sjablonen zijn:` | `os modelos são:` | `las plantillas son:` | `les modèles sont:` | `i modelli sono:` | `die Vorlagen sind:`, `die Satzmuster sind:` |
| Predicates | `the predicates are:` | `de predicaten zijn:` | `os predicados são:` | `los predicados son:` | `les prédicats sont:` | `i predicati sono:` | `die Prädikate sind:` |
| Functions | `the functions are:` | `de functies zijn:` | `as funções são:` | `las funciones son:` | `les fonctions sont:` | `le funzioni sono:` | `die Funktionen sind:` |
| Constants | `the constants are:` | `de constanten zijn:` | `as constantes são:` | `las constantes son:` | `les constantes sont:` | `le costanti sono:` | `die Konstanten sind:` |
| Ontology | `the ontology is:` | `de ontologie is:` | `a ontologia é:` | `la ontología es:` | `la taxonomie est:`, `l'ontologie est:` | `la tassonomia è:` | `die Ontologie ist:` |
| Knowledge base | `the knowledge base NAME includes:` | `de kennisbank NAME bevat:` | `a base de conhecimento NAME inclui:` | `la base de conocimiento NAME incluye:` | `la base de connaissances NAME comprend:`, `la base de connaissances NAME inclut:` | `la base di conoscenza NAME include:` | `die Wissensbasis NAME enthält:`, `die Wissensbasis NAME umfasst:` |
| Contract | `the contract NAME states that:` | `the contract NAME states that:` | `o contrato NAME estabelece que:` | `el contrato NAME establece que:` | `le contrat NAME stipule que:` | `il contratto NAME stabilisce che:` | `der Vertrag NAME bestimmt dass:`, `der Vertrag NAME legt fest dass:` |
| Include resources | `the knowledge base NAME includes these resources:` | `de kennisbank NAME bevat deze bronnen:` | `a base de conhecimento NAME inclui estes recursos:` | `la base de conocimiento NAME incluye estos recursos:` | `la base de connaissances NAME comprend ces ressources:`, `la base de connaissances NAME inclut ces ressources:` | `la base di conoscenza NAME include queste risorse:` | `die Wissensbasis NAME enthält diese Ressourcen:`, `die Wissensbasis NAME umfasst diese Ressourcen:` |
| Include scenarios | `the knowledge base NAME includes these scenarios:` | `de kennisbank NAME bevat deze scenario-bestanden:` | `a base de conhecimento NAME inclui estes cenários:` | `la base de conocimiento NAME incluye estos escenarios:` | `la base de connaissances NAME comprend ces scénarios:`, `la base de connaissances NAME inclut ces scénarios:` | `la base di conoscenza NAME include questi scenari:` | `die Wissensbasis NAME enthält diese Szenarien:`, `die Wissensbasis NAME umfasst diese Szenarien:` |
| Scenario | `scenario NAME is:` | `scenario NAME is:` | `cenário NAME é:` | `escenario NAME es:` | `scénario NAME est:` | `scenario NAME è:` | `szenario NAME ist:`, `sachverhalt NAME ist:` |
| Query | `query NAME is:` | `vraag NAME is:` | `consulta NAME é:` | `consulta NAME es:` | `requête NAME est:` | `interrogazione NAME è:` | `abfrage NAME ist:`, `fallfrage NAME ist:` |
| Section marker | `section NAME is:` | `section NAME is:` | `secção NAME é:`, `seção NAME é:` | `sección NAME es:` | `section NAME est:` | `sezione NAME è:` | `abschnitt NAME ist:` |
| Rule label | `rule NAME:` | `regel NAME:` | `regra NAME:` | `regla NAME:` | `règle NAME:` | `regola NAME:` | `regel NAME:` |
| IRI prefixes | `the prefixes are:` | `de prefixen zijn:` | `os prefixos são:` | `los prefijos son:` | `les préfixes sont:` | `i prefissi sono:` | `die Präfixe sind:` |
| RDF properties | `the RDF properties are:` | `de RDF-eigenschappen zijn:` | `as propriedades RDF são:` | `las propiedades RDF son:` | `les propriétés RDF sont:` | `le proprietà RDF sono:` | `die RDF-Eigenschaften sind:` |

| Form | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Templates | `mallarna är:`, `satsmönstren är:` | `skabelonerne er:`, `sætningsmønstrene er:` | `malene er:`, `setningsmalene er:` | `τα πρότυπα είναι:`, `τα υποδείγματα είναι:` | `szablony są:`, `wzorce są:` |
| Predicates | `predikaten är:` | `prædikaterne er:` | `predikatene er:` | `τα κατηγορήματα είναι:` | `predykaty są:` |
| Functions | `funktionerna är:` | `funktionerne er:` | `funksjonene er:` | `οι συναρτήσεις είναι:` | `funkcje są:` |
| Constants | `konstanterna är:` | `konstanterne er:` | `konstantene er:` | `οι σταθερές είναι:` | `stałe są:` |
| Ontology | `ontologin är:` | `ontologien er:`, `taksonomien er:` | `ontologien er:`, `taksonomien er:` | `η οντολογία είναι:`, `η ταξινομία είναι:` | `ontologia jest:`, `taksonomia jest:` |
| Knowledge base | `kunskapsbasen NAME innehåller:`, `kunskapsbasen NAME omfattar:` | `vidensbasen NAME indeholder:`, `vidensbasen NAME omfatter:`, `videnbasen NAME indeholder:`, `videnbasen NAME omfatter:` | `kunnskapsbasen NAME inneholder:`, `kunnskapsbasen NAME omfatter:` | `η βάση γνώσης NAME περιλαμβάνει:`, `η βάση γνώσης NAME περιέχει:`, `η βάση γνώσεων NAME περιλαμβάνει:`, `η βάση γνώσεων NAME περιέχει:` | `baza wiedzy NAME zawiera:`, `baza wiedzy NAME obejmuje:` |
| Contract | `avtalet NAME föreskriver att:`, `avtalet NAME anger att:` | `kontrakten NAME fastsætter at:`, `kontrakten NAME bestemmer at:`, `aftalen NAME fastsætter at:`, `aftalen NAME bestemmer at:` | `kontrakten NAME fastsetter at:`, `kontrakten NAME bestemmer at:`, `avtalen NAME fastsetter at:`, `avtalen NAME bestemmer at:` | `η σύμβαση NAME ορίζει ότι:`, `η σύμβαση NAME προβλέπει ότι:` | `umowa NAME stanowi że:`, `umowa NAME określa że:` |
| Include resources | `kunskapsbasen NAME innehåller dessa resurser:`, `kunskapsbasen NAME omfattar dessa resurser:` | `vidensbasen NAME indeholder disse ressourcer:`, `vidensbasen NAME omfatter disse ressourcer:`, `videnbasen NAME indeholder disse ressourcer:`, `videnbasen NAME omfatter disse ressourcer:` | `kunnskapsbasen NAME inneholder disse ressursene:`, `kunnskapsbasen NAME omfatter disse ressursene:` | `η βάση γνώσης NAME περιλαμβάνει τους εξής πόρους:`, `η βάση γνώσης NAME περιέχει τους εξής πόρους:`, `η βάση γνώσεων NAME περιλαμβάνει τους εξής πόρους:`, `η βάση γνώσεων NAME περιέχει τους εξής πόρους:` | `baza wiedzy NAME zawiera te zasoby:`, `baza wiedzy NAME obejmuje te zasoby:` |
| Include scenarios | `kunskapsbasen NAME innehåller dessa scenarier:`, `kunskapsbasen NAME omfattar dessa scenarier:` | `vidensbasen NAME indeholder disse scenarier:`, `vidensbasen NAME omfatter disse scenarier:`, `videnbasen NAME indeholder disse scenarier:`, `videnbasen NAME omfatter disse scenarier:` | `kunnskapsbasen NAME inneholder disse scenarioene:`, `kunnskapsbasen NAME omfatter disse scenarioene:` | `η βάση γνώσης NAME περιλαμβάνει τα εξής σενάρια:`, `η βάση γνώσης NAME περιέχει τα εξής σενάρια:`, `η βάση γνώσεων NAME περιλαμβάνει τα εξής σενάρια:`, `η βάση γνώσεων NAME περιέχει τα εξής σενάρια:` | `baza wiedzy NAME zawiera te scenariusze:`, `baza wiedzy NAME obejmuje te scenariusze:` |
| Scenario | `scenario NAME är:`, `sakförhållande NAME är:` | `scenarie NAME er:`, `scenario NAME er:` | `scenario NAME er:`, `saksforhold NAME er:` | `σενάριο NAME είναι:` | `scenariusz NAME jest:` |
| Query | `fråga NAME är:` | `forespørgsel NAME er:` | `spørring NAME er:`, `spørsmål NAME er:` | `ερώτημα NAME είναι:` | `zapytanie NAME jest:` |
| Section marker | `avsnitt NAME är:` | `afsnit NAME er:` | `seksjon NAME er:`, `avsnitt NAME er:` | `ενότητα NAME είναι:` | `sekcja NAME jest:` |
| Rule label | `regel NAME:` | `regel NAME:` | `regel NAME:` | `κανόνας NAME:` | `reguła NAME:` |
| IRI prefixes | `prefixen är:` | `præfikserne er:` | `prefiksene er:` | `τα προθέματα είναι:` | `prefiksy są:` |
| RDF properties | `RDF-egenskaperna är:` | `RDF-egenskaberne er:` | `RDF-egenskapene er:` | `οι ιδιότητες RDF είναι:` | `właściwości RDF są:` |


For example, save this as `mortel.le` and run `eyemind mortel.le`.

```text
la langue cible est: prolog.

les modèles sont:
    *une personne* est humaine.
    *une personne* est mortelle.

la base de connaissances exemple comprend:
    une personne est mortelle
        si la personne est humaine.
    Hypatie est humaine.

requête mortels est: quelle personne est mortelle.
```

```text
% requête mortels
Hypatie est mortelle.
```

### 18.2 Rules and conditions

Use a colon after a group marker. A numbered body starts after the word for
`if` followed by a colon. Indentation groups conditions in every language.
Template additions such as synonyms and opposites follow a semicolon.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| If | `if` | `als` | `se` | `si` | `si` | `se` | `Wenn`, `Falls` |
| Only if | `only if` | `alleen als` | `apenas se`, `somente se` | `solo si`, `sólo si` | `seulement si`, `uniquement si` | `solo se`, `soltanto se` | `nur wenn`, `nur falls` |
| And | `and` | `en` | `e` | `y` | `et` | `e` | `und` |
| Or | `or` | `of` | `ou` | `o` | `ou` | `o`, `oppure` | `oder` |
| All of | `all of:` | `alle volgende:` | `todas as seguintes:`, `todos os seguintes:` | `todas las siguientes:`, `todos los siguientes:` | `toutes les conditions suivantes:`, `toutes les suivantes:`, `tous les suivants:` | `tutte le seguenti:`, `tutti i seguenti:` | `alle folgenden Bedingungen:`, `alle der folgenden:`, `alle folgenden:` |
| At least one of | `at least one of:` | `minstens één van:` | `pelo menos uma das seguintes:`, `pelo menos um dos seguintes:` | `al menos una de las siguientes:`, `al menos uno de los siguientes:` | `au moins une des conditions suivantes:`, `au moins une des suivantes:`, `au moins un des suivants:` | `almeno una delle seguenti:`, `almeno uno dei seguenti:` | `mindestens eine der folgenden Bedingungen:`, `mindestens eine der folgenden:`, `mindestens eines der folgenden:` |
| Any of | `any of:` | — | `alguma das seguintes:`, `algum dos seguintes:` | `alguna de las siguientes:`, `alguno de los siguientes:` | `l'une quelconque des conditions suivantes:`, `une quelconque des suivantes:`, `un quelconque des suivants:` | `qualcuna delle seguenti:`, `qualcuno dei seguenti:` | `irgendeine der folgenden Bedingungen:`, `irgendeine der folgenden:`, `irgendeines der folgenden:` |
| Either | `either:` | — | `uma das seguintes:`, `um dos seguintes:` | `una de las siguientes:`, `uno de los siguientes:` | `une des conditions suivantes:`, `une des suivantes:`, `un des suivants:` | `una delle seguenti:`, `uno dei seguenti:` | `eine der folgenden Bedingungen:`, `eine der folgenden:`, `eines der folgenden:` |
| Inline negation | `not` | `niet`, `niet meer` | `não` | `no` | `ne … pas`, `n'… pas` | `non` | `nicht`, `nicht mehr` |
| Negation | `it is not the case that`, `not the case that` | `het is niet zo dat` | `não é o caso que`, `não se verifica que` | `no es el caso que`, `no se cumple que` | `il n'est pas vrai que`, `il est faux que`, `il est exclu que` | `non è il caso che`, `non risulta che` | `es ist nicht der Fall, dass`, `ist es nicht der Fall, dass`, `es nicht der Fall ist, dass`, `es trifft nicht zu, dass`, `trifft es nicht zu, dass`, `es nicht zutrifft, dass`, `es gilt nicht mehr, dass`, `gilt nicht mehr, dass`, `es gilt nicht, dass`, `gilt nicht, dass`, `nicht gilt, dass`, `nicht der Fall, dass` |
| Universal condition | `for all cases in which` | `voor alle gevallen waarin` | `para todos os casos em que` | `para todos los casos en que` | `pour tous les cas où`, `dans tous les cas où` | `per tutti i casi in cui` | `für alle Fälle, in denen`, `in allen Fällen, in denen`, `immer wenn` |
| Universal consequence | `it is the case that` | `geldt dat` | `é o caso que`, `verifica-se que` | `es el caso que`, `se cumple que` | `il est avéré que` | `è il caso che`, `risulta che` | `ist es der Fall, dass`, `es ist der Fall, dass`, `es der Fall ist, dass`, `gilt, dass` |
| Nested sentence marker | `that` | `dat` | `que` | `que` | `que` | `che` | `dass` |
| Integrity constraint | `it must not be true that` | `het mag niet waar zijn dat` | `não pode ser verdade que` | `no puede ser cierto que` | `il ne doit pas être vrai que` | `non deve essere vero che` | `Es darf nicht sein dass`, `Es ist unzulässig dass`, `Es darf nicht wahr sein dass` |
| Synonym | `synonym` | `synoniem` | `sinónimo`, `sinônimo` | `sinónimo` | `synonyme` | `sinonimo` | `Synonym` |
| Opposite | `opposite` | `tegengestelde` | `oposto` | `opuesto` | `opposé` | `opposto` | `Gegenteil` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| If | `om` | `hvis` | `hvis`, `dersom` | `αν`, `εάν` | `jeżeli`, `jeśli` |
| Only if | `endast om`, `bara om` | `kun hvis` | `bare hvis`, `bare dersom`, `kun hvis`, `kun dersom` | `μόνο αν`, `μόνο εάν` | `tylko jeżeli`, `tylko jeśli`, `wyłącznie jeżeli` |
| And | `och` | `og` | `og` | `και` | `i`, `oraz` |
| Or | `eller` | `eller` | `eller` | `ή` | `lub`, `albo` |
| All of | `samtliga följande villkor:`, `alla följande villkor:`, `samtliga följande:`, `alla följande:` | `alle følgende betingelser:`, `alle de følgende:`, `alle følgende:` | `alle følgende vilkår:`, `alle de følgende:`, `alle følgende:` | `όλες οι ακόλουθες:`, `όλα τα ακόλουθα:` | `wszystkie następujące warunki:`, `wszystkie następujące:` |
| At least one of | `minst ett av följande villkor:`, `minst ett av följande:`, `minst en av följande:` | `mindst en af følgende betingelser:`, `mindst én af følgende betingelser:`, `mindst en af følgende:`, `mindst én af følgende:`, `mindst et af følgende:`, `mindst ét af følgende:` | `minst ett av følgende vilkår:`, `minst ett av følgende:`, `minst en av følgende:` | `τουλάχιστον μία από τις ακόλουθες:`, `τουλάχιστον ένα από τα ακόλουθα:` | `co najmniej jeden z następujących warunków:`, `co najmniej jeden z następujących:`, `co najmniej jedno z następujących:` |
| Any of | `något av följande villkor:`, `något av följande:`, `någon av följande:` | `en hvilken som helst af følgende betingelser:`, `en hvilken som helst af følgende:`, `et hvilket som helst af følgende:` | `hvilket som helst av følgende vilkår:`, `hvilket som helst av følgende:`, `hvilken som helst av følgende:` | `οποιαδήποτε από τις ακόλουθες:`, `οποιοδήποτε από τα ακόλουθα:` | `dowolny z następujących warunków:`, `dowolny z następujących:`, `dowolne z następujących:` |
| Either | `ett av följande villkor:`, `ett av följande:`, `en av följande:` | `en af følgende betingelser:`, `én af følgende betingelser:`, `en af følgende:`, `én af følgende:`, `et af følgende:`, `ét af følgende:` | `ett av følgende vilkår:`, `ett av følgende:`, `en av følgende:` | `μία από τις ακόλουθες:`, `ένα από τα ακόλουθα:` | `jeden z następujących warunków:`, `jeden z następujących:`, `jedno z następujących:` |
| Inline negation | `inte` | `ikke` | `ikke` | `δεν` | `nie` |
| Negation | `det är inte så att`, `det gäller inte att`, `det förhåller sig inte så att`, `är det inte så att`, `gäller det inte att` | `det er ikke tilfældet at`, `det ikke er tilfældet at`, `er det ikke tilfældet at`, `det gælder ikke at`, `det ikke gælder at`, `gælder det ikke at`, `det gælder ikke længere at`, `det ikke længere gælder at`, `ikke tilfældet at` | `det er ikke slik at`, `det er ikke tilfelle at`, `det ikke er slik at`, `det ikke er tilfelle at`, `det gjelder ikke at`, `det ikke gjelder at`, `det gjelder ikke lenger at`, `det ikke lenger gjelder at` | `δεν ισχύει ότι`, `δεν συμβαίνει ότι` | `nie jest prawdą że`, `nieprawda że`, `nie zachodzi przypadek że` |
| Universal condition | `för alla fall där`, `i alla fall där`, `närhelst` | `for alle tilfælde hvor`, `i alle tilfælde hvor`, `i alle tilfælde hvori` | `for alle tilfeller der`, `i alle tilfeller der`, `for alle tilfeller hvor` | `για όλες τις περιπτώσεις στις οποίες`, `σε όλες τις περιπτώσεις όπου`, `όποτε` | `dla wszystkich przypadków w których`, `we wszystkich przypadkach w których` |
| Universal consequence | `gäller det att`, `det gäller att`, `är det så att`, `det är så att` | `gælder det at`, `er det tilfældet at`, `det gælder at`, `det er tilfældet at` | `gjelder det at`, `det gjelder at`, `er det slik at`, `det er slik at` | `ισχύει ότι` | `jest prawdą że`, `zachodzi przypadek że` |
| Nested sentence marker | `att` | `at` | `at` | `ότι` | `że` |
| Integrity constraint | `det får inte vara så att`, `det får inte gälla att`, `det är otillåtet att` | `det må ikke være sandt at`, `det må ikke være tilfældet at`, `det er ikke tilladt at` | `det må ikke være slik at`, `det er ikke tillatt at`, `det må ikke være sant at` | `δεν πρέπει να ισχύει ότι`, `απαγορεύεται να ισχύει ότι` | `nie może być prawdą że`, `jest niedopuszczalne aby` |
| Synonym | `synonym` | `synonym` | `synonym` | `συνώνυμο` | `synonim` |
| Opposite | `motsats` | `modsætning` | `motsetning` | `αντίθετο` | `przeciwieństwo` |


### 18.3 Articles, variables and values

An indefinite article introduces a named variable phrase, a definite article
refers back to it, and a question word asks for a value. The words for *some*,
and the indefinite pronouns, introduce a witness in a fact or rule conclusion
when no condition binds that variable, and answers write the witness with the
original wording ([Section 5](#5-facts-and-rules)). A pronoun stands without a
noun, and commits to no gender or number, as in `alguém gosta de gatos.`

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Introduce a variable | `a`, `an` | `een` | `um`, `uma`, `uns`, `umas` | `un`, `una`, `unos`, `unas` | `un`, `une` | `un`, `una`, `uno`, `un'` | `ein`, `eine`, `einen`, `einem`, `einer`, `eines` |
| Refer to a variable | `the` | `de`, `het` | `o`, `a`, `os`, `as` | `el`, `la`, `los`, `las` | `le`, `la`, `les`, `l'` | `il`, `lo`, `la`, `i`, `gli`, `le`, `l'` | `der`, `die`, `das`, `den`, `dem`, `des` |
| Existential witness | `some` | `enig`, `enige` | `algum`, `alguma`, `alguns`, `algumas` | `algún`, `alguna`, `algunos`, `algunas` | `quelque`, `quelques` | `qualche`, `alcuni`, `alcune` | `irgendein`, `irgendeine`, `irgendeinen`, `irgendeinem`, `irgendeiner`, `irgendeines`, `einige`, `einigen` |
| Indefinite pronoun | `someone`, `somebody`, `something` | `iemand`, `iets` | `alguém`, `algo` | `alguien`, `algo` | `quelqu'un`, `quelqu'une` | `qualcuno`, `qualcuna`, `qualcosa` | `jemand`, `etwas` |
| Each | `each` | `elk`, `elke` | `cada` | `cada` | `chaque` | `ogni`, `ciascun`, `ciascuna` | `jeder`, `jede`, `jedes`, `jeden`, `jedem` |
| Which | `which` | `welk`, `welke` | `qual`, `quais` | `cuál`, `cuáles`, `qué` | `quel`, `quelle`, `quels`, `quelles` | `quale`, `quali` | `welcher`, `welche`, `welches`, `welchen`, `welchem` |
| Who | `who` | `wie` | `quem` | `quién` | `qui` | `chi` | `wer` |
| What | `what` | `wat` | `quê` | `qué` | `quoi` | `cosa` | `was` |
| When | `when` | `wanneer` | `quando` | `cuándo` | `quand` | `quando` | `wann` |
| Where | `where` | `waar` | `onde` | `dónde` | `où` | `dove` | `wo` |
| True | `true` | `ja` | `verdadeiro` | `verdadero` | `vrai` | `vero` | `wahr` |
| False | `false` | `nee` | `falso` | `falso` | `faux` | `falso` | `falsch` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Introduce a variable | `en`, `ett` | `en`, `et` | `en`, `ei`, `et` | `ένας`, `μία`, `μια`, `ένα`, `ενός`, `μιας`, `έναν` | `pewien`, `pewna`, `pewne`, `pewnego`, `pewnej`, `pewnemu`, `pewnym`, `pewną` |
| Refer to a variable | `-en`, `-et`, `den`, `det`, `de` | `-en`, `-et`, `den`, `det`, `de` | `-en`, `-et`, `den`, `det`, `de` | `ο`, `η`, `το`, `οι`, `τα`, `τον`, `την`, `τη`, `του`, `της`, `των`, `τους`, `τις` | `ten`, `ta`, `to`, `tego`, `tej`, `temu`, `tym`, `tę`, `tą` |
| Existential witness | `någon`, `något`, `några` | `nogen`, `noget`, `nogle` | `noen`, `noe` | `κάποιος`, `κάποια`, `κάποιο`, `κάποιου`, `κάποιας`, `κάποιον`, `κάποιοι`, `κάποιες`, `κάποιων`, `κάποιους` | `jakiś`, `jakaś`, `jakieś`, `jakiegoś`, `jakiejś`, `jakiemuś`, `jakimś`, `jakąś` |
| Indefinite pronoun | `någon`, `något` | `nogen`, `noget` | `noen`, `noe` | `κάποιος`, `κάτι` | `ktoś`, `coś` |
| Each | `varje` | `hver`, `hvert`, `enhver`, `ethvert` | `hver`, `hvert`, `enhver`, `ethvert` | `κάθε` | `każdy`, `każda`, `każde`, `każdego`, `każdej`, `każdemu`, `każdym`, `każdą` |
| Which | `vilken`, `vilket`, `vilka` | `hvilken`, `hvilket`, `hvilke` | `hvilken`, `hvilket`, `hvilke` | `ποιος`, `ποια`, `ποιο`, `ποιου`, `ποιας`, `ποιον`, `ποιοι`, `ποιες`, `ποιων`, `ποιους` | `który`, `która`, `które`, `którego`, `której`, `któremu`, `którym`, `którą`, `jaki`, `jaka`, `jakie`, `jakiego`, `jakiej`, `jakiemu`, `jakim`, `jaką` |
| Who | `vem` | `hvem` | `hvem` | `ποιος` | `kto` |
| What | `vad` | `hvad` | `hva` | `τι` | `co` |
| When | `när` | `hvornår` | `når` | `πότε` | `kiedy` |
| Where | `var` | `hvor` | `hvor` | `πού` | `gdzie` |
| True | `sant` | `sand` | `sann`, `sant` | `αληθές` | `prawda` |
| False | `falskt` | `falsk` | `usann`, `usant` | `ψευδές` | `fałsz` |


| Variable phrase | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Introduce | `a person` | `een persoon` | `uma pessoa` | `una persona` | `une personne` | `una persona` | `eine Person` |
| Refer back | `the person` | `de persoon` | `a pessoa` | `la persona` | `la personne` | `la persona` | `die Person` |
| Ask for a value | `which person` | `welke persoon` | `qual pessoa` | `qué persona` | `quelle personne` | `quale persona` | `welche Person`, `was für eine Person` |

| Variable phrase | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Introduce | `en person` | `en person` | `en person` | `ένα πρόσωπο` | `pewna osoba` |
| Refer back | `personen` | `personen` | `personen` | `το πρόσωπο` | `ta osoba` |
| Ask for a value | `vilken person` | `hvilken person` | `hvilken person` | `ποιο πρόσωπο` | `która osoba` |


### 18.4 Values and conditions

English and Dutch write a decimal point. The other ten languages use a
decimal comma and may group thousands with periods,
as in `1.250,5`. Use a space after the comma between numbers in a list,
as in `[1, 5]`. Answers omit thousands separators. Write dates as `2026-03-02`.
German also reads `02.03.2026`. Answers use the year-first form. French and
Italian accept elisions such as `l'élève` and `un'amica`.

### 18.5 Collections

Put a result phrase before the collection and its conditions after the
delimiter. English also accepts `is a collection of … where` for a list.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Start after the result | `is the` | `is de`, `is het` | `é a`, `é o` | `es la`, `es el` | `est la`, `est le` | `è la`, `è il` | `ist die`, `ist der`, `ist das` |
| Sum | `sum` | `som` | `soma` | `suma` | `somme` | `somma` | `Summe` |
| Count | `count` | `aantal` | `contagem` | `recuento`, `cuenta` | `nombre`, `compte` | `conteggio`, `conto` | `Anzahl` |
| Average | `average` | `gemiddelde` | `média` | `promedio`, `media` | `moyenne` | `media` | `Durchschnitt`, `Mittelwert` |
| Minimum | `min`, `minimum` | `minimum` | `mínimo`, `mín` | `mínimo`, `mín` | `minimum`, `min` | `minimo`, `min` | `Minimum`, `Min` |
| Maximum | `max`, `maximum` | `maximum` | `máximo`, `máx` | `máximo`, `máx` | `maximum`, `max` | `massimo`, `max` | `Maximum`, `Max` |
| List | `list` | `lijst` | `lista` | `lista` | `liste` | `lista` | `Liste` |
| Introduce the item | `of each` | `van elk`, `van elke` | `de cada` | `de cada` | `de chaque` | `di ogni`, `di ciascun` | `von jedem`, `von jeder` |
| Start the condition | `such that` | `waarvoor` | `tal que`, `tais que` | `tal que`, `tales que` | `tel que`, `telle que`, `tels que`, `telles que` | `tale che`, `tali che` | `so dass`, `sodass`, `für die gilt dass`, `für den gilt dass`, `für das gilt dass` |
| Sum example | `a total is the sum of each value such that` | `een totaal is de som van elke waarde waarvoor` | `um total é a soma de cada valor tal que` | `un total es la suma de cada valor tal que` | `un total est la somme de chaque valeur tel que` | `un totale è la somma di ogni valore tale che` | `eine Summe ist die Summe von jedem Betrag so dass` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Start after the result | `är` | `er` | `er` | `είναι ο`, `είναι η`, `είναι το` | `jest` |
| Sum | `summan` | `summen` | `summen`, `sum` | `άθροισμα` | `sumą`, `suma` |
| Count | `antalet` | `antallet` | `antallet`, `antall` | `πλήθος` | `liczbą`, `liczba` |
| Average | `medelvärdet`, `genomsnittet` | `gennemsnittet`, `middelværdien` | `gjennomsnittet`, `snittet` | `μέσος όρος`, `μέση τιμή` | `średnią`, `średnia` |
| Minimum | `minimum`, `minimivärdet`, `min` | `minimum`, `minimummet`, `min` | `minimum`, `minimumet`, `min` | `ελάχιστο`, `ελάχιστη τιμή` | `minimum`, `min` |
| Maximum | `maximum`, `maximivärdet`, `max` | `maksimum`, `maksimummet`, `maks` | `maksimum`, `maksimumet`, `maks` | `μέγιστο`, `μέγιστη τιμή` | `maksimum`, `maks` |
| List | `listan` | `listen` | `lista`, `listen` | `λίστα`, `κατάλογος` | `listą`, `lista` |
| Introduce the item | `av varje` | `af hvert`, `af hver` | `av hver`, `av hvert`, `av enhver`, `av ethvert` | `κάθε` | `każdego`, `każdej` |
| Start the condition | `så att`, `sådant att`, `sådan att`, `sådana att` | `således at`, `sådan at`, `for hvilket det gælder at`, `for hvilken det gælder at` | `slik at`, `der` | `τέτοιας ώστε`, `τέτοιου ώστε`, `τέτοιο ώστε`, `τέτοιος ώστε`, `τέτοια ώστε`, `τέτοιον ώστε`, `για το οποίο`, `για τον οποίο`, `για την οποία` | `takiej że`, `takiego że`, `takich że`, `taki że`, `taka że`, `takie że` |
| Sum example | `en total är summan av varje värde så att` | `en total er summen af hvert beløb således at` | `en total er summen av hver verdi slik at` | `ένα σύνολο είναι το άθροισμα κάθε τιμής τέτοιας ώστε` | `pewna suma jest sumą każdej wartości takiej że` |


### 18.6 Built-in conditions

`A`, `B`, `C` and `N` stand for values or variable phrases that fill the
built-in template. Symbolic comparisons and arithmetic operators are shared.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Type or kind (A … B) | `is a`, `is an`, `is of type` | `is een`, `is van het type` | `é um`, `é uma`, `é de` | `es un`, `es una`, `es de` | `est un`, `est une`, `est de` | `è un`, `è una`, `è uno`, `è di` | `ist ein`, `ist eine`, `ist von` |
| Assign or equate | `A is B` | `A is B` | `A é B` | `A es B` | `A est B` | `A è B` | `A ist B`, `A beträgt B` |
| Equality | `A is equal to B` | `A is gelijk aan B` | `A é igual a B` | `A es igual a B` | `A est égal à B`, `A est égale à B` | `A è uguale a B` | `A ist gleich B` |
| Inequality | `A is different from B`, `A is not equal to B` | `A verschilt van B`, `A is niet gelijk aan B` | `A não é igual a B`, `A é diferente de B` | `A no es igual a B`, `A es diferente de B` | `A est différent de B`, `A est différente de B` | `A non è uguale a B`, `A è diverso da B`, `A è diversa da B` | `A ist nicht gleich B`, `A ist ungleich B`, `A ist verschieden von B` |
| At least | `A is greater than or equal to B`, `A is greater or equal to B` | `A is groter dan of gelijk aan B`, `A is groter of gelijk aan B` | `A é superior ou igual a B` | `A es superior o igual a B` | `A est supérieur ou égal à B`, `A est supérieure ou égale à B` | `A è superiore o uguale a B` | `A ist größer oder gleich B`, `A ist größer als oder gleich B`, `A ist mindestens B`, `A beträgt mindestens B` |
| At most | `A is less than or equal to B`, `A is less or equal to B` | `A is kleiner dan of gelijk aan B`, `A is kleiner of gelijk aan B` | `A é inferior ou igual a B` | `A es inferior o igual a B` | `A est inférieur ou égal à B`, `A est inférieure ou égale à B` | `A è inferiore o uguale a B` | `A ist kleiner oder gleich B`, `A ist kleiner als oder gleich B`, `A ist höchstens B`, `A beträgt höchstens B` |
| Greater than | `A is greater than B` | `A is groter dan B` | `A é superior a B` | `A es superior a B` | `A est supérieur à B`, `A est supérieure à B` | `A è superiore a B` | `A ist größer als B`, `A übersteigt B` |
| Less than | `A is less than B` | `A is kleiner dan B` | `A é inferior a B` | `A es inferior a B` | `A est inférieur à B`, `A est inférieure à B` | `A è inferiore a B` | `A ist kleiner als B`, `A unterschreitet B` |
| On or after | `A is after or equal to B`, `A is not before B` | `A valt op of na B`, `A valt niet voor B` | `A é posterior ou igual a B` | `A es posterior o igual a B` | `A est postérieur ou égal à B`, `A est postérieure ou égale à B` | `A è posteriore o uguale a B` | `A liegt nicht vor B`, `A ist nach oder gleich B`, `A liegt nach oder auf B` |
| On or before | `A is before or equal to B` | `A valt op of voor B` | `A é anterior ou igual a B` | `A es anterior o igual a B` | `A est antérieur ou égal à B`, `A est antérieure ou égale à B` | `A è anteriore o uguale a B` | `A liegt nicht nach B`, `A ist vor oder gleich B`, `A liegt vor oder auf B` |
| After | `A is after B` | `A valt na B` | `A é posterior a B` | `A es posterior a B` | `A est postérieur à B`, `A est postérieure à B` | `A è posteriore a B` | `A ist nach B`, `A liegt nach B` |
| Before | `A is before B` | `A valt voor B` | `A é anterior a B` | `A es anterior a B` | `A est antérieur à B`, `A est antérieure à B` | `A è anteriore a B` | `A ist vor B`, `A liegt vor B` |
| Days after | `A is N days after B`, `A is N day after B` | `A valt N dagen na B`, `A valt N dag na B` | `A é N dias depois de B` | `A es N días después de B` | `A est N jours après B` | `A è N giorni dopo B` | `A ist N Tage nach B`, `A liegt N Tage nach B` |
| Known value | `A is known` | `A is bekend` | `A é conhecido`, `A é conhecida` | `A es conocido`, `A es conocida` | `A est connu`, `A est connue` | `A è noto`, `A è nota` | `A ist bekannt` |
| List membership | `A is in B` | `A zit in B` | `A está em B` | `A está en B` | `A est dans B`, `A figure dans B` | `A è in B` | `A ist in B`, `A ist enthalten in B` |
| Minimum of two values | `the minimum of A and B is C` | `het minimum van A en B is C` | `o mínimo de A e B é C` | `el mínimo de A y B es C` | `le minimum de A et B est C` | `il minimo di A e B è C` | `das Minimum von A und B ist C` |
| Maximum of two values | `the maximum of A and B is C` | `het maximum van A en B is C` | `o máximo de A e B é C` | `el máximo de A y B es C` | `le maximum de A et B est C` | `il massimo di A e B è C` | `das Maximum von A und B ist C` |
| Admissible source | `A is admissible under B` | `A is toelaatbaar onder B` | `A é admissível segundo B`, `A é admissível sob B` | `A es admisible según B`, `A es admisible bajo B` | `A est admissible selon B`, `A est recevable selon B` | `A è ammissibile secondo B`, `A è ammissibile per B` | `A ist zulässig nach B`, `A ist zulässig gemäß B` |
| List length | `the length of A is B` | `de lengte van A is B` | `o comprimento de A é B` | `la longitud de A es B` | `la longueur de A est B` | `la lunghezza di A è B` | `die Länge von A ist B` |
| Reverse a list | `A is the reverse of B` | `A is de omkering van B` | `A é a inversão de B` | `A es la lista inversa de B` | `A est l’inverse de B` | `A è la lista inversa di B` | `A ist die Umkehrung von B` |
| Append lists | `appending A then B gives C` | `A gevolgd door B geeft C` | `A seguida de B dá C` | `A seguida de B da C` | `A suivie de B donne C` | `A seguita da B dà C` | `A gefolgt von B ergibt C` |
| List head and tail | `A has B as head before C` | `A heeft B als eerste element en C als rest` | `A tem B como primeiro elemento e C como resto` | `A tiene B como primer elemento y C como resto` | `A a pour premier élément B et pour reste C` | `A ha B come primo elemento e C come resto` | `A hat B als erstes Element und C als Rest` |
| Triple in a graph | `G contains the triple (S, P, O)` | `G bevat de triple (S, P, O)` | `G contém o triplo (S, P, O)` | `G contiene la tripleta (S, P, O)` | `G contient le triplet (S, P, O)` | `G contiene la tripla (S, P, O)` | `G enthält das Tripel (S, P, O)` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Type or kind (A … B) | `är en`, `är ett`, `är av typen` | `er en`, `er et`, `er af typen` | `er en`, `er ei`, `er et`, `er av typen` | `είναι ένας`, `είναι μια`, `είναι μία`, `είναι ένα`, `είναι τύπου` | `jest typu`, `jest rodzaju` |
| Assign or equate | `A är B`, `A uppgår till B` | `A er B`, `A udgør B` | `A er B`, `A utgjør B` | `A είναι B` | `A jest B`, `A wynosi B` |
| Equality | `A är lika med B` | `A er lig med B` | `A er lik B`, `A er det samme som B` | `A είναι ίσο με B`, `A είναι ίσος με B`, `A είναι ίση με B` | `A jest równy B`, `A jest równa B`, `A jest równe B`, `A równa się B` |
| Inequality | `A är inte lika med B`, `A skiljer sig från B`, `A är skild från B` | `A er ikke lig med B`, `A er forskellig fra B` | `A er ikke lik B`, `A er forskjellig fra B`, `A er ulik B` | `A δεν είναι ίσο με B`, `A δεν είναι ίσος με B`, `A δεν είναι ίση με B`, `A είναι διαφορετικό από B`, `A είναι διαφορετικός από B`, `A είναι διαφορετική από B` | `A nie jest równy B`, `A nie jest równa B`, `A nie jest równe B`, `A jest różny od B`, `A jest różna od B`, `A jest różne od B` |
| At least | `A är större än eller lika med B`, `A är minst B`, `A uppgår till minst B` | `A er større end eller lig med B`, `A er mindst B`, `A udgør mindst B` | `A er større enn eller lik B`, `A er minst B`, `A utgjør minst B` | `A είναι μεγαλύτερο ή ίσο με B`, `A είναι μεγαλύτερος ή ίσος με B`, `A είναι μεγαλύτερη ή ίση με B`, `A είναι τουλάχιστον B` | `A jest większy lub równy B`, `A jest większa lub równa B`, `A jest większe lub równe B`, `A wynosi co najmniej B` |
| At most | `A är mindre än eller lika med B`, `A är högst B`, `A uppgår till högst B` | `A er mindre end eller lig med B`, `A er højst B`, `A udgør højst B` | `A er mindre enn eller lik B`, `A er høyst B`, `A utgjør høyst B` | `A είναι μικρότερο ή ίσο με B`, `A είναι μικρότερος ή ίσος με B`, `A είναι μικρότερη ή ίση με B`, `A είναι το πολύ B` | `A jest mniejszy lub równy B`, `A jest mniejsza lub równa B`, `A jest mniejsze lub równe B`, `A wynosi co najwyżej B` |
| Greater than | `A är större än B`, `A överstiger B` | `A er større end B`, `A overstiger B` | `A er større enn B`, `A overstiger B` | `A είναι μεγαλύτερο από B`, `A είναι μεγαλύτερος από B`, `A είναι μεγαλύτερη από B`, `A υπερβαίνει B` | `A jest większy niż B`, `A jest większa niż B`, `A jest większe niż B`, `A przekracza B` |
| Less than | `A är mindre än B`, `A understiger B` | `A er mindre end B`, `A underskrider B` | `A er mindre enn B`, `A underskrider B` | `A είναι μικρότερο από B`, `A είναι μικρότερος από B`, `A είναι μικρότερη από B` | `A jest mniejszy niż B`, `A jest mniejsza niż B`, `A jest mniejsze niż B`, `A jest poniżej B` |
| On or after | `A infaller på eller efter B`, `A är inte före B`, `A infaller inte före B` | `A er efter eller lig med B`, `A er ikke før B`, `A ligger ikke før B` | `A er ikke før B`, `A er på eller etter B`, `A faller på eller etter B` | `A είναι μεταγενέστερη ή ίδια με B`, `A είναι μεταγενέστερο ή ίδιο με B`, `A δεν είναι πριν από B` | `A przypada nie wcześniej niż B`, `A przypada w dniu B lub później` |
| On or before | `A infaller på eller före B`, `A är inte efter B`, `A infaller inte efter B` | `A er før eller lig med B`, `A er ikke efter B`, `A ligger ikke efter B` | `A er ikke etter B`, `A er på eller før B`, `A faller på eller før B` | `A είναι προγενέστερη ή ίδια με B`, `A είναι προγενέστερο ή ίδιο με B`, `A δεν είναι μετά από B` | `A przypada nie później niż B`, `A przypada w dniu B lub wcześniej` |
| After | `A är efter B`, `A infaller efter B` | `A er efter B`, `A ligger efter B` | `A er etter B`, `A faller etter B` | `A είναι μετά από B`, `A είναι μεταγενέστερη από B`, `A είναι μεταγενέστερο από B` | `A przypada po B`, `A następuje po B` |
| Before | `A är före B`, `A infaller före B` | `A er før B`, `A ligger før B` | `A er før B`, `A faller før B` | `A είναι πριν από B`, `A είναι προγενέστερη από B`, `A είναι προγενέστερο από B` | `A przypada przed B`, `A poprzedza B` |
| Days after | `A är N dagar efter B`, `A infaller N dagar efter B`, `A är N dag efter B` | `A er N dage efter B`, `A ligger N dage efter B` | `A er N dager etter B`, `A faller N dager etter B` | `A είναι N ημέρες μετά από B`, `A είναι N ημέρα μετά από B` | `A przypada N dni po B`, `A przypada N dzień po B`, `A jest N dni po B` |
| Known value | `A är känd`, `A är känt` | `A er kendt` | `A er kjent` | `A είναι γνωστό`, `A είναι γνωστός`, `A είναι γνωστή` | `A jest znany`, `A jest znana`, `A jest znane` |
| List membership | `A finns i B`, `A ingår i B` | `A er i B`, `A er indeholdt i B`, `A indgår i B` | `A er i B`, `A finnes i B`, `A inngår i B` | `A περιέχεται σε B`, `A ανήκει σε B` | `A jest w B`, `A należy do B`, `A znajduje się w B` |
| Minimum of two values | `minimum av A och B är C`, `det minsta av A och B är C` | `minimum af A og B er C`, `minimummet af A og B er C` | `minimum av A og B er C`, `minimumet av A og B er C` | `το ελάχιστο μεταξύ A και B είναι C` | `minimum z A i B wynosi C`, `minimum z A i B jest C` |
| Maximum of two values | `maximum av A och B är C`, `det största av A och B är C` | `maksimum af A og B er C`, `maksimummet af A og B er C` | `maksimum av A og B er C`, `maksimumet av A og B er C` | `το μέγιστο μεταξύ A και B είναι C` | `maksimum z A i B wynosi C`, `maksimum z A i B jest C` |
| Admissible source | `A är tillåtlig enligt B`, `A är tillåtligt enligt B`, `A är tillåten enligt B` | `A er tilladt i henhold til B`, `A er tilladt efter B` | `A er tillatt etter B`, `A er tillatt i henhold til B`, `A er tillatt ifølge B` | `A είναι παραδεκτό σύμφωνα με B`, `A είναι παραδεκτός σύμφωνα με B`, `A είναι παραδεκτή σύμφωνα με B` | `A jest dopuszczalny według B`, `A jest dopuszczalna według B`, `A jest dopuszczalne według B`, `A jest dopuszczalny na podstawie B` |
| List length | `längden på A är B` | `længden af A er B` | `lengden på A er B` | `το μήκος της λίστας A είναι B` | `długość A wynosi B` |
| Reverse a list | `A är omvändningen av B` | `A er den omvendte liste af B` | `A er den omvendte listen av B` | `A είναι η αντίστροφη λίστα της B` | `A jest odwróceniem B` |
| Append lists | `A följd av B ger C` | `A efterfulgt af B giver C` | `A etterfulgt av B gir C` | `A ακολουθούμενη από B δίνει C` | `A połączona z B daje C` |
| List head and tail | `A har B som första element och C som resten` | `A har B som første element og C som resten` | `A har B som første element og C som resten` | `A έχει πρώτο στοιχείο B και υπόλοιπο C` | `A ma pierwszy element B i resztę C` |
| Triple in a graph | `G innehåller trippeln (S, P, O)` | `G indeholder triplen (S, P, O)` | `G inneholder trippelen (S, P, O)` | `G περιέχει την τριάδα (S, P, O)` | `G zawiera trójkę (S, P, O)` |


### 18.7 Scenarios, assumptions and sources

Put expected answers in a scenario, as in
`aptos espera respostas ["Alice está apta"].`. The output for that
scenario reports a mismatch. A minimal-change query asks which facts
must change for its condition to hold. Sections [10](#10-scenarios-queries-and-expected-answers)–[12](#12-flip-queries)
define their meaning.

The English template annotations also work in the other languages. A fact's
source and notes follow a comma. A scenario can give its facts a default
document with the phrase for `as stated in`. A rule label can name its source
with the phrase for `with provenance`.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Expected answers | `NAME expects answers` | `NAME verwacht antwoorden` | `NAME espera respostas` | `NAME espera respuestas` | `NAME attend les réponses`, `NAME attend réponses` | `NAME attende risposte` | `NAME erwartet die Antworten`, `NAME erwartet Antworten` |
| Expected unknowns | `and unknowns` | `en onbekenden` | `e desconhecidos` | `y desconocidos` | `et les inconnues`, `et inconnues`, `et inconnus` | `e sconosciuti`, `e sconosciute` | `und Unbekannte` |
| Any unknowns | `and any unknowns` | `en eventuele onbekenden` | `e quaisquer desconhecidos` | `y cualesquiera desconocidos` | `et quelles que soient les inconnues`, `et toutes inconnues`, `et tous inconnus` | `e qualsiasi sconosciuto`, `e qualunque sconosciuto` | `und beliebige Unbekannte` |
| Assumable template | `assumable`, `unknown`, `assumed`, `judged`, `open textured`, `evaluative` | `aanneembaar`, `onbekend`, `aangenomen`, `beoordeeld`, `open norm`, `evaluatief` | `desconhecido`, `desconhecida`, `assumível` | `desconocido`, `desconocida`, `asumible` | `inconnu`, `inconnue`, `supposable` | `sconosciuto`, `sconosciuta`, `assumibile` | `unbekannt`, `annehmbar` |
| Memoization annotation | `memorable`, `memoised`, `memoized`, `cached` | — | `memorável`, `memorizável`, `memorizado`, `memorizada` | `memorable`, `memorizable`, `memorizado`, `memorizada` | `mémorisable`, `mémorisé`, `mémorisée` | `memorabile`, `memorizzabile`, `memorizzato`, `memorizzata` | `gemerkt`, `zwischengespeichert` |
| Undefined or scenario annotation | `undefined`, `scenario element` | — | `indefinido`, `indefinida`, `elemento de cenário` | `indefinido`, `indefinida`, `elemento de escenario` | `indéfini`, `indéfinie`, `élément de scénario` | `indefinito`, `indefinita`, `elemento di scenario` | `undefiniert`, `Szenarioelement` |
| Minimum-change query | `which minimal change to the scenario makes it the case that` | `welke minimale wijziging van het scenario zorgt ervoor dat` | `que alteração mínima ao cenário faz com que`, `que alterações mínimas ao cenário fazem com que` | `qué cambio mínimo al escenario hace que`, `qué cambios mínimos al escenario hacen que` | `quel changement minimal du scénario fait que`, `quels changements minimaux du scénario font que` | `quale cambiamento minimo dello scenario fa sì che`, `quali cambiamenti minimi dello scenario fanno sì che` | `welche minimale Änderung des Szenarios bewirkt dass`, `welche minimalen Änderungen des Szenarios bewirken dass` |
| Expected changes | `NAME expects changes` | `NAME verwacht wijzigingen` | `NAME espera alterações` | `NAME espera cambios` | `NAME attend les changements`, `NAME attend changements` | `NAME attende cambiamenti` | `NAME erwartet die Änderungen`, `NAME erwartet Änderungen` |
| According to | `according to` | `volgens` | `de acordo com` | `de acuerdo con` | `selon` | `secondo` | `gemäß` |
| As stated in | `as stated in` | `zoals vermeld in` | `conforme consta em` | `como consta en` | `comme indiqué dans` | `come indicato in` | `wie angegeben in` |
| At a location | `at` | `op` | `em` | `en` | `à` | `a` | `bei` |
| With provenance | `with provenance` | `met herkomst` | `com proveniência` | `con procedencia` | `avec pour source` | `con provenienza` | `mit Quellenangabe` |
| Because | `because` | `omdat` | `porque` | `porque` | `car`, `parce que`, `au motif que` | `perché`, `poiché` | `denn`, `weil`, `da` |
| Refer to a source | `confer` | `vergelijk` | `confer`, `confira` | `confer`, `véase` | `confer`, `voir` | `confer`, `confronta` | `vergleiche`, `siehe` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| Expected answers | `NAME förväntar sig svaren`, `NAME förväntar sig svar` | `NAME forventer svarene`, `NAME forventer svar` | `NAME forventer svarene`, `NAME forventer svar` | `NAME αναμένει τις απαντήσεις`, `NAME αναμένει απαντήσεις` | `NAME oczekuje odpowiedzi` |
| Expected unknowns | `och okända` | `og ukendte` | `og ukjente` | `και άγνωστα` | `oraz niewiadome`, `i niewiadome` |
| Any unknowns | `och eventuella okända` | `og eventuelle ukendte` | `og eventuelle ukjente` | `και οποιαδήποτε άγνωστα` | `oraz dowolne niewiadome`, `i dowolne niewiadome` |
| Assumable template | `okänd`, `okänt`, `antagbar` | `ukendt`, `antaget`, `formodet` | `ukjent`, `antatt`, `skjønnsmessig` | `άγνωστο`, `άγνωστος`, `άγνωστη`, `υποθέσιμο` | `nieznany`, `nieznana`, `nieznane`, `domniemany`, `domniemana`, `domniemane` |
| Memoization annotation | `memorerad`, `memorerat`, `cachad`, `cachat` | `husket`, `mellemlagret`, `cachelagret` | `memorert`, `hurtigbufret`, `bufret` | `απομνημονευμένο`, `απομνημονευμένος`, `απομνημονευμένη`, `απομνημονεύσιμο` | `zapamiętywany`, `zapamiętywana`, `zapamiętywane`, `zapamiętany`, `zapamiętana`, `zapamiętane` |
| Undefined or scenario annotation | `odefinierad`, `odefinierat`, `scenarioelement` | `udefineret`, `scenarieelement` | `udefinert`, `scenarioelement` | `απροσδιόριστο`, `απροσδιόριστος`, `απροσδιόριστη`, `στοιχείο σεναρίου` | `nieokreślony`, `nieokreślona`, `nieokreślone`, `element scenariusza` |
| Minimum-change query | `vilken minimal ändring av scenariot gör att`, `vilka minimala ändringar av scenariot gör att` | `hvilken minimal ændring af scenariet bevirker at`, `hvilke minimale ændringer af scenariet bevirker at` | `hvilken minimal endring av scenarioet gjør at`, `hvilke minimale endringer av scenarioet gjør at` | `ποια ελάχιστη αλλαγή του σεναρίου έχει ως αποτέλεσμα να ισχύει ότι`, `ποιες ελάχιστες αλλαγές του σεναρίου έχουν ως αποτέλεσμα να ισχύει ότι` | `jaka minimalna zmiana scenariusza sprawia że`, `jakie minimalne zmiany scenariusza sprawiają że` |
| Expected changes | `NAME förväntar sig ändringarna`, `NAME förväntar sig ändringar` | `NAME forventer ændringerne`, `NAME forventer ændringer` | `NAME forventer endringene`, `NAME forventer endringer` | `NAME αναμένει τις αλλαγές`, `NAME αναμένει αλλαγές` | `NAME oczekuje zmian`, `NAME oczekuje zmiany` |
| According to | `enligt` | `ifølge`, `i henhold til` | `ifølge`, `i henhold til` | `σύμφωνα με`, `κατά` | `według`, `zgodnie z` |
| As stated in | `såsom anges i`, `som anges i` | `som anført i`, `som angivet i` | `som angitt i`, `som fastslått i` | `όπως αναφέρεται σε`, `όπως αναφέρεται στο`, `όπως αναφέρεται στη`, `όπως αναφέρεται στην`, `όπως αναφέρεται στον` | `jak stwierdzono w`, `jak podano w` |
| At a location | `vid`, `på` | `hos`, `ved`, `på` | `ved`, `på`, `hos` | `σε`, `στο`, `στη`, `στην`, `στον` | `w`, `przy` |
| With provenance | `med källa`, `med ursprung` | `med kildeangivelse`, `med oprindelse` | `med kildeangivelse`, `med opphav` | `με προέλευση`, `με πηγή` | `ze wskazaniem źródła`, `ze źródłem` |
| Because | `eftersom`, `därför att` | `fordi`, `da`, `idet` | `fordi`, `da`, `ettersom` | `επειδή`, `διότι`, `καθώς` | `ponieważ`, `gdyż`, `bo` |
| Refer to a source | `jämför`, `se` | `jævnfør`, `se` | `sammenlign`, `se` | `βλέπε`, `πρβλ` | `porównaj`, `zobacz` |


### 18.8 Words in answers

Query answers use the words of the query with values substituted for its
variables. These phrases appear in answer comments and in results of
minimal-change queries.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| In a scenario | `with scenario` | `bij scenario` | `no cenário` | `en el escenario` | `dans le scénario` | `nello scenario` | `im Szenario` |
| No answers | `no answers` | `geen antwoorden` | `sem respostas` | `sin respuestas` | `aucune réponse` | `nessuna risposta` | `keine Antworten` |
| No queries | `no queries` | `geen vragen` | `sem consultas` | `sin consultas` | `aucune requête` | `nessuna interrogazione` | `keine Abfragen` |
| Expectation mismatch | `not as expected` | `afwijking` | `diferente do esperado` | `distinto de lo esperado` | `différent de ce qui était attendu` | `diverso dal previsto` | `weicht von der Erwartung ab` |
| Assumption | `assuming that` | `aangenomen dat` | `assumindo` | `asumiendo` | `en supposant que` | `assumendo` | `unter der Annahme dass` |
| No change needed | `no change is needed` | `geen wijziging nodig` | `nenhuma alteração necessária` | `no se necesita ningún cambio` | `aucun changement nécessaire` | `nessun cambiamento necessario` | `keine Änderung erforderlich` |
| Add a fact | `add` | `voeg toe` | `adicionar` | `añadir` | `ajouter` | `aggiungi` | `hinzufügen` |
| Remove a fact | `remove` | `verwijder` | `remover` | `quitar` | `retirer` | `rimuovi` | `entfernen` |

| Use | Svenska | Dansk | Norsk | Ελληνικά | Polski |
| --- | --- | --- | --- | --- | --- |
| In a scenario | `i scenariot` | `i scenariet` | `i scenario` | `στο σενάριο` | `w scenariuszu` |
| No answers | `inga svar` | `ingen svar` | `ingen svar` | `καμία απάντηση` | `brak odpowiedzi` |
| No queries | `inga frågor` | `ingen forespørgsler` | `ingen spørringer` | `κανένα ερώτημα` | `brak zapytań` |
| Expectation mismatch | `avviker från det förväntade` | `afviger fra det forventede` | `avviker fra forventningen` | `διαφορετικό από το αναμενόμενο` | `niezgodne z oczekiwaniami` |
| Assumption | `under antagandet att`, `förutsatt att` | `under forudsætning af at`, `forudsat at`, `antaget at` | `forutsatt at`, `under forutsetning av at`, `gitt at` | `υποθέτοντας ότι`, `με την παραδοχή ότι` | `przy założeniu że`, `zakładając że`, `zakładając` |
| No change needed | `ingen ändring behövs` | `ingen ændring nødvendig` | `ingen endring nødvendig` | `δεν απαιτείται καμία αλλαγή` | `żadna zmiana nie jest potrzebna` |
| Add a fact | `lägg till` | `tilføj` | `legg til` | `προσθήκη` | `dodaj` |
| Remove a fact | `ta bort` | `fjern` | `fjern` | `αφαίρεση` | `usuń` |


### 18.9 German and Dutch clauses

Write templates as main clauses. In German and Dutch, a condition is a
subordinate clause, and it can use the template's word order or move the
fixed verb immediately after its first place to the end. For example,
`*ein Kind* spielt an *einem Datum*` also matches `das Kind an dem Datum
spielt`, and `*een dossier* heeft in het register polisstatus *een status*`
also matches `het dossier in het register polisstatus een status heeft`. A
separable prefix and the verb are joined at the end of the condition, as in
`die Nachricht ankommt` for `*eine Nachricht* kommt an` and
`het dossier zorgtoeslag aanvraagt` for `*een dossier* vraagt *een toeslag* aan`.
The German prefixes are `ab`, `an`, `auf`, `aus`, `bei`, `ein`, `fest`,
`fort`, `her`, `hin`, `los`, `mit`, `nach`, `vor`, `weg`, `weiter`, `zu`,
`zurück` and `zusammen`; the Dutch ones are `aan`, `af`, `bij`, `door`, `in`,
`mee`, `na`, `om`, `op`, `terug`, `toe`, `uit`, `vast`, `weg` and `samen`. A
comma before the rule's `wenn` or `falls` is allowed. An inline `nicht` or
`niet` can stand anywhere in the clause, as in `het dossier niet geblokkeerd
is` ([Section 7](#7-negation)).

In Dutch, a qualifier drops its `-e` after `een` before a neuter noun, so
`een ander dossier` and `het andere dossier` are one variable; this holds for
`ander`, `nieuw`, `vorig`, `volgend`, `oud`, `eerder` and `later`.

Definite references can share a variable across changes in article and
case, as in `eine andere Person` and `der anderen Person`. The reader tries
the exact phrase first, then common qualifier and noun endings. A variable
id such as `P` makes a reference explicit. A genitive place such as
`*eines Kindes*` also accepts `von Ben`. Contractions such as `am` and
`im` can match their expanded forms. Before a date, `am` can fill
`an *einem Datum*`.

### 18.10 Swedish, Danish, Norwegian, Greek and Polish

These five languages refer back to a variable in their own way:

- Swedish, Danish and Norwegian mark *the* with a suffix on the noun. `en
  person` introduces a variable and `personen` refers back to it, as `ett
  belopp` and `beloppet` do. The suffixes are `-en`, `-et`, `-n`, `-t`, `-a`
  and the plural `-na`, `-ne`, `-ene`, `-arna`, `-erna` and `-orna`. Before a
  qualifier the free article `den`, `det` or `de` also refers back, as in
  `den andra personen` for `en annan person`.
- Greek declines its articles and nouns. A definite phrase refers to the
  variable whose words have the same stems, compared without accents, so
  `τον άνθρωπο` and `του ανθρώπου` refer to `ένας άνθρωπος`.
- Polish has no articles. A form of `pewien` (*a certain*) introduces a
  variable and a form of `ten` (*this*) refers back to it, with the words
  compared by stem: `pewna osoba`, then `ta osoba` or `tej osoby`.

A reference resolves only when exactly one variable of the clause fits it;
otherwise the phrase is a name. A variable id, such as `X`, refers without
any of these rules and is written with Latin capitals in every language.


Below each table of Sections [18.1](#181-sections-and-sentences)–[18.8](#188-words-in-answers),
a second table gives the same rows for these five languages.

## 19. Conformance

A conforming processor MUST accept the documents that Sections
[2](#2-documents)–[13](#13-rdf-data) and [18](#18-languages) describe, in
each of the twelve languages. It MUST raise an error for the constructs that
those sections and [Section 17](#17-not-supported) reject. It MUST give the
answers, unknowns and changes that Sections [5](#5-facts-and-rules)–[12](#12-flip-queries)
define, written as [Section 15](#15-output) specifies. An implementation that
reads only some of the languages conforms for those languages.

[Section 14](#14-compilation-to-ls) is normative for what a proof can
establish. The names of helper relations and the numbering of compiled
clauses are implementation-defined. A proof cites the clauses of the compiled
program it was made from, so a proof checks on another processor only when
both compile the same program. The wording of explanations
([Section 16](#16-explanations)) is informative.

These limits are part of the language, because answers depend on them:

| Limit | Value | Section |
| --- | --- | --- |
| Words after the article of a variable phrase | 6 | [4](#4-sentences) |
| Includes in a chain | 5 | [2](#2-documents) |
| Unbound variables a negation tests at run time | 3 | [7](#7-negation) |
| Levels of an unfolded negation or collection cycle | 8 | [7](#7-negation) |
| Changes in one set of a flip query | 3 | [12](#12-flip-queries) |
| Facts of the changed worlds of a flip query | 200000 | [12](#12-flip-queries) |

Other resource bounds are implementation-defined, as
[LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)
says.

The [Logical English conformance suite](https://eyereasoner.github.io/eyemind/le-conformance/)
has cases for Sections [2](#2-documents)–[17](#17-not-supported). Run them
with `node le-conformance/run.js` or in the
[LE browser runner](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le).
Every `npm test` also scores the Logical English 2 examples that state
expected answers. Passing these tests is evidence of conformance and does not
replace these requirements.

## 20. Security

A processor MUST read an LE document, and any Prolog resource it includes,
as data. No part of either is executed as host code. An include can name a
web address ([Section 2](#2-documents)), so reading a document can make
network requests. A deployment that accepts untrusted documents SHOULD
restrict or disable those requests. It SHOULD also bound the size of the
input, the reasoning work of
[LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds),
the time and the memory. A checked proof establishes the answers under the
compiled rules ([Section 15](#15-output)). It does not establish that the
rules say what the English says, or that the sources of scenario facts are
trustworthy.

## Appendix A. Logisch Nederlands

Logisch Nederlands (LN) is een gecontroleerde taal voor feiten, regels en
vragen. eyemind leest `.le`-bestanden die beginnen met
`de doeltaal is: prolog.` en compileert ze naar Logic Script
(LS) met dezelfde compiler als Logical English (LE). Deze referentie
beschrijft de Nederlandse schrijfwijzen die eyemind ondersteunt. De
betekenis van een gecompileerd programma ligt vast in de specificatie van
Logic Script. Deze bijlage is informatief: waar ze afwijkt van de
Engelstalige secties, gelden die secties. De Engelstalige gids
[Logical English in twelve languages](https://eyereasoner.github.io/eyemind/guides/logical-english)
volgt ook een Nederlands voorbeeld, de mobiliteitsdossiers.

### A.1 Een eerste document

Dit programma trekt uit één score een conclusie over dossier-Milan.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft een loopscore van *een score*.
    *een dossier* haalt de loopdrempel.

de kennisbank mobiliteit bevat:
    dossier-Milan heeft een loopscore van 4.

    een dossier haalt de loopdrempel
        als het dossier een loopscore van een score heeft
        en de score groter dan of gelijk aan 3 is.

vraag loopdrempel is:
    welk dossier haalt de loopdrempel.
```

Bewaar het programma als `loopscore.le` en voer `eyemind loopscore.le` uit.
Het antwoord vult `welk dossier` in met de gevonden naam.

```text
% vraag loopdrempel
dossier-Milan haalt de loopdrempel.
```

### A.2 Documenten en secties

Een document bestaat uit secties. Een sectiekop eindigt op `:`, een zin
op een punt gevolgd door witruimte of het einde van het bestand. Zinnen mogen
over meerdere regels lopen. `%` en `#` beginnen commentaar tot het einde
van de regel. `/* ... */` markeert een blok commentaar.

| Sectiekop | Inhoud |
| --- | --- |
| `de sjablonen zijn:`, `de predicaten zijn:` | Sjablonen, gescheiden door punten of door komma’s aan het einde van een regel of vóór een plaats. |
| `de functies zijn:` | Sjablonen die eindigen op `is *een waarde*`. |
| `de kennisbank NAAM bevat:` | Feiten en regels die voor alle scenario’s gelden. |
| `de ontologie is:` | Soorten en hun relaties, zoals `een student is een persoon.` |
| `de constanten zijn:` | Benoemde waarden, zoals `het tarief is 5.` |
| `de kennisbank NAAM bevat deze bronnen:` | Bestanden die hun sjablonen, feiten, regels, ontologie en constanten leveren. |
| `de kennisbank NAAM bevat deze scenario-bestanden:` | Bestanden die ook hun scenario’s en vragen leveren. |
| `scenario NAAM is:` | Feiten, regels en verwachte antwoorden voor één scenario. |
| `vraag NAAM is:` | Eén zin met de voorwaarden van de vraag. |
| `de prefixen zijn:`, `de RDF-eigenschappen zijn:` | IRI-prefixen en koppelingen tussen RDF-eigenschappen en sjablonen. |

Secties mogen in elke volgorde staan. De compiler verzamelt eerst de
sjablonen. Meerdere `.le`-bestanden op de opdrachtregel vormen samen één
document. Een bron- of scenariolijst bevat bestandsnamen gescheiden door
komma’s en eindigt op een punt. Relatieve paden vertrekken vanuit het
bestand dat ze noemt. De extensie `.le` mag wegvallen. Een bron wordt één
keer gelezen en een keten van insluitingen mag maximaal vijf stappen lang
zijn. De opdrachtregel kan ook HTTP(S)-bronnen lezen. Een regel mag een
label krijgen met `regel NAAM:` ervoor.

### A.3 Sjablonen en waarden

Een sjabloon bestaat uit vaste woorden en plaatsen. Asterisken bakenen
een plaats af. Het sjabloon
`*een dossier* heeft voor *een onderdeel* een score van *een score*`
heeft drie plaatsen in de volgorde dossier, onderdeel en score. De
compiler maakt er een relatie van waarvan de naam de vaste
woorden met underscores verbindt. De woorden in een plaats geven alleen
haar naam. Een lidwoord vooraan, zoals `een` of `de`, telt niet mee.
Verschillende patronen die dezelfde
relatienaam met hetzelfde aantal argumenten opleveren, geven een fout.

Bij het kiezen van een sjabloon vergelijkt eyemind vaste woorden zonder
onderscheid tussen hoofdletters en kleine letters. Een plaats na `dat`
kan zelf een zin bevatten. Zulke sjablonen krijgen voorrang, gevolgd door
de sjablonen met de meeste vaste woorden. Bij gelijkstand komen de
gedeclareerde sjablonen vóór de ingebouwde. Elke plaats moet een geldige
waarde, variabele of zin bevatten. Een foutmelding geeft de bronregel van
een zin waarvoor de compiler geen sjabloon vindt.

| Schrijfwijze | Betekenis in een plaats |
| --- | --- |
| `een dossier`, `elk dossier`, `elke score`, `welk dossier`, `welke score` | Introduceert een variabele. Dezelfde woordgroep verwijst binnen de clausule naar dezelfde variabele. |
| `het dossier`, `de score` | Verwijst naar de variabele met die naam. Een bepaalde woordgroep zonder zo’n variabele is een naam, zoals `de blauwe kaart`. |
| `dossier` zonder lidwoord | Verwijst naar een variabele als de spelling overeenkomt met de introductie, inclusief hoofdletters en kleine letters. Spaties en underscores zijn uitwisselbaar in variabelenamen. |
| `een dossier D`, daarna `D` | Geeft de variabele een naam die ook op zichzelf bruikbaar is. Een losse hoofdletter, eventueel met cijfers, kan zelf een variabele zijn in een regel of vraag. |
| `*een dossier*`, daarna `*het dossier*` | Schrijft een variabele expliciet met asterisken. De vorm werkt overal waar een waarde past, ook in een vergelijking of formule, zoals `*de score* * 2 > 5`. |
| `enig persoon`, `enige score` | In een feit of in de conclusie van een regel: er bestaat er een. Een variabele die geen voorwaarde bindt, wordt een eigen getuige, en een antwoord schrijft die met dezelfde woorden, zoals `enig persoon houdt van katten.` |
| `iemand`, `iets` | Een onbepaald voornaamwoord: een variabele zonder zelfstandig naamwoord. In een feit of conclusie is het een getuige, zoals bij `enig`: `iemand houdt van katten.` |
| `wat`, `wie`, `wanneer`, `waar`, `welk`, `welke` | Introduceert op zichzelf een variabele. |
| `loopafstand`, `"gebruik van vervoer"` | Een naam of tekst. Aanhalingstekens maken de hele inhoud één waarde. |
| `4`, `-2`, `3.5`, `1e3` | Een geheel getal, een exact decimaal getal of een drijvendekommagetal. |
| `ja`, `nee` | Een booleaanse waarde. `"ja"` en `"nee"` zijn tekst. |
| `2026-03-04`, `[2, 3, 4]` | Een kalenderdatum of een lijst van waarden. |
| `het tarief` | De waarde van de gelijknamige constante, tenzij een variabele in de clausule die naam heeft. |

Een plaatsnaam zoals `een score` maakt de waarde leesbaar. Numerieke of
andere vereisten schrijf je als voorwaarden. In een document zonder
asterisken kan een sjabloon dat met `een` begint ook de korte vorm
`een dossier heeft een score` gebruiken. Elke `een` met het woord erna
vormt dan een plaats. Zodra één sjabloon van het document asterisken
heeft, is `een` in de andere sjablonen een gewoon woord. Een tweede formulering van hetzelfde sjabloon kan
volgen na `; synoniem`, met de plaatsen in dezelfde volgorde.

Het ingebouwde sjabloon `*een zaak* is een *soort*`, ook geschreven als
`*een zaak* is van het type *soort*`, gebruikt de relatie `is_a`. De
soort is een naam, tenzij een vraag haar opent met bijvoorbeeld
`welke soort`. In de ontologiesectie zegt `een student is een persoon.` iets
over de soorten `student` en `persoon`. Wie een student is, is daardoor
ook een persoon.

### A.4 Feiten, regels en voorwaarden

Een feit stelt een zin van een sjabloon. Een feit met een variabele geldt
voor elke waarde van die variabele. Een regel bestaat uit een conclusie,
`als` en een of meer voorwaarden. De conclusie volgt wanneer de
voorwaarden gelden. Afzonderlijke regels voor dezelfde conclusie geven
alternatieve manieren om haar af te leiden.

`en` en `of` verbinden voorwaarden. Diepere inspringing groepeert nauwer.
Op hetzelfde niveau leest eyemind van boven naar beneden. Twee opeenvolgende
regels tekst met elk een voorwaarde krijgen impliciet `en` als er geen
verbindingswoord staat. Een tab telt als vier spaties. `alle volgende:`
en `minstens één van:` groeperen de voorwaarden op de meest naar links
uitgelijnde regels eronder met respectievelijk `en` en `of`. `als:` opent
een genummerde lijst met voorwaarden, met bijvoorbeeld `1.` en `2.1.`
aan het begin van een regel, zoals [Sectie 5](#5-facts-and-rules) beschrijft.

Een voorwaarde is een bijzin: ze mag de woordvolgorde van het sjabloon
volgen, of het werkwoord achteraan zetten. Het sjabloon
`*een dossier* heeft in het register polisstatus *een status*` past zo ook
op `als het dossier in het register polisstatus ACTIEF heeft`, en
`*een dossier* vraagt *een toeslag* aan` op `en het dossier zorgtoeslag aanvraagt`
([Sectie 18.9](#189-german-and-dutch-clauses)). `een ander dossier` en
`het andere dossier` zijn dezelfde variabele.

| Voorwaarde | Betekenis |
| --- | --- |
| `het is niet zo dat A` | Slaagt als het programma geen oplossing voor `A` vindt. |
| `het dossier is niet verzekerd`, `het dossier niet verzekerd is` | Hetzelfde, met `niet` in de zin zelf: `het is niet zo dat het dossier is verzekerd`. |
| `voor alle gevallen waarin A geldt dat B` | Slaagt als er geen oplossing voor `A` gevonden wordt waarbij `B` faalt. |
| `conclusie alleen als A.` | Maakt `A` noodzakelijk. Andere regels leveren de conclusie, die wegvalt zodra haar tegengestelde is afgeleid. |

Een negatie neemt de ingesprongen voorwaarden op totdat een verbindingswoord
op dezelfde of geringere inspringing een volgende voorwaarde begint.
Variabelen die alleen binnen de negatie voorkomen, staan daar voor een
willekeurige waarde. In de demoregel hieronder zijn dossier en onderdeel al
gebonden. De laatste voorwaarde zoekt of er voor die combinatie enige
score bekend is.

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier beoordeeld wordt
    en de voorziening voor het onderdeel minstens een grens punten vereist
    en het is niet zo dat
        het dossier heeft voor het onderdeel een score van een score.
```

Een sjabloon kan een expliciete tegengestelde formulering krijgen via
`; tegengestelde:`. Die formulering benoemt een aparte relatie. Bij
`alleen als` kan het falen van de voorwaarde die relatie afleiden
([Sectie 5](#5-facts-and-rules)).

### A.5 Rekenen, datums en lijsten

Een voorwaarde mag een vergelijking bevatten met `=`, `==`, `!=`,
`\=`, `\==`, `<`, `>`, `<=`, `=<` of `>=`. Aan weerszijden kan een
waarde, variabele of formule staan. Een formule gebruikt `+`, `-`, `*`,
`/`, `//`, `mod`, haakjes en de functies `ceiling`, `floor`, `round`,
`truncate`, `integer`, `abs` en `sqrt`. `/` levert een geheel getal
bij een exacte deling van twee gehele getallen en een drijvendekommagetal
als die deling niet exact is. Met een decimaal getal rekent de deling
decimaal. `//` rondt de deling naar beneden af.

In formules ondersteunt eyemind ook de namen en aantallen argumenten van de
[rekenfuncties van Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#52-functions-and-arities),
met minstens één argument per aanroep. `log(X)` geeft de natuurlijke
logaritme en `log(X, B)` gebruikt grondtal `B`.

Een getal met een decimaalpunt zonder exponent, of een RDF-waarde van
het type `xsd:decimal`, is exact. Daardoor geeft `0.1 + 0.2` precies
`0.3`. Wetenschappelijke notatie, `float(X)`, `xsd:float` en
`xsd:double` leveren binaire drijvendekommagetallen.

`round(X)` rondt een decimaal getal af op een geheel getal. Met
`round(X, 2)` kies je twee decimalen. Op een halve stap gaat de
afronding van nul weg. De optionele derde parameter kiest de regel.
`half_up` rondt op een halve stap van nul weg, `half_even` naar het even
getal, `down` naar nul en `up` van nul weg. Zo geeft
`round(-1.005, 2, half_up)` de waarde `-1.01`. Binaire
drijvendekommagetallen ronden standaard op een halve stap naar even af.

| Ingebouwde formulering | Betekenis |
| --- | --- |
| `A is gelijk aan B`, `A verschilt van B`, `A is niet gelijk aan B` | Gelijkheid of ongelijkheid. Bij twee termen verenigt gelijkheid de termen. Een formule kan een variabele aan de berekende waarde binden. |
| `A is groter dan B`, `A is kleiner dan B`, `A is groter dan of gelijk aan B`, `A is kleiner dan of gelijk aan B` | Numerieke vergelijking. `groter of gelijk aan` en `kleiner of gelijk aan` mogen ook. |
| `A valt voor B`, `A valt na B`, `A valt op of voor B`, `A valt op of na B`, `A valt niet voor B` | Volgorde van kalenderdatums. |
| `A valt N dagen na B` | Rekent de derde waarde uit twee bekende waarden. `dag` kan ook worden gebruikt. |
| `A zit in B`, `de lengte van A is B` | Lidmaatschap van een lijst en haar lengte. |
| `A is de omkering van B`, `A gevolgd door B geeft C` | Een lijst omkeren en twee lijsten aaneenschakelen. |
| `A heeft B als eerste element en C als rest` | Verbindt een lijst met haar eerste element en resterende lijst. |
| `A is bekend` | Test of `A` geen vrije variabele is. |
| `het minimum van A en B is C`, `het maximum van A en B is C` | Berekent de kleinste of grootste van twee waarden. |

Een functiesjabloon zoals `het dubbele van *een getal* is *een waarde*`
kan in een plaats of formule worden gebruikt zonder `is` en de
resultaatplaats. De functieaanroep bepaalt dan de gebruikte waarde
([Sectie 6](#6-functions)).

Een aggregaat verzamelt een waarde per oplossing van de ingesprongen
voorwaarden. Dezelfde waarde kan meer dan één keer meetellen.

```text
een totaal is de som van elke score waarvoor
    het dossier heeft voor een onderdeel een score van de score
```

Schrijf op dezelfde manier `het aantal`, `het gemiddelde`,
`het minimum`, `het maximum` of `de lijst` na `is`. Zowel `elk` als
`elke` kan de te verzamelen variabele introduceren. Bij nul oplossingen
zijn som en aantal `0` en is de lijst leeg. Gemiddelde, minimum en
maximum geven dan geen resultaat. `de lijst` bewaart de volgorde waarin
de oplossingen zijn gevonden.

### A.6 Scenario’s en vragen

Een scenario geeft een situatie met eigen feiten en regels. De kennisbank
geldt in elk scenario. De feiten en regels die in een scenario staan,
gelden alleen in dat scenario. Elke vraag wordt per scenario uitgevoerd.
Een document zonder scenario voert elke vraag één keer uit.

Een vraag bestaat uit één zin met voorwaarden. `welk` of `welke` kan een
variabele introduceren. Het voorvoegsel `voor welk dossier:` doet dat
vóór de voorwaarden, die er daarna naar verwijzen met `het dossier`. Een zin zonder variabelen vraagt of de
voorwaarden gelden. Een scenario kan verwachte antwoordzinnen bevatten
met `NAAM verwacht antwoorden [...].`, waarbij `NAAM` de naam van de
vraag is. Laat de slotpunt weg in de verwachte antwoordzinnen. De
vergelijking gebruikt de verzameling antwoorden. Bij afwijkende
antwoorden verschijnt een opmerking onder de vraag.

```text
scenario dossier-Milan is:
    dossier-Milan heeft een loopscore van 4.
    loopscore verwacht antwoorden ["dossier-Milan heeft een loopscore van 4"].

vraag loopscore is:
    dossier-Milan heeft een loopscore van welke score.
```

Dit fragment gebruikt het sjabloon voor de loopscore uit het eerste
voorbeeld. Een lege verwachting `[]` zegt dat de vraag geen antwoorden
hoort te geven. Verwachtingen voegen geen feiten toe aan het dossier.

### A.7 RDF-gegevens

Een LN-programma kan naast zijn `.le`-bestanden RDF-data lezen. De
prefixsectie geeft IRI’s korte namen. De sectie met RDF-eigenschappen
koppelt een gedeclareerd sjabloon aan een eigenschap.
Het ingebouwde sjabloon `*een zaak* is een *soort*` kan ook worden
gekoppeld. Elke triple met een gebonden eigenschap vult het onderwerp
op de eerste plaats en het object op de tweede plaats in. Een sjabloon met
twee plaatsen leest uit alle grafen. Een sjabloon met drie plaatsen leest
uit benoemde grafen en zet de graafnaam op de derde plaats. Het feit geldt
in elk scenario.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft loopscore *een score*.

de prefixen zijn:
    ex is https://example.org/.

de RDF-eigenschappen zijn:
    *een dossier* heeft loopscore *een score* is ex:loopscore.

vraag scores is:
    welk dossier heeft loopscore welke score.
```

Schrijf de gegevens bijvoorbeeld als Turtle.

```turtle
@prefix ex: <https://example.org/> .
ex:milan ex:loopscore 4 .
```

Met die bestanden als `scores.le` en `scores.ttl` geeft
`eyemind scores.le scores.ttl` het antwoord
`ex:milan heeft loopscore 4.`. IRI’s blijven IRI’s. RDF-strings worden
tekst, getallen worden waarden en `xsd:date` wordt een datum. Een
`xsd:boolean` met `true` of `1` komt overeen met `ja` in een regel.
`false` en `0` komen overeen met `nee`. Met aanhalingstekens zijn
`"ja"` en `"nee"` tekst. Een goedgevormde `cdt:List`-literal van de
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html) wordt
de lijst van de waarden van zijn elementen. Een `cdt:Map`-literal wordt de
lijst van zijn `[sleutel, waarde]`-paren, en `null` de naam `null`. Een
regel leest ze met de lijstvoorwaarden, zoals `[T, W] zit in de tabel` in
het [voorbeeld met uurwaarden](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le).
Dezelfde dataconversie geldt in LN en LE ([Sectie 13](#13-rdf-data)). Met `--stream-messages` wordt elk
RDF-bericht afzonderlijk beoordeeld met de andere RDF-input als
achtergrond. Zijn antwoorden beginnen met `% bericht N`. RDF-profielen
zoals `--owl2rl` draaien in een afzonderlijke run.

### A.8 Benoemde en geciteerde grafen

Gebruik een derde plaats om een gegeven samen met zijn graafnaam op te
vragen. [Voorbeeld met benoemde grafen](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-nl-le)

```text
de RDF-eigenschappen zijn:
    *een persoon* heeft een loopscore van *een score* in *een graaf* is ex:walkingScore.
```

Een LN-programma kan ook `.n3`-gegevens lezen. Een geciteerde graaf
`{ ... }` kan onderwerp of object zijn van een triple. Koppel de
eigenschap van die triple aan een sjabloon met twee plaatsen en zoek
zo de graaf op. Test dan een triple in de graaf met:

```text
de graaf bevat de triple (ex:milan, ex:walkingScore, 4)
```

Elke positie van de triple kan een variabele zijn. De inhoud blijft
binnen de geciteerde graaf. LN weigert N3-regels en N3-vragen op het
hoogste niveau van zo'n gegevensbestand. Het
[voorbeeld met een geciteerd rapport](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-nl-le)
gebruikt dit.

### A.9 Bronnen, aannames en wijzigingen

De uitbreidingen van Logical English 2 hebben in LN Nederlandse
woorden. Ze betekenen hetzelfde als in LE (Secties [2](#2-documents),
[7](#7-negation), [11](#11-abduction) en [12](#12-flip-queries)).

Een feit kan zijn bron en herkomst meekrijgen, elk na een komma.

| Schrijfwijze | Betekenis |
| --- | --- |
| `, volgens BRON` | De bron van het feit. |
| `, zoals vermeld in DOCUMENT op VINDPLAATS` | Het document van het feit. `op VINDPLAATS` mag wegvallen. |
| `, omdat "..."`, `, vergelijk "..."` | Een toelichting die niets aan het bewijs verandert. |
| `scenario NAAM is, zoals vermeld in DOCUMENT:` | Het standaarddocument van de feiten van het scenario. |
| `regel NAAM met herkomst DOCUMENT, vergelijk "...":` | De herkomst van een regel. Die verandert niets aan het bewijs. |
| `DOCUMENT is gepubliceerd op "..."`, `de tekst van DOCUMENT staat op "..."` | Waar een document staat. eyemind slaat de zin over. |

De bron van een feit is die na `volgens`, anders zijn document. Een
voorwaarde `C volgens S` slaagt als `C` volgt uit de kennisbank en uit
alleen die scenariofeiten waarvan de bron toelaatbaar is onder `S`. Het
ingebouwde sjabloon `*een bron* is toelaatbaar onder *een kader*` geldt
voor een bron onder zichzelf, en verder zoals de feiten en regels zeggen.
Een scenariofeit zonder bron is nooit toelaatbaar. Als de vaste woorden
van een sjabloon zelf `volgens` bevatten, leest eyemind de voorwaarde
eerst als dat sjabloon.

Een zin van een aanneembaar sjabloon mag worden aangenomen als het
programma hem niet kan bewijzen. Na `;` maakt een van deze woorden een
sjabloon aanneembaar: `aanneembaar`, `onbekend`, `aangenomen`,
`beoordeeld`, `open norm` of `evaluatief`. Ook de Engelse woorden van LE
blijven geldig. `het is onbekend of ZIN.` maakt de zinnen die `ZIN`
beschrijft aanneembaar, in de kennisbank of in één scenario.
`het mag niet waar zijn dat C.` is een integriteitsbeperking. Met de
aannames van een antwoord mag `C` niet gelden. Een scenario ontkent een
zin met `het is niet zo dat ZIN.`. Die zin wordt dan niet aangenomen.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft een verklaring van een arts; aanneembaar.
    *een dossier* is volledig.
    *een dossier* heeft een score.

de kennisbank mobiliteit bevat:
    een dossier is volledig
        als het dossier een score heeft
        en het dossier een verklaring van een arts heeft.

scenario dossier-Milan is:
    dossier-Milan heeft een score.
    volledig verwacht antwoorden ["dossier-Milan is volledig"]
        en onbekenden ["dossier-Milan heeft een verklaring van een arts"].

vraag volledig is:
    welk dossier is volledig.
```

Omdat de sjablonen asterisken gebruiken, is `een arts` hier gewone tekst.
Het antwoord rust op een aanname, die onder het antwoord staat.

```text
% vraag volledig bij scenario dossier-Milan
dossier-Milan is volledig.
% aangenomen dat dossier-Milan heeft een verklaring van een arts
```

Een antwoord met meer mogelijke aannames krijgt een regel per verzameling.
Elke volgende begint met `% of aangenomen dat`. Een verwachting met
`en onbekenden [...]` noemt ook de aannames waarop de antwoorden rusten.
Met `en eventuele onbekenden` vergelijkt eyemind alleen de antwoorden.
Zonder een van beide horen de antwoorden op geen enkele aanname te rusten.
`--explain` legt geen antwoorden uit die op aannames rusten.

Een vraag
`welke minimale wijziging van het scenario zorgt ervoor dat DOEL`
zoekt de kleinste verzamelingen wijzigingen aan de scenariofeiten
waarna `DOEL` zonder aannames geldt. Een wijziging voegt een feit toe of
verwijdert er een. Het feit hoort bij een sjabloon met `; beoordeeld`,
`; open norm` of `; evaluatief`. Zonder zulke markeringen hoort het bij
een sjabloon dat geen regel afleidt en geen functie is. Een verzameling
telt hoogstens drie wijzigingen. Elk antwoord noemt de wijzigingen,
verbonden met `en`, zoals `voeg toe: stern is geringd` of
`verwijder: stern is geringd`. Is er niets te wijzigen, dan luidt het
antwoord `geen wijziging nodig`. `NAAM verwacht wijzigingen [["voeg toe: ..."]].`
legt de verwachte verzamelingen vast.

Een voorwaarde `prolog DOEL` voert een Prolog-doel uit, zoals in LE.
`prolog` en de Prolog-syntaxis blijven onvertaald.

### A.10 Compilatie naar Logic Script

Vaste feiten zonder variabelen worden LS-feiten. Een feit met een
variabele wordt een achterwaartse regel met `true` als voorwaarde.
Gewone regels worden achterwaartse regels (`implied_by`).
Recursieve groepen kunnen voorwaarts worden uitgevoerd als de
voorwaarden alle variabelen van de conclusie binden. Met scenario’s
krijgen de relaties het scenario als eerste argument en kiest een
vraag dat scenario vóór haar voorwaarden.

Een vraag levert intern `struct('le:answer', Naam, Scenario, ...)`
met het scenarioargument wanneer er scenario’s zijn. De resterende
argumenten zijn de antwoordvariabelen van de vraag. De namen met
voorvoegsel `le:` komen van de gedeelde compiler. `--program` schrijft
het volledige gecompileerde LS-programma als JavaScript
([Sectie 14](#14-compilation-to-ls)).

### A.11 Antwoorden, uitleg en bewijzen

Standaard schrijft de CLI antwoordzinnen met per vraag de kop
`% vraag NAAM` of `% vraag NAAM bij scenario SCENARIO`. De waarden
vervangen de variabele woordgroepen in de vraag. Een open
variabele verschijnt als `_`. Een vraag zonder resultaten krijgt de
regel `% geen antwoorden`. Als een verwachting verschilt van de
gevonden antwoorden, volgt een regel die begint met `% afwijking:`.

| Opdrachtregeloptie | Resultaat |
| --- | --- |
| `--to le` | Schrijft de Nederlandse antwoordzinnen van een LN-programma. |
| `--to eyemind` | Schrijft de antwoordtermen in Logic Script-vorm. |
| `--explain` | Leest de afleiding uit een gecontroleerd bewijs en schrijft haar in het Nederlands. `omdat` begint de redenen, `en` voegt redenen toe en inspringing toont onderliggende afleidingen. |
| `--proof` | Schrijft een bewijsdocument in JavaScript-vorm voor de antwoorden van het gecompileerde programma. |
| `--check-proof BESTAND` | Controleert een bewijs tegen het programma dat uit dezelfde invoer wordt gecompileerd. |
| `--prove-and-check` | Maakt een bewijs en schrijft het controlerapport. |

De uitleg volgt de afleiding in het bewijs. Een regel die een voorwaarde
afleidt, kan haar verder toelichten. Binnen een ontkenning behoudt
een open variabele haar formulering uit de regel, zoals `een einddatum`
en daarna `de einddatum`, of haar naam, zoals `E`. Bij een eindfeit
stopt de inspringing. `--explain` is een eigen uitvoermodus, net als `--proof`
en `--check-proof`. De bewijscontrole bevestigt de antwoorden onder de
ingevoerde feiten en regels. Of die feiten en regels de bedoelde praktijk
weergeven, beoordelen de mensen die het programma opstellen. De
[LS-specificatie](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)
beschrijft de bewijscontrole.

### A.12 Gebruik vanuit JavaScript

`compileLe(inputs, io)` neemt paren `[tekst, bestandsnaam]` aan en
levert onder meer `program` en `text`, de gecompileerde LS-bron.
`run(loaded.program)` beantwoordt de vragen. `writeLe(result, loaded)`
schrijft de antwoorden in de taal van het geladen document. Voor
insluitingen kan `io` de functies `readFile` en `readDocument` leveren.
Het voorbeeld
[mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
geeft een compleet programma met opgeslagen antwoorden, bewijs en
controlerapport.
