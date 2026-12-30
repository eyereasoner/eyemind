# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logical English (LE) specification

```text
Title:      Logical English input for Logic Script
Version:    eyemind 1.4.10
Date:       2026-12-30
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Logical English (LE) expresses rules in controlled natural language.
Templates define the sentences a document can use. A processor evaluates
queries against a knowledge base and any named scenarios.

This specification defines the `.le` syntax in ten languages, its
translation to Logic Script (LS), and the representation of answers,
assumptions, scenario changes and explanations.

**Status of this document**

This is the LE specification for the eyemind release identified above.
The [conformance requirements](#19-conformance) define what an
implementation can claim. The [conformance suite](https://eyereasoner.github.io/eyemind/le-conformance/)
provides executable tests for a selection of those requirements.

**Related specifications** · [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
· [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)
· [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC)

## Table of contents

- [1. Scope and conventions](#1-scope-and-conventions)
  - [1.1 Scope](#11-scope)
  - [1.2 Requirements and notation](#12-requirements-and-notation)
  - [1.3 Terminology](#13-terminology)
- [2. Documents](#2-documents)
- [3. Templates](#3-templates)
- [4. Sentences](#4-sentences)
- [5. Facts and rules](#5-facts-and-rules)
  - [5.1 Lists of values](#51-lists-of-values)
  - [5.2 Conditions of a section](#52-conditions-of-a-section)
  - [5.3 Write-backs](#53-write-backs)
  - [5.4 Amount phrases](#54-amount-phrases)
- [6. Functions](#6-functions)
- [7. Negation](#7-negation)
  - [7.1 Reasoning by cases (extension)](#71-reasoning-by-cases-extension)
- [8. Embedded Prolog](#8-embedded-prolog)
- [9. Arithmetic, comparisons and built-in templates](#9-arithmetic-comparisons-and-built-in-templates)
- [10. Scenarios, queries and expected answers](#10-scenarios-queries-and-expected-answers)
- [11. Abduction](#11-abduction)
- [12. Flip queries](#12-flip-queries)
- [13. RDF data](#13-rdf-data)
  - [13.1 Quoted graphs](#131-quoted-graphs)
- [14. Compilation to LS](#14-compilation-to-ls)
- [15. Output](#15-output)
- [16. Explanations](#16-explanations)
- [17. Not supported](#17-not-supported)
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
  - [18.10 Swedish, Danish and Polish](#1810-swedish-danish-and-polish)
- [19. Conformance](#19-conformance)
- [20. Security](#20-security)
- [21. Quantity models](#21-quantity-models)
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

## 1. Scope and conventions

### 1.1 Scope

[Logical English](https://github.com/LogicalContractsOrg/LogicalEnglish)
is a controlled natural language developed by Robert Kowalski, Jacinto
Dávila, Miguel Calejo, Galileo Sartor and colleagues for executable legal
and business rules.

**Core language.** This specification covers the common core of
[LE 1.0](https://github.com/LogicalContractsOrg/LogicalEnglish/blob/main/le_syntax.md)
and [Logical English 2](https://github.com/LogicalContractsOrg/LogicalEnglish2)
and the ten languages in [Section 18](#18-languages). For the shared
core, upstream implementations determine correct behavior through
examples with expected answers. This document identifies departures.

**Extensions.** eyemind adds [indefinite pronouns](#4-sentences),
[`some` witnesses](#5-facts-and-rules), [inline negation](#7-negation),
[reasoning by cases](#71-reasoning-by-cases-extension),
[RDF data](#13-rdf-data) and [quantity models](#21-quantity-models).

**Dependencies.** The [LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC)
defines compiled programs, proofs and proof checking. The
[Prolog specification](https://eyereasoner.github.io/eyemind/PL-SPEC)
governs included Prolog resources ([Section 2](#2-documents)).
A standalone `.pl` file is a Prolog program.

**Informative material.** Command-line options, exit codes, library APIs
and browser interfaces are outside the scope of this specification.
References to `--explain` and `compileLe` illustrate one implementation.
[Appendix A](#appendix-a-logisch-nederlands) is informative. The normative
sections take precedence over that appendix.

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

**Metasyntax.** Code blocks marked `text` show LE source or output.
English keywords apply unless [Section 18](#18-languages) specifies
a localized form.

| Symbol | Meaning |
| --- | --- |
| `NAME` | A name chosen by the author |
| `C`, `D`, `S` | Conditions and sentences |
| `A`, `B`, `N` | Values or variable phrases |

### 1.3 Terminology

- **Section**: a part of a document whose header ends in `:`
  ([Section 2](#2-documents)).
- **Template**: a sentence pattern of words and places; each template is a
  relation ([Section 3](#3-templates)).
- **Place**: a phrase between asterisks in a template, filled by a term
  ([Section 4](#4-sentences)).
- **Variable phrase**: a phrase that introduces a variable (`a person`) or
  refers back to one (`the person`) ([Section 4](#4-sentences)).
- **Knowledge base**: the facts and rules that hold in every scenario
  ([Section 2](#2-documents)).
- **Scenario**: a named set of facts, rules and expected answers, in which
  every query is answered
  ([Section 10](#10-scenarios-queries-and-expected-answers)).
- **Witness**: the value a `some` phrase gives an existing thing in a fact or
  conclusion ([Section 5](#5-facts-and-rules)).
- **Assumable template**: a template whose unproved sentences an answer can
  assume; the assumed sentences are the answer's **unknowns**
  ([Section 11](#11-abduction)).
- **Source**: the document or authority a scenario fact names
  ([Section 2](#2-documents)).
- **Language**: the language a document's declaration selects
  ([Section 18](#18-languages)).

## 2. Documents

**Language selection.** A declaration precedes the document’s sections.
The English declaration is `the target language is: prolog.`
[Section 18](#18-languages) defines the other declarations.

1. Inspect the directly supplied `.le` documents in input order.
2. Select the language of the first explicit declaration. If none of
   those documents declares a language, select English.
3. Apply that language to included files.
4. Require every explicit declaration to agree with the selected language.

**Document structure.** A document consists of a sequence of sections.
Each section begins with a header ending in `:`.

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

Section markers (`section NAME is:`, `section NAME applies where:` of
[Section 5.2](#52-conditions-of-a-section), `the annexes to the contract are:`) and
labels (`rule NAME:`) name sections and rules for the system predicates of
[Embedded Prolog](#8-embedded-prolog). Sections may come in any order, a
template may be used before its declaration, and several `.le` files are read
as one document.

As in LE2, an include is a path relative to the including file or a web
address, `.le` optional. Each file is read once; a chain of includes stops at
five. (The library reads includes through the `io.readFile` and
`io.readDocument` given to `compileLe(inputs, io)`.)

A Prolog resource, a `.pl` file, contributes its clauses `Head.` and
`Head :- Body.`, compiled as the
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) compiles a
program's clauses, built-in predicates (arithmetic, comparisons, negation,
`aggregate_all`, ...) included. Its directives and requests are skipped. Its
rules run backward, as Prolog runs them for LE: a call's bindings reach the
rule body and group an `aggregate_all`. A variable occurring only in a
negation stands for any value there. `fresh/1` in a resource is an error.

eyemind skips `the facts background includes these resources: ...`, which
names programs that help an assistant read facts from a text; as in LE2,
answers do not depend on them.

LE2's provenance syntax lets a fact name a source and a rule label carry an
annotation:

- trailers after a fact, each after a comma: `, according to SOURCE`,
  `, as stated in DOCUMENT at LOCATOR`, `, because "..."` and
  `, confer "..."`;
- `scenario NAME is, as stated in DOCUMENT:`, the default document of the
  scenario's facts;
- `rule NAME with provenance DOCUMENT, confer "...":`;
- `DOCUMENT is published at "..."` and `the text of DOCUMENT is at "..."`,
  which eyemind skips.

A fact's source is its `according to` value, else its stated document, else
the scenario's default document. Source-scoped conditions
([Section 7](#7-negation)) use it to select the scenario facts they read.

A sentence, which may span lines, ends with a full stop followed by white
space or the end of the file. `%` or `#` comments run to the end of the line;
`/* ... */` is a block comment. Section and template words are compared
without case.

A token is:

- a word of letters, digits and underscores, joined by hyphens or apostrophes
  (`JE-201`, `don't`), with a final `'s` as a word of its own;
- a number (`42`, `3.14`, `1,000,000`) or a date (`2021-10-09`);
- a quoted text (`"..."` or `'...'`);
- a web address (`https://example.org/a::b`), up to white space and without a
  final `.`, `,`, `;` or `:`;
- a date followed at once by a time (`2018-06-29T10:30:00Z`,
  `2018-06-29:00:00`);
- or a punctuation sign.

Web addresses and dates with a time are words of a name, as written; only a
date has a calendar meaning. In indentation a space counts one and a tab four,
as in LE's editor.

## 3. Templates

A template consists of literal words and **places**. The processor
selects a single convention for the entire document.

| Condition | Place recognition |
| --- | --- |
| At least one template contains an asterisk | A phrase delimited by asterisks, such as `*a person*`, is a place. Outside the delimiters, `a` and `an` are literal words. |
| No template contains an asterisk (LE1) | In a template beginning with `a` or `an`, each such article and the following word form a place. All words in other templates are literal. |

**Example.** Under the LE1 convention, `a person has a balance` has
two places. The template `the applicant has a good credit score` has
none. In the following document, the first two templates use asterisks,
so the third template consists entirely of literal words.

```text
the templates are:
    *a person* acquires British citizenship on *a date*,
    *a person* says that *a sentence*,
    a person has a balance.
```

Each template is a relation named by its words joined with underscores, its
places the arguments in order: `acquires_British_citizenship_on/2`,
`says_that/2`, `has/2`. A name that is an LS primitive or control, or `date`,
gets the prefix `le_`. Two templates with different words for one name and
arity are an error. A place after the word `that` holds a sentence.

LE2's additions follow a template after `;`:

| Addition | Meaning in eyemind |
| --- | --- |
| `; synonym TEMPLATE` | A second wording of the same relation, with its places in the same order. |
| `; opposite: TEMPLATE`, `; opposite TEMPLATE` | The wording of a separate relation, concluded only by its own rules and by `only if` rules. |
| `; assumable`, `; unknown`, `; assumed` | Marks the template as assumable. See [Abduction](#11-abduction). |
| `; judged`, `; open textured`, `; evaluative` | Marks the template as assumable and as eligible for changes in [flip queries](#12-flip-queries). |
| `; undefined`, `; scenario element` | Marks the template as eligible for changes in [flip queries](#12-flip-queries). |
| `; memorable`, `; memoised`, `; memoized`, `; cached`, `; one value`, `; single valued`, `; image ...` | Accepted annotations with no effect on answers. |
| `; chain of: TEMPLATE` | The template holds along a chain of TEMPLATE's sentences. |

Other additions, such as `; prepositional` and `; via service NAME`, are
errors.

A chain template and its base both have two places, the thing first and its
cause, or the next thing of the chain, second; other arities are an error. The
addition declares the base if no template does. With C the template's relation
and B the base's,

```text
the templates are:
    *an event* is caused directly by *an event*.
    *an event* is caused directly or indirectly by *an event*; chain of: *an event* is caused directly by *an event*.
```

stands for the two rules `C(X, Y) if B(X, Y)` and
`C(X, Y) if B(X, Z) and C(Z, Y)`, as in LE2. They are recursive, so they reach
their fixpoint ([Section 14](#14-compilation-to-ls)), and a cycle in the facts
ends.

## 4. Sentences

**Template resolution.** A candidate matches only if its literal words
occur in order and each place consumes at least one token with balanced
brackets. The processor applies the following priorities.

1. Prefer templates with a `that` place.
2. Within each group, prefer templates with more words.
3. At equal priority, prefer a declared template over a built-in one.
4. Select the first match for which every place contains a valid term.

If no template matches, the processor reports an error that quotes the
sentence.

**Terms.** The tokens in each place denote one term.

- Numbers are integers, exact decimals or binary floats. A leading `-` negates
  a number; commas may group thousands.
- A date is the compound `date(Year, Month, Day)`.
- Unquoted, `true` and `false` are booleans; quoted, they are text. A quoted
  text is a name.
- `[A, B, C]` is a list of terms.
- `a`, `an`, `some`, `each` or `which`, followed by at most six words,
  introduces a variable: `a person`, `a second date`. The same phrase again is
  the same variable. `another person` is `an other person`, so
  `the other person` refers to it.
- `the` and the words of a variable introduced earlier in the clause refer to
  it. As in LE2, a definite phrase that refers to no variable is a name,
  article included, and names the same thing everywhere: `the UK`,
  `the white rabbit`.
- Variable phrases with an article are compared without case; without one,
  they must match the introduction's spelling, capitals included. Spaces and
  underscores are interchangeable in variable phrases.
- A phrase ending in an id names its variable by the id: `a person X` is the
  variable `X`, and `X` alone then refers to it. Ending an introducing phrase,
  an id is an ASCII capital with optional digits; a word of up to six
  characters that starts with a capital and has only capitals, digits and
  underscores, except `UK`; or a capital followed by up to two ASCII letters
  or digits, as in `a number MyD`.
- In a rule or query, a bare capital with optional digits, such as `L` or
  `T1`, can introduce a variable; in a fact it is a name. A bare acronym such
  as `GST` or a proper name such as `Bob` is a name unless it already refers
  to a variable of the clause.
- `*a name*`, LE2's explicit variable, is that phrase's variable, introduced
  or referred to, and a term wherever one fits, also in comparisons and
  formulas: `*the weight* * 2 > 7`.
- A lone `which`, `what`, `who`, `when` or `where` introduces a variable.
- An indefinite pronoun (in English `someone`, `somebody` or `something`)
  introduces a variable, and the same pronoun again in the clause refers to
  it. It implies no gender, number or noun: Portuguese
  `alguém gosta de gatos.` says that someone, one being or more, likes cats.
  This is an eyemind addition;
  [Section 18.3](#183-articles-variables-and-values) gives each language's
  pronouns.
- A phrase that names a constant of `the constants are:` is its value, unless
  a variable of the clause has that name.
- Other words are a name as written, such as `Socrates` or `cash at bank`.
  After its first word, a name may hold words in brackets, as in
  `Core Statistical Areas (Branch)`; other brackets make a formula.
- In the last place of a sentence, words with commas between them are one
  name, written with the commas, when no other reading of the place fits:
  `the kind of field 3 is land, lawns, or animals.`

In a `that` place, a sentence is a term: its template's relation with its
arguments, as data.

## 5. Facts and rules

A knowledge base or scenario contains facts and rules. A rule has the
form `conclusion if conditions.` The conclusion matches either a declared
template or the type template `*an object* is a *type*`. The latter denotes
`is_a/2` and takes a name as its type argument. The processor ignores a
trailing LE2 `; image ...` annotation.

**Generic facts.** A variable in a fact ranges over all values. For
example, `a person likes cats.` states that everyone likes cats.

**Ontology facts.** In an ontology, a subject beginning with `a` or `an`
denotes a kind. For example, `a student is a person.` states
`is_a('student', 'person')`. Each such ground fact `b is a c` implies
that every instance of `b` is an instance of `c`.

**Existential witnesses.** A `some` phrase in a fact or rule conclusion
asserts existence. If no condition binds the variable it introduces,
the processor represents that variable by the witness term
`le:some(Article, Noun, N, Others)`.

| Argument | Value |
| --- | --- |
| `Article` | Introducing article or pronoun |
| `Noun` | Introducing noun, or the empty string for a pronoun |
| `N` | Witness number in program reading order |
| `Others` | Other variables of the clause, ordered by variable name |

Each rule instance has its own witness. The answer writer renders the
witness using its introducing words.

**Examples.** The fact `some person likes cats.` denotes
`likes(le:some('some', 'person', 1, []), 'cats')`. It does not imply
`42 likes cats`. The answer is `some person likes cats.`

The pronoun in `someone likes cats.` gives
`likes(le:some('someone', '', 1, []), 'cats')`. The answer is
`someone likes cats.`

The following rule creates a witness for each human.

```text
a person has some parent as parent
    if the person is human.
```

For each human `P`, the conclusion is
`has_as_parent(P, le:some('some', 'parent', N, [P]))`.

**Conditions and queries.** In these positions, `some` reads as `a` and a pronoun
introduces an ordinary variable. Each language has its own words for `some`
([Section 18.3](#183-articles-variables-and-values)).

For these witnesses eyemind departs from LE2, which reads `some` in a fact or
conclusion as `a`, for each value, warns about every fact with a variable, and
recommends not writing `some` there
([LE2 language reference, 6.3](https://le2.logicalcontracts.com/docs/user/reference/language#63-a-variable-in-a-fact-each-not-one));
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)
discusses it. Both read `a` and `an`, and `some` in conditions and queries, as
ordinary variables.

`Head only if Body.` makes Body necessary for Head, as in LE2: it concludes
the opposite of Head (the template's `; opposite` wording, or else an internal
relation) when it is not the case that Body. The other rules of Head's
relation then conclude a base relation, and Head holds when the base holds and
its opposite does not.

Conditions are joined by `and` and `or`. A connective has its line's
indentation, even mid-line, and a line break without a connective joins two
condition lines with `and`. As in LE, the conditions are split at the least
indented connectives, joined from the top down, and each part is read the same
way, so deeper indentation binds tighter. With every connective at one
indentation, this rule means *(resident or citizen) and adult*:

```text
a person is eligible
    if the person is a resident
    or the person is a citizen
    and the person is an adult.
```

With `and` indented deeper, it means *resident or (citizen and adult)*:

```text
a person is eligible
    if the person is a resident
    or the person is a citizen
        and the person is an adult.
```

LE1 rejects different connectives at one indentation; eyemind reads them from
the top down, as LE2 does. A body may start with `and` after `if`, as some LE1
programs write it.

A condition is a sentence of a template, a comparison, or one of these forms,
each of which takes the following lines up to the next line that starts with a
connective at the same or a lesser indentation:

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

LE2 also groups conditions without connectives: `any of`, `either` or
`at least one of` (joined with `or`) and `all of` (joined with `and`), each
followed by `:` or a line break, join the conditions on the lines below, one
per line at the least indentation.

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
`or`, after an optional `;`, joins it to the next item of its level; an item
without one joins with `and`. An item `either:`, `any of:`,
`at least one of:`, `all of:` or `it is not the case that:` stands for the
items numbered below it, joined as the group says, or denied.

An aggregate collects one value per solution of its conditions, so a value
found twice counts twice. Numeric aggregates sort the values in Logic Script's
standard order; list collections keep search order. The result phrase is the
phrase before `is the` or `is a collection of`, after any connective.

### 5.1 Lists of values

A condition whose sentence ends with `any of the following:`,
`none of the following:`, `all of the following:` or
`each of the following:`, followed by one value a line, is a list of values,
as in LE2:

```text
we will pay for a loss
    if the loss is caused by any of the following:
        fire;
        storm; or
        escape of water
    and it is not the case that
        the loss is excluded.
```

Each value completes the sentence before the phrase. A value is its line
without a final `;`, `,`, `; or` or `; and`, and without a marker `(a)`,
`(1)`, `(iv)` or `a)` of up to four characters before it; its commas and its
`or` stay in it. `any of` is the completed sentences joined by `or`,
`none of` the negation of that disjunction, and `all of` and `each of` the
completed sentences joined by `and`. When conditions before the sentence share
its line, the sentence starts after the last connective that lets every
completed sentence match. A list with no value is an error.

A constant whose value is a list ([Section 4](#4-sentences)) is a named list:
`the loss is caused by any of the named perils` is the sentence with a fresh
variable in the place of the phrase, and `member(V, LIST)`; `none of` denies
that conjunction. A phrase `any of` or `none of` that names no list constant
is read as words.

### 5.2 Conditions of a section

`section NAME applies where: CONDITIONS.` names a section, as
`section NAME is:` does ([Section 2](#2-documents)), and gives conditions that
every rule and fact of the section shares, up to the next section marker or
knowledge base:

```text
section buildings applies where:
    a loss is to a property
    and the property is part of the buildings.

a loss is a buildings loss.

a loss is excluded if the loss is caused gradually.
```

A rule reads the section's conditions after its conclusion and before its own
conditions, so its conditions can refer to their variables (`the property`).
In the section's conditions, `a` or `an` followed by the words of a variable
of the rule's conclusion refers to that variable; other phrases with `a` or
`an` introduce variables, as anywhere. A fact of the section becomes a rule
with the section's conditions. Write-backs ([Section 5.3](#53-write-backs))
do not take them. A section without conditions is an error.

### 5.3 Write-backs

A write-back, `rule NAME does not apply if CONDITIONS.`, limits the rule
labelled `NAME` (`rule NAME:`, [Section 2](#2-documents)): that rule's
conditions are followed by `it is not the case that CONDITIONS`, as in LE2.
The write-back's conditions are read in the limited rule, after its own, so
`the property` refers to that rule's variable.

```text
rule vehicles:
a claim is excluded if
    the claim concerns a property
    and the property is a vehicle.

rule farm_vehicles:
rule vehicles does not apply if
    it is not the case that the property is licensed for public roads.
```

A labelled write-back can be limited in turn: the conditions of a write-back
that limits it go inside the negation it adds, after its own conditions.
`rule NAME does not apply.` removes the rule `NAME`, and a removed write-back
limits nothing. A labelled fact that a write-back limits becomes a rule with
the write-back's negation. A write-back that names no labelled rule, and
write-backs that limit each other in a cycle, are errors.

### 5.4 Amount phrases

An amount phrase is the value of a sentence whose last place has a type that
ends in `amount`, `limit`, `excess`, `payment`, `benefit`, `sum`, `cost`,
`price`, `value`, `fee`, `premium`, `deductible`, `reserve`, `total` or
`settlement` (with or without `s`), in a rule's conclusion, a fact or a
condition; in a condition it can also follow `is` after the id of a variable:
`P is the market value of the item less the excess`. It is read after the
first `is` of the sentence and builds a formula
([Section 9](#9-arithmetic-comparisons-and-built-in-templates)), each phrase
acting on all before it:

| Phrase | Formula |
| --- | --- |
| `A, up to L`, `A, but not more than L` | `min(A, L)` |
| `A less D`, `A, less D` | `max(A - D, 0)` |
| `A or B, whichever is the less` (`the lesser`, `the lower`) | `min(A, B)` |
| `A or B, whichever is the greater` (`the higher`) | `max(A, B)` |
| `the least of the following:` (`the greatest`), one value a line | the `min` (`max`) of the values |

`less` followed by `than` is no phrase, and an `or` that no `whichever` follows
makes the value no amount phrase. The values of `the least of the following:`
are read as the values of a list ([Section 5.1](#51-lists-of-values)); a line
that starts with a phrase ends them and applies to their result. The
operands are formulas or terms, so they can call functions:

```text
the settlement of a claim is
    the cost of repair of the item or the market value of the item, whichever is the less,
    less the excess,
    up to the single article limit
if the claim is for an item.
```

concludes `the settlement of a claim is A`, with `A` set after the rule's
conditions by `A = min(max(min(the cost of repair of the item, the market value of the item) - the excess, 0), the single article limit)`.
A fact with an amount phrase becomes such a rule.

## 6. Functions

A function is a template declared in `the functions are:`. Its final
place follows `is` and represents the result. For example,
`the price of a cup with capacity *a number* ml is *an amount*`
declares a function whose result occupies `*an amount*`.

**Value syntax.** A place, comparison operand, formula operand or rule
conclusion can omit `is` and the result place. In
`the price of a cup with capacity the capacity ml > 10`, the comparison
uses the result of the price function.

**Resolution and evaluation.**

1. Resolve a variable or constant of the same name before considering
   a function.
2. Replace the function phrase with a variable bound by the function call.
   Generate each such call once per clause.
3. For a condition, place the call before the condition that uses the
   result. For a conclusion, place it after the rule’s conditions.
   A fact containing a function call in its conclusion becomes a rule.

In a formula, an operand extends to the next operator. The final
argument of a function can itself be a parenthesized formula, as in
`the double of (the fee + 1)`.

## 7. Negation

**Inline negation (extension).** First attempt to match the condition
as written. A negating word explicitly present in a declared template
is literal. A place cannot consume a negating word unless it follows
`that`.

If the original condition has no match, remove the negating word. If
the resulting sentence matches a template, interpret the condition as
the negation of that sentence. [Section 18.2](#182-rules-and-conditions)
defines the negating words for each language.

**Example.** `the contrary is not shown for the person` has the same
meaning as `it is not the case that the contrary is shown for the person`
when the inline rule applies.

Variables that occur only inside a negation stand for any value there; eyemind
renames them `_0`, `_1`, ..., which LS negation treats as anonymous. LE's
rules are written for Prolog, whose negation succeeds when no instance of its
goal holds, even with unbound variables, but LS requires a negation's named
variables to be bound. So a negation with up to three variables that no
earlier condition binds tests each at run time: while unbound (`is_var`), it
stands for any value there; once bound (`is_nonvar`), it is that value. If a
fact or rule of the document leaves a variable of its conclusion open, no
condition surely binds a variable, and every negation tests its variables this
way.

Since LE runs rules top-down, a negation or collection may reach its rule's
own relation through other rules, as long as the data never closes the cycle.
For LS's static stratification, eyemind unfolds such a group of relations into
eight levels: a negation or collection at level k calls level k + 1, a
relation `NAME#k` of its own. A run that reaches the limit reports an
unstratified negation or collection dependency, with the templates and source
lines of the rules involved.

`C according to S`, ending a condition or on an indented line below it, is
LE2's source-scoped proof: C must follow from the knowledge base and only the
scenario facts whose source is admissible under S. Every relation C can reach
compiles to a second relation, `NAME:sc`, with the scope as an extra argument,
in which a scenario fact holds when its source is admissible under the scope;
a scenario fact without a source never is. The built-in template
`*a source* is admissible under *a scope*` holds for a source under itself and
as the program's facts and rules say. A template whose own words contain
`according to` is tried first.

### 7.1 Reasoning by cases (extension)

A document can state that one of several sentences holds without saying which,
and ask what follows either way. The words are `or` between sentences of a
conclusion and three phrases, each followed by a sentence S of a declared
template or of the type template:

| Form | Position | LS |
| --- | --- | --- |
| `S1 or S2` | a fact or conclusion | `or(S1, S2)` |
| `it is never the case that S` | a fact, conclusion or condition | `never(S)` |
| `it is certain that S` | a condition or query | `certain(S)` |
| `it is open whether S, as in C` | a condition or query | `open_case(S, C)` |

[LS-SPEC Section 6.5](https://eyereasoner.github.io/eyemind/LS-SPEC#65-alternatives-and-cases)
defines these relations. At least one alternative holds, and more than one
may. `it is never the case that` says that S is false, while
`it is not the case that` says that S does not follow. S is certain when it
holds in every case. It is open when some case is without it, and C is then a
variable for such a case, as in `as in which case`. The comma is optional, and
`it is open whether S` alone leaves the case out. S can itself start with
`it is never the case that`.

```text
the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is beautiful.

the knowledge base beetle includes:
beetle is a vehicle.

a car is green or the car is blue
    if the car is a vehicle.

a car is beautiful
    if the car is green
    or the car is blue.

query beautiful is:
    it is certain that which car is beautiful.

query green is:
    it is open whether which car is green, as in which case.
```

```text
% query beautiful
it is certain that beetle is beautiful.

% query green
it is open whether beetle is green, as in [beetle is beautiful, beetle is blue, it is never the case that beetle is green].
```

**What a case decides.** A case decides the relations of alternatives and of
sentences that are never the case, and every relation that a rule concludes
from one of those. The rules about them compile to forward rules, and an `or`
between their conditions to one rule per alternative. In such a rule, the
conditions MUST bind the variables of the conclusion.

**Questions.** A query, and a condition under a negation, collection or
aggregate, MUST NOT use a relation that a case decides without
`it is certain that` or `it is open whether`. The processor reports an error
that names the sentence. `it is not the case that it is certain that S` is
allowed.

**One sentence.** `it is never the case that` and `it is open whether` take one
sentence. `it is certain that S1 and S2` asks that each is certain. A
conclusion MUST NOT start with `it is certain that` or `it is open whether`.

**Precedence.** When a declared template contains the words of one of these
phrases, that phrase has only the template's meaning. A conclusion whose parts
between `or` all match templates states alternatives, even if a place could
take the whole conclusion. When the first part and another part are
complete sentences, every part MUST be one. Otherwise the conclusion is one
sentence, as in `a thing is a share or a unit`.

**Limits.** A document that reasons by cases MUST NOT contain a
[flip query](#12-flip-queries), an assumption or constraint of
[Section 11](#11-abduction), or a condition with `according to`, and
`only if` MUST NOT limit a sentence that a case decides.

## 8. Embedded Prolog

A condition of the form `prolog GOAL` evaluates an embedded goal using
LE2 syntax. The following constructs have defined behavior.

| Construct | Syntax |
| --- | --- |
| Conjunction and disjunction | `,` and `;` |
| Negation | `\+ GOAL` |
| Qualification | `Module:GOAL` |
| Comparisons and unification | `=`, `\=`, `==`, `\==`, `<`, `>`, `=<`, `>=` |
| Type and variable tests | `atom/1`, `number/1`, `integer/1`, `var/1`, `nonvar/1` |
| Success and failure | `true` and `fail` |
| List membership | `member/2`, unless a Prolog resource defines it |

An argument can be a Prolog variable, atom, number, list or compound,
or an LE phrase such as `the person`. A definite phrase without an
antecedent introduces a variable. Other goals call relations supplied by
Prolog resources.

**LE2 system predicates**

| Goal | Holds for |
| --- | --- |
| `le_my_kb(K)`, `le_kb(K)` | the name of the rule's knowledge base |
| `le_my_id(L)` | the rule's label |
| `le_source_element(L, D, G)` | the label of a rule with a numbered body, and each designator `D` of its conditions |
| `le_source_section(S, L)` | the section of a labelled rule: `main`, `annexes`, or the name of `section NAME is:` |

## 9. Arithmetic, comparisons and built-in templates

A comparison joins two sides with `=`, `==`, `!=`, `\=`, `\==`, `<`, `>`,
`<=`, `=<` or `>=`. A side is a term ([Section 4](#4-sentences)), or a formula
of terms with `+`, `-`, `*`, `/`, `//`, `mod`, parentheses and the functions
`ceiling`, `floor`, `round`, `truncate`, `integer`, `abs` and `sqrt`, as in
`the gain = the proceeds - the cost base`.

| Comparison | LS |
| --- | --- |
| `A = B`, `A == B`, `A is equal to B` | `unify(A, B)` between terms; `is` when one side is a formula; `eq` between formulas |
| `A != B`, `A \= B`, `A is different from B`, `A is not equal to B` | `not_unify(A, B)` between terms; `ne` otherwise |
| `A \== B` | `not_identical(A, B)` |
| `<`, `>`, `<=` or `=<`, `>=`, and `is less than`, `is greater than`, `is less than or equal to`, `is greater than or equal to`, `is less or equal to`, `is greater or equal to` | `lt`, `gt`, `le`, `ge` |

**Division.** For two integer operands, `/` returns an integer if the
quotient is exact and a float otherwise. Division involving a decimal
uses decimal arithmetic. The operator `//` performs floor division.

**Delayed evaluation.** A comparison or formula waits for later
conditions of the same rule to supply missing bindings, as defined by
[LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search).
If no condition supplies a required binding, evaluation raises an error.

**Example.** In `the total is the amount + 1 and the thing costs the amount`,
the processor computes the total after it has established the amount.

**LE1 compatibility.** Interpret `A is B` as `=` if either side is a
variable or formula. Two names require a matching template.

A formula also accepts the names and positive arities of the
[Logic Script arithmetic functions](https://eyereasoner.github.io/eyemind/LS-SPEC#52-functions-and-arities):
`div(4, 2)` is a float, `log(X)` the natural logarithm, `log(X, B)` base `B`,
and `hypot(X, Y, Z)` takes three arguments.

A literal with a decimal point and no exponent is an exact decimal. Addition,
subtraction, multiplication and comparison keep decimal precision. Division is
exact when its decimal expansion terminates; a repeating quotient follows the
SPARQL RL policy of at least 34 significant digits with ties to even.
Scientific notation, `float(X)`, a decimal mixed with a binary float, and
functions such as `sqrt` and `log` use binary64.

`round(X)` rounds a decimal to an integer, ties away from zero;
`round(X, Digits)` rounds it to that many places, and a negative precision to
tens, hundreds, and so on. An optional mode selects `half_up` (ties away from
zero), `half_even` (ties to even), `down` (toward zero) or `up` (away from
zero): `round(-1.005, 2, half_up)` gives `-1.01`. A binary float rounds ties
to even by default, as in Logic Script.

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

## 10. Scenarios, queries and expected answers

A query consists of one sentence. Interpret its conditions as rule
conditions. Both `which person` and `a person` introduce a variable.
The LE1 prefix `for which event:` also introduces a variable.

Evaluate each query once per scenario. If the document declares no
scenarios, evaluate each query once. A scenario can contain facts, rules
and expectations.

**Example**

```text
scenario alice is:
    John is born in the UK on 2021-10-09.
    one expects answers ["John acquires British citizenship on 2021-10-09"].
```

An expectation for query `NAME` takes the form `NAME expects answers [...]`
or `NAME expects [...]`. Entries are quoted sentences or words up to a
comma. Compare the answers in the current scenario and apply the following
condition to their unknowns.

| Suffix | Additional condition for a match |
| --- | --- |
| No suffix | No answer depends on an unknown. |
| `and unknowns [...]` | The union of the answers’ unknowns equals the specified set. |
| `and any unknowns` | Ignore unknowns when comparing answers. |

## 11. Abduction

An **assumable sentence** can support an answer even when the program
cannot prove the sentence. An assumption on which the answer depends is
an **unknown** of that answer.

The declaration `it is unknown whether SENTENCE.` makes the
sentences described by `SENTENCE` assumable within the declaring
knowledge base or scenario. For example,
`it is unknown whether a payment is approved.` permits assumptions
about payment approval.

**Translation.** For each relation `NAME` that can reach an assumable
sentence, the compiler also generates a relation `NAME:ab`. Its extra
argument holds a list of assumptions.

1. Copy the rules for `NAME`. In each copy, call the `:ab` variant of
   every condition that can reach an assumable sentence.
2. Concatenate the assumption lists returned by those calls.
3. For an assumable relation, add a rule that assumes its own sentence.

**Answer construction.** In `'le:answer'(..., U)`, compute `U` by
removing each ground assumption that the facts and rules prove. The
relations `'le:unknowns'` and `'le:holds'` perform this check.

An answer with no remaining assumptions is **definite**. Otherwise
write each supporting set of assumptions after the answer.

```text
% query explain with scenario observation
the grass is wet.
% assuming that it rained
% or assuming that the sprinkler was on
```

A negation of a sentence that can rest on assumptions follows LE2: it finds
every way the sentence holds, with its assumptions, and fails if one way needs
none; otherwise it assumes, for each way, one of its assumptions false,
skipping ways that contradict what the answer already assumes. A negative
assumption is written `it is not the case that S`. Collections and the
conditions of a universal count every way with all its assumptions (LE2's
maximal reading). No assumption is made when, at the time it is asked, its
sentence is proved or a scenario denies it with `it is not the case that S.`

An answer is rejected when it assumes a sentence and its negation, or assumes
false a sentence that the facts and rules prove. `it must not be true that C.`
is an integrity constraint: with the answer's assumptions as the only ones, C
must not hold. A violation whose missing piece is a negated assumable
sentence, as in
`... and it is not the case that the second person is married to the person`,
is repaired by assuming that sentence too; any other violation rejects the
answer. Facts that alone break a constraint leave the scenario without
answers. Constraints compile to `NAME:w` relations, in which an assumable
sentence holds when proved or assumed, and `'le:violation'`.

## 12. Flip queries

A **flip query** asks for all sets of changes of minimum cardinality that
make a goal hold without assumptions. Its syntax is
`query NAME is: which minimal change to the scenario makes it the case that GOAL.`

For each scenario, the processor applies the following rules.

1. **Select templates.** Use the templates marked eligible under
   [Section 3](#3-templates). If no template is marked, use templates
   that no rule concludes and that are not functions.
2. **Generate candidate facts.** Skip templates with more than two
   places. For each place, use the individuals the scenario identifies
   as instances of its type. If there are none, use all individuals in
   the scenario. Kinds are excluded.
3. **Construct changed worlds.** Each change adds or removes one
   eligible fact. A set contains at most three changes. Each world
   `'le:flip'(S, CHANGES)` states its facts as ground facts. Refuse a
   search whose worlds would require more than 200,000 facts.
4. **Select answers.** Retain all sets with the fewest changes among
   those for which `GOAL` holds without assumptions.

Write a result as `add: S and remove: T` or `no change is needed`.
The form `NAME expects changes [["add: S"], ...]` specifies the
expected sets.

## 13. RDF data

**Extension.** In addition to `.le` files, eyemind accepts RDF input in
Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD or Jelly. This
extension is outside the LE1 and LE2 core.

- `the prefixes are:` declares IRI prefixes.
- `the RDF properties are:` maps templates to RDF properties.

```text
the prefixes are:
    ex is https://example.org/.

the RDF properties are:
    *a person* works for *an organisation* is ex:worksFor.
    *a thing* is a *a kind* is rdf:type.
```

A binding is a template, `is`, and a prefixed name or a web address; the
template must be declared or be the built-in `*a thing* is a *a kind*`. Each
triple of a bound property states a fact, subject in the first place and
object in the second. A two-place template reads triples from every graph; a
three-place template reads only named graphs, with the graph name in the third
place. The facts hold in every scenario, and several templates may share a
property.

```text
the RDF properties are:
    *a person* has a walking score of *a score* in *a graph* is ex:walkingScore.
```

The
[named graphs example](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)
uses this binding to retrieve scores with their graph names.

Where prefixes are declared, a word such as `ex:hr` (a declared prefix, `:`
and a local name, with no space) is the IRI `iri('...')`; an undeclared prefix
is an error. Web addresses remain names, as in LE2. RDF values become LE
values:

- an IRI is an IRI, and a string or language-tagged string is its text;
- an `xsd:date` is a date, an integer type an integer, `xsd:decimal` an exact
  decimal, and `xsd:double` and `xsd:float` binary floats;
- an `xsd:boolean` written `true` or `1` matches `true` in an LE rule, and one
  written `false` or `0` matches `false`; one with an invalid spelling keeps
  its RDF term;
- a [SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest) list, a
  well-formed `cdt:List` literal, is the list of its elements' values, and a
  `cdt:Map` literal the list of its `[key, value]` pairs; `null` is the name
  `null`. A rule reads them with the list conditions, as in
  `[H, V] is in the table` after `an hour H` and `a value V` name the
  variables;
- blank nodes and other literals stay the terms of the RDF reader.

An answer writes an IRI as a prefixed name with the longest declared prefix
whose remainder is a local name, or else as the IRI.

With `--stream-messages`, each message of an RDF Message Log, with the other
RDF inputs, is the RDF data of a run of its own, whose answers follow a line
`% message N`. Otherwise the whole log is replayed as one graph: its
envelopes, in the `https://eyereasoner.github.io/eyemind/vocab/message#`
vocabulary, and each payload, the IRI that `payload` links, with a `triple`
triple term for each triple of its message. `P contains the triple (S, P, O)`
reads them, as it reads a quoted graph ([Section 13.1](#131-quoted-graphs)).
Data needs a `the RDF properties are:` section. The RDF logic switches do not
combine with LE.

### 13.1 Quoted graphs

An LE run can also take `.n3` data files, whose top-level triples use
two-place bindings. A quoted graph `{ ... }` is a value that the subject or
object of a triple can hold. This built-in condition tests its immediate
contents:

```text
the graph contains the triple (ex:milan, ex:walkingScore, 4)
```

The graph must be bound first. Any of the three positions can be a variable,
and literals convert as in RDF data. Quoted triples stay inside their graphs,
also in nested graphs. Top-level N3 rules and queries are rejected in this
data mode. The same condition reads a replayed RDF Message payload, or a named
graph node of one, which contains the triples its `triple` terms describe. The
[quoted report example](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)
queries a report's claim and the recorded measurement separately.

## 14. Compilation to LS

**Clause translation.** The default translation follows LE’s Prolog
target. The processor selects a clause form using the following rules.

| Input | Logic Script representation |
| --- | --- |
| Ground fact | `fact(...)` |
| Fact containing a variable | Backward rule with body `'true'` |
| Rule | Backward rule (`implied_by`), subject to the recursion rule below |

**Recursive groups.** If the conditions of every rule in a recursive
group bind every variable in its conclusion through their relations,
compile the group to forward rules (`implies`). Evaluation computes the
least fixpoint. This handles recursion addressed by LE1 tabling and the
LE2 loop check. A rule that depends on bindings supplied by its caller,
such as a decreasing counter, remains backward.

With `--tabling`, the `tabling` option of `compileLe`, each relation of a
recursive group that stays backward is declared `tabled(Name, Arity)`, as LE1
tables it: a call met again waits for the first call's answers instead of
recurring, so a rule whose first condition calls its own conclusion, such as a
route extended by one more leg under a cost bound, ends on a cyclic graph. A
tabled call's answers come in the standard order and must be ground
([LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search)).
An open question with infinitely many answers, such as
`which number is reachable` with a rule that counts up without a bound, does
not end; a ground question such as `3 is reachable` ends once answered, even
if the open question its rule asks has infinitely many answers.

When a document has scenarios, every relation takes the scenario as its first
argument: the scenario's name in a scenario's clauses, and in the knowledge
base's clauses a variable bound by the facts `'le:scenario'(NAME)`. A ground
knowledge-base fact is stated once in each scenario; any other becomes a rule
whose body is `'le:scenario'(S)`. So the knowledge base holds in every
scenario, a scenario's facts only in it, and one program and one proof answer
every query in every scenario.

A query `NAME` compiles to a backward rule that starts with `'le:scenario'(S)`
and a query statement for `'le:answer'(NAME, S, V1, ...)`; `V1, ...` are the
query's variables outside negations and collections, in order of appearance.
Without scenarios, the argument `S` and the scenario goal are omitted.

A sum, count, average, minimum or maximum collects its values with
`findall_sorted`, which gives the reduction a fixed order and lets a proof
certify a collection of ground values derived by forward rules. `list` and
`collection` use `findall` in search order.

Aggregates, divisions, lists and dates use backward helper rules whose names
start with `le:` (`le:sum`, `le:count`, `le:days_after`, ...); no template
name can contain `:`. The helpers follow the document's clauses. `--program`
prints the compiled program as a standalone LS script.

## 15. Output

The default output is LE text. Process scenarios in document order.
For each query, write a heading comment followed by its answer sentences.

**Substitution.** Preserve the wording of the query. Replace each bound
variable with its value and each open variable with `_`.

| Value | Representation |
| --- | --- |
| Date | `YYYY-MM-DD` |
| List | Items in brackets |
| Case of an open sentence | Its sentences in brackets, as in `[beetle is blue, it is never the case that beetle is green]` |
| RDF blank node from the data | `_:` followed by the source label, as in `_:p likes ex:cats.` |
| Sentence term | Its template with the places filled |

**Spacing.** Preserve an opening parenthesis attached to the preceding
word (`the computation of add(2, 3) gives 5`). Preserve a minus sign
attached to a number (`-7 gives -9`) and spaces around a spaced minus.

```text
% query one with scenario alice
John acquires British citizenship on 2021-10-09.
```

A query without answers has the line `% no answers`. When the scenario's
expected answers for the query differ from its answers, a line
`% not as expected: NAME expects answers [...]` follows. Since LE2 writes
underscores in names as spaces and repeats an answer per proof, the comparison
reads underscores as spaces, ignores spaces around hyphens, and compares sets.

`--to le` writes only the answers of an LE run; `--to eyemind` writes the
`'le:answer'` terms. Proofs and check reports are `.js` documents of the
compiled LS program and check against it; with abduction, a checked proof
establishes each answer with the assumptions it lists. A checked proof
establishes the answers under the compiled rules; that the program reads the
English as intended rests on the compiler and its tests.

## 16. Explanations

An explanation renders the derivation recorded in a checked proof in
the document’s language. eyemind exposes this operation as `--explain`.

For English, write the answer sentence first. Introduce the supporting
conditions with `because` and separate them with `and`. Indent the
conditions supporting an inferred sentence beneath that sentence.
Terminate the final line of each answer with a full stop.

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
firing its step records. Inner calls are answered from the proof's own tables
and listings, without search. Each condition is written through its template,
with the values of that solution:

- a variable left open is the phrase that named it (`a thing`, then
  `the thing`), or else the noun of its place (`an article`); a variable named
  by an id is the id;
- a negation is `it is not the case that` and the sentence it denies; it rests
  on the proof's complete tables and has no derivation of its own. An open
  variable inside it keeps its source wording (`an end date`, then
  `the end date`) or its explicit id, such as `E`;
- an aggregate gives its value, its condition and, after `namely`, the values
  it collected;
- a sentence that is certain or open rests on the statements its cases split:
  alternatives joined by `or`, rules written as `S if C`, and sentences that are
  never the case, each with the conditions of its own rule;
- a comparison of dates is `is before`, `is after` or `is the same day as`, a
  date count `is N days after`, and arithmetic the formula with its values,
  with parentheses that keep the order of operations;
- a sentence a relation states at another level of an unfolding, or the base
  relation of an `only if` rule, gives its own conditions instead of repeating
  the answer;
- a fact, or a sentence already explained earlier in the same answer, ends its
  line.

The explanation mode rejects a run that uses abduction or contains a flip
query; the answer and proof modes still apply.

## 17. Not supported

**Rejected constructs.** The processor rejects the following forms.

| Category | Examples |
| --- | --- |
| Undefined [template additions](#3-templates) | `; prepositional`, `; via service` |
| Dynamic and meta sections | `the fluents are:`, `the events are:` |
| Other unsupported constructs | `otherwise`, `unless`, decision tables, services, views, LPS and s(CASP) |

A `prolog` condition accepts the forms in [Section 8](#8-embedded-prolog).
[Prolog resources](#2-documents) can supply additional predicates.
A place’s head noun names the variable and, for [flip queries](#12-flip-queries),
helps select candidate individuals.

**LE2 compatibility.** The following inputs have defined interpretations.

| Input | Interpretation |
| --- | --- |
| Underscores in a name | Treat underscores as spaces. `Sales Associates` refers to `a Sales_Associates`. |
| Formula over a name | The condition fails. Prolog would raise an error. |
| Scenario fact `A is B` matching no template | Assert the relation `le_is`. |
| Short capitalized word after a type | Treat the word as an identifier, as in `a number MyD`. |
| Expected number containing decimal places | Compare the answer rounded to that number of decimal places. |

## 18. Languages

A language declaration, when present, is the first sentence of the
document. Comments may precede it. Compare the opening words without
regard to case. Apply the language selection rules in
[Section 2](#2-documents) across all inputs.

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
| Logiczny Polski | `językiem docelowym jest: prolog.` |

Sections [2](#2-documents)–[17](#17-not-supported) apply to every language,
with the words of the tables below and of
[Section 18.10](#1810-swedish-danish-and-polish). In a table, commas between
code spans separate alternative forms, and a dash marks a feature with no
spelling of its own in that language, which then takes the English words.
Punctuation, operators, the `prolog` condition and Prolog syntax are the same
in every language. The first seven languages follow the
[Logical English 2 language guide](https://github.com/LogicalContractsOrg/LogicalEnglish2/blob/main/docs/user/guide/languages.md);
Swedish, Danish and Polish are eyemind's additions. Answers and explanations
([Section 16](#16-explanations)) use the documents' language; the program,
proof and check report are the same in every language.

### 18.1 Sections and sentences

A section heading ends with a colon and a sentence with a full stop. `NAME`
stands for the name of the section, rule or query. A place in a template is
a phrase between asterisks, in the author's words.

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

| Form | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Templates | `mallarna är:`, `satsmönstren är:` | `skabelonerne er:`, `sætningsmønstrene er:` | `szablony są:`, `wzorce są:` |
| Predicates | `predikaten är:` | `prædikaterne er:` | `predykaty są:` |
| Functions | `funktionerna är:` | `funktionerne er:` | `funkcje są:` |
| Constants | `konstanterna är:` | `konstanterne er:` | `stałe są:` |
| Ontology | `ontologin är:` | `ontologien er:`, `taksonomien er:` | `ontologia jest:`, `taksonomia jest:` |
| Knowledge base | `kunskapsbasen NAME innehåller:`, `kunskapsbasen NAME omfattar:` | `vidensbasen NAME indeholder:`, `vidensbasen NAME omfatter:`, `videnbasen NAME indeholder:`, `videnbasen NAME omfatter:` | `baza wiedzy NAME zawiera:`, `baza wiedzy NAME obejmuje:` |
| Contract | `avtalet NAME föreskriver att:`, `avtalet NAME anger att:` | `kontrakten NAME fastsætter at:`, `kontrakten NAME bestemmer at:`, `aftalen NAME fastsætter at:`, `aftalen NAME bestemmer at:` | `umowa NAME stanowi że:`, `umowa NAME określa że:` |
| Include resources | `kunskapsbasen NAME innehåller dessa resurser:`, `kunskapsbasen NAME omfattar dessa resurser:` | `vidensbasen NAME indeholder disse ressourcer:`, `vidensbasen NAME omfatter disse ressourcer:`, `videnbasen NAME indeholder disse ressourcer:`, `videnbasen NAME omfatter disse ressourcer:` | `baza wiedzy NAME zawiera te zasoby:`, `baza wiedzy NAME obejmuje te zasoby:` |
| Include scenarios | `kunskapsbasen NAME innehåller dessa scenarier:`, `kunskapsbasen NAME omfattar dessa scenarier:` | `vidensbasen NAME indeholder disse scenarier:`, `vidensbasen NAME omfatter disse scenarier:`, `videnbasen NAME indeholder disse scenarier:`, `videnbasen NAME omfatter disse scenarier:` | `baza wiedzy NAME zawiera te scenariusze:`, `baza wiedzy NAME obejmuje te scenariusze:` |
| Scenario | `scenario NAME är:`, `sakförhållande NAME är:` | `scenarie NAME er:`, `scenario NAME er:` | `scenariusz NAME jest:` |
| Query | `fråga NAME är:` | `forespørgsel NAME er:` | `zapytanie NAME jest:` |
| Section marker | `avsnitt NAME är:` | `afsnit NAME er:` | `sekcja NAME jest:` |
| Rule label | `regel NAME:` | `regel NAME:` | `reguła NAME:` |
| IRI prefixes | `prefixen är:` | `præfikserne er:` | `prefiksy są:` |
| RDF properties | `RDF-egenskaperna är:` | `RDF-egenskaberne er:` | `właściwości RDF są:` |


For example, this document, saved as `mortel.le`, gives the answer below
with `eyemind mortel.le`.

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

A group marker ends with a colon. A numbered body starts after the word for
`if` and a colon. Indentation groups conditions in every language. Template
additions such as synonyms and opposites follow a semicolon.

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
| Never | `it is never the case that` | `het is nooit zo dat`, `het nooit zo is dat` | `nunca é o caso que` | `nunca es el caso que` | `il n'est jamais vrai que`, `il n'est jamais vrai qu'` | `non è mai il caso che` | `es ist nie der Fall, dass`, `ist es nie der Fall, dass`, `es nie der Fall ist, dass` |
| Certain | `it is certain that` | `het staat vast dat`, `het vaststaat dat` | `é certo que` | `es seguro que` | `il est certain que`, `il est certain qu'` | `è certo che` | `es steht fest, dass`, `steht es fest, dass`, `es feststeht, dass` |
| Open | `it is open whether` | `het is open of`, `het open is of` | `está em aberto se` | `queda abierto si` | `il reste à savoir si`, `il reste à savoir s'` | `resta aperto se` | `es ist offen, ob`, `ist es offen, ob`, `es offen ist, ob` |
| Open case | `as in` | `zoals in` | `como em` | `como en` | `comme dans` | `come in` | `wie in` |
| Synonym | `synonym` | `synoniem` | `sinónimo`, `sinônimo` | `sinónimo` | `synonyme` | `sinonimo` | `Synonym` |
| Opposite | `opposite` | `tegengestelde` | `oposto` | `opuesto` | `opposé` | `opposto` | `Gegenteil` |

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| If | `om` | `hvis` | `jeżeli`, `jeśli` |
| Only if | `endast om`, `bara om` | `kun hvis` | `tylko jeżeli`, `tylko jeśli`, `wyłącznie jeżeli` |
| And | `och` | `og` | `i`, `oraz` |
| Or | `eller` | `eller` | `lub`, `albo` |
| All of | `samtliga följande villkor:`, `alla följande villkor:`, `samtliga följande:`, `alla följande:` | `alle følgende betingelser:`, `alle de følgende:`, `alle følgende:` | `wszystkie następujące warunki:`, `wszystkie następujące:` |
| At least one of | `minst ett av följande villkor:`, `minst ett av följande:`, `minst en av följande:` | `mindst en af følgende betingelser:`, `mindst én af følgende betingelser:`, `mindst en af følgende:`, `mindst én af følgende:`, `mindst et af følgende:`, `mindst ét af følgende:` | `co najmniej jeden z następujących warunków:`, `co najmniej jeden z następujących:`, `co najmniej jedno z następujących:` |
| Any of | `något av följande villkor:`, `något av följande:`, `någon av följande:` | `en hvilken som helst af følgende betingelser:`, `en hvilken som helst af følgende:`, `et hvilket som helst af følgende:` | `dowolny z następujących warunków:`, `dowolny z następujących:`, `dowolne z następujących:` |
| Either | `ett av följande villkor:`, `ett av följande:`, `en av följande:` | `en af følgende betingelser:`, `én af følgende betingelser:`, `en af følgende:`, `én af følgende:`, `et af følgende:`, `ét af følgende:` | `jeden z następujących warunków:`, `jeden z następujących:`, `jedno z następujących:` |
| Inline negation | `inte` | `ikke` | `nie` |
| Negation | `det är inte så att`, `det gäller inte att`, `det förhåller sig inte så att`, `är det inte så att`, `gäller det inte att` | `det er ikke tilfældet at`, `det ikke er tilfældet at`, `er det ikke tilfældet at`, `det gælder ikke at`, `det ikke gælder at`, `gælder det ikke at`, `det gælder ikke længere at`, `det ikke længere gælder at`, `ikke tilfældet at` | `nie jest prawdą że`, `nieprawda że`, `nie zachodzi przypadek że` |
| Universal condition | `för alla fall där`, `i alla fall där`, `närhelst` | `for alle tilfælde hvor`, `i alle tilfælde hvor`, `i alle tilfælde hvori` | `dla wszystkich przypadków w których`, `we wszystkich przypadkach w których` |
| Universal consequence | `gäller det att`, `det gäller att`, `är det så att`, `det är så att` | `gælder det at`, `er det tilfældet at`, `det gælder at`, `det er tilfældet at` | `jest prawdą że`, `zachodzi przypadek że` |
| Nested sentence marker | `att` | `at` | `że` |
| Integrity constraint | `det får inte vara så att`, `det får inte gälla att`, `det är otillåtet att` | `det må ikke være sandt at`, `det må ikke være tilfældet at`, `det er ikke tilladt at` | `nie może być prawdą że`, `jest niedopuszczalne aby` |
| Never | `det är aldrig så att`, `är det aldrig så att`, `det aldrig är så att` | `det er aldrig tilfældet at`, `er det aldrig tilfældet at`, `det aldrig er tilfældet at` | `nigdy nie jest prawdą że` |
| Certain | `det är säkert att`, `är det säkert att` | `det er sikkert at`, `er det sikkert at` | `jest pewne że` |
| Open | `det är öppet om`, `är det öppet om` | `det er åbent om`, `er det åbent om` | `pozostaje otwarte czy` |
| Open case | `som i` | `som i` | `jak w` |
| Synonym | `synonym` | `synonym` | `synonim` |
| Opposite | `motsats` | `modsætning` | `przeciwieństwo` |


### 18.3 Articles, variables and values

An indefinite article introduces a variable phrase, a definite article
refers back to it, and a question word asks for its value. In a fact or rule
conclusion, the words for *some* and the indefinite pronouns introduce a
witness when no condition binds the variable; answers write the witness in
the original words ([Section 5](#5-facts-and-rules)). A pronoun stands
without a noun and commits to no gender or number, as in
`alguém gosta de gatos.`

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

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Introduce a variable | `en`, `ett` | `en`, `et` | `pewien`, `pewna`, `pewne`, `pewnego`, `pewnej`, `pewnemu`, `pewnym`, `pewną` |
| Refer to a variable | `-en`, `-et`, `den`, `det`, `de` | `-en`, `-et`, `den`, `det`, `de` | `ten`, `ta`, `to`, `tego`, `tej`, `temu`, `tym`, `tę`, `tą` |
| Existential witness | `någon`, `något`, `några` | `nogen`, `noget`, `nogle` | `jakiś`, `jakaś`, `jakieś`, `jakiegoś`, `jakiejś`, `jakiemuś`, `jakimś`, `jakąś` |
| Indefinite pronoun | `någon`, `något` | `nogen`, `noget` | `ktoś`, `coś` |
| Each | `varje` | `hver`, `hvert`, `enhver`, `ethvert` | `każdy`, `każda`, `każde`, `każdego`, `każdej`, `każdemu`, `każdym`, `każdą` |
| Which | `vilken`, `vilket`, `vilka` | `hvilken`, `hvilket`, `hvilke` | `który`, `która`, `które`, `którego`, `której`, `któremu`, `którym`, `którą`, `jaki`, `jaka`, `jakie`, `jakiego`, `jakiej`, `jakiemu`, `jakim`, `jaką` |
| Who | `vem` | `hvem` | `kto` |
| What | `vad` | `hvad` | `co` |
| When | `när` | `hvornår` | `kiedy` |
| Where | `var` | `hvor` | `gdzie` |
| True | `sant` | `sand` | `prawda` |
| False | `falskt` | `falsk` | `fałsz` |


| Variable phrase | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Introduce | `a person` | `een persoon` | `uma pessoa` | `una persona` | `une personne` | `una persona` | `eine Person` |
| Refer back | `the person` | `de persoon` | `a pessoa` | `la persona` | `la personne` | `la persona` | `die Person` |
| Ask for a value | `which person` | `welke persoon` | `qual pessoa` | `qué persona` | `quelle personne` | `quale persona` | `welche Person`, `was für eine Person` |

| Variable phrase | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Introduce | `en person` | `en person` | `pewna osoba` |
| Refer back | `personen` | `personen` | `ta osoba` |
| Ask for a value | `vilken person` | `hvilken person` | `która osoba` |


### 18.4 Values and conditions

English and Dutch write a decimal point. The other eight languages write a
decimal comma and may group thousands with periods, as in `1.250,5`; answers
omit thousands separators. A comma between numbers in a list is followed by
a space, as in `[1, 5]`. Dates are written `2026-03-02`, and German also
reads `02.03.2026`; answers write the year first. French and Italian accept
elisions such as `l'élève` and `un'amica`.

### 18.5 Collections

A result phrase comes before the collection, and its conditions after the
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

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Start after the result | `är` | `er` | `jest` |
| Sum | `summan` | `summen` | `sumą`, `suma` |
| Count | `antalet` | `antallet` | `liczbą`, `liczba` |
| Average | `medelvärdet`, `genomsnittet` | `gennemsnittet`, `middelværdien` | `średnią`, `średnia` |
| Minimum | `minimum`, `minimivärdet`, `min` | `minimum`, `minimummet`, `min` | `minimum`, `min` |
| Maximum | `maximum`, `maximivärdet`, `max` | `maksimum`, `maksimummet`, `maks` | `maksimum`, `maks` |
| List | `listan` | `listen` | `listą`, `lista` |
| Introduce the item | `av varje` | `af hvert`, `af hver` | `każdego`, `każdej` |
| Start the condition | `så att`, `sådant att`, `sådan att`, `sådana att` | `således at`, `sådan at`, `for hvilket det gælder at`, `for hvilken det gælder at` | `takiej że`, `takiego że`, `takich że`, `taki że`, `taka że`, `takie że` |
| Sum example | `en total är summan av varje värde så att` | `en total er summen af hvert beløb således at` | `pewna suma jest sumą każdej wartości takiej że` |


### 18.6 Built-in conditions

`A`, `B`, `C` and `N` stand for the values or variable phrases that fill the
built-in template. Symbolic comparisons and arithmetic operators are the same
in every language.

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

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Type or kind (A … B) | `är en`, `är ett`, `är av typen` | `er en`, `er et`, `er af typen` | `jest typu`, `jest rodzaju` |
| Assign or equate | `A är B`, `A uppgår till B` | `A er B`, `A udgør B` | `A jest B`, `A wynosi B` |
| Equality | `A är lika med B` | `A er lig med B` | `A jest równy B`, `A jest równa B`, `A jest równe B`, `A równa się B` |
| Inequality | `A är inte lika med B`, `A skiljer sig från B`, `A är skild från B` | `A er ikke lig med B`, `A er forskellig fra B` | `A nie jest równy B`, `A nie jest równa B`, `A nie jest równe B`, `A jest różny od B`, `A jest różna od B`, `A jest różne od B` |
| At least | `A är större än eller lika med B`, `A är minst B`, `A uppgår till minst B` | `A er større end eller lig med B`, `A er mindst B`, `A udgør mindst B` | `A jest większy lub równy B`, `A jest większa lub równa B`, `A jest większe lub równe B`, `A wynosi co najmniej B` |
| At most | `A är mindre än eller lika med B`, `A är högst B`, `A uppgår till högst B` | `A er mindre end eller lig med B`, `A er højst B`, `A udgør højst B` | `A jest mniejszy lub równy B`, `A jest mniejsza lub równa B`, `A jest mniejsze lub równe B`, `A wynosi co najwyżej B` |
| Greater than | `A är större än B`, `A överstiger B` | `A er større end B`, `A overstiger B` | `A jest większy niż B`, `A jest większa niż B`, `A jest większe niż B`, `A przekracza B` |
| Less than | `A är mindre än B`, `A understiger B` | `A er mindre end B`, `A underskrider B` | `A jest mniejszy niż B`, `A jest mniejsza niż B`, `A jest mniejsze niż B`, `A jest poniżej B` |
| On or after | `A infaller på eller efter B`, `A är inte före B`, `A infaller inte före B` | `A er efter eller lig med B`, `A er ikke før B`, `A ligger ikke før B` | `A przypada nie wcześniej niż B`, `A przypada w dniu B lub później` |
| On or before | `A infaller på eller före B`, `A är inte efter B`, `A infaller inte efter B` | `A er før eller lig med B`, `A er ikke efter B`, `A ligger ikke efter B` | `A przypada nie później niż B`, `A przypada w dniu B lub wcześniej` |
| After | `A är efter B`, `A infaller efter B` | `A er efter B`, `A ligger efter B` | `A przypada po B`, `A następuje po B` |
| Before | `A är före B`, `A infaller före B` | `A er før B`, `A ligger før B` | `A przypada przed B`, `A poprzedza B` |
| Days after | `A är N dagar efter B`, `A infaller N dagar efter B`, `A är N dag efter B` | `A er N dage efter B`, `A ligger N dage efter B` | `A przypada N dni po B`, `A przypada N dzień po B`, `A jest N dni po B` |
| Known value | `A är känd`, `A är känt` | `A er kendt` | `A jest znany`, `A jest znana`, `A jest znane` |
| List membership | `A finns i B`, `A ingår i B` | `A er i B`, `A er indeholdt i B`, `A indgår i B` | `A jest w B`, `A należy do B`, `A znajduje się w B` |
| Minimum of two values | `minimum av A och B är C`, `det minsta av A och B är C` | `minimum af A og B er C`, `minimummet af A og B er C` | `minimum z A i B wynosi C`, `minimum z A i B jest C` |
| Maximum of two values | `maximum av A och B är C`, `det största av A och B är C` | `maksimum af A og B er C`, `maksimummet af A og B er C` | `maksimum z A i B wynosi C`, `maksimum z A i B jest C` |
| Admissible source | `A är tillåtlig enligt B`, `A är tillåtligt enligt B`, `A är tillåten enligt B` | `A er tilladt i henhold til B`, `A er tilladt efter B` | `A jest dopuszczalny według B`, `A jest dopuszczalna według B`, `A jest dopuszczalne według B`, `A jest dopuszczalny na podstawie B` |
| List length | `längden på A är B` | `længden af A er B` | `długość A wynosi B` |
| Reverse a list | `A är omvändningen av B` | `A er den omvendte liste af B` | `A jest odwróceniem B` |
| Append lists | `A följd av B ger C` | `A efterfulgt af B giver C` | `A połączona z B daje C` |
| List head and tail | `A har B som första element och C som resten` | `A har B som første element og C som resten` | `A ma pierwszy element B i resztę C` |
| Triple in a graph | `G innehåller trippeln (S, P, O)` | `G indeholder triplen (S, P, O)` | `G zawiera trójkę (S, P, O)` |


### 18.7 Scenarios, assumptions and sources

A scenario states expected answers, as in
`aptos espera respostas ["Alice está apta"].`, and its output reports a
mismatch; a minimal-change query asks which facts must change for its
condition to hold (Sections [10](#10-scenarios-queries-and-expected-answers)–[12](#12-flip-queries)).

The English template annotations work in every language. A fact's source
and notes follow a comma; the phrase for `as stated in` gives a scenario's
facts a default document, and the phrase for `with provenance` names a rule
label's source.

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

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| Expected answers | `NAME förväntar sig svaren`, `NAME förväntar sig svar` | `NAME forventer svarene`, `NAME forventer svar` | `NAME oczekuje odpowiedzi` |
| Expected unknowns | `och okända` | `og ukendte` | `oraz niewiadome`, `i niewiadome` |
| Any unknowns | `och eventuella okända` | `og eventuelle ukendte` | `oraz dowolne niewiadome`, `i dowolne niewiadome` |
| Assumable template | `okänd`, `okänt`, `antagbar` | `ukendt`, `antaget`, `formodet` | `nieznany`, `nieznana`, `nieznane`, `domniemany`, `domniemana`, `domniemane` |
| Memoization annotation | `memorerad`, `memorerat`, `cachad`, `cachat` | `husket`, `mellemlagret`, `cachelagret` | `zapamiętywany`, `zapamiętywana`, `zapamiętywane`, `zapamiętany`, `zapamiętana`, `zapamiętane` |
| Undefined or scenario annotation | `odefinierad`, `odefinierat`, `scenarioelement` | `udefineret`, `scenarieelement` | `nieokreślony`, `nieokreślona`, `nieokreślone`, `element scenariusza` |
| Minimum-change query | `vilken minimal ändring av scenariot gör att`, `vilka minimala ändringar av scenariot gör att` | `hvilken minimal ændring af scenariet bevirker at`, `hvilke minimale ændringer af scenariet bevirker at` | `jaka minimalna zmiana scenariusza sprawia że`, `jakie minimalne zmiany scenariusza sprawiają że` |
| Expected changes | `NAME förväntar sig ändringarna`, `NAME förväntar sig ändringar` | `NAME forventer ændringerne`, `NAME forventer ændringer` | `NAME oczekuje zmian`, `NAME oczekuje zmiany` |
| According to | `enligt` | `ifølge`, `i henhold til` | `według`, `zgodnie z` |
| As stated in | `såsom anges i`, `som anges i` | `som anført i`, `som angivet i` | `jak stwierdzono w`, `jak podano w` |
| At a location | `vid`, `på` | `hos`, `ved`, `på` | `w`, `przy` |
| With provenance | `med källa`, `med ursprung` | `med kildeangivelse`, `med oprindelse` | `ze wskazaniem źródła`, `ze źródłem` |
| Because | `eftersom`, `därför att` | `fordi`, `da`, `idet` | `ponieważ`, `gdyż`, `bo` |
| Refer to a source | `jämför`, `se` | `jævnfør`, `se` | `porównaj`, `zobacz` |


### 18.8 Words in answers

Answers use the words of the query, with values for its variables. These
phrases appear in answer comments and in the results of minimal-change
queries.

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

| Use | Svenska | Dansk | Polski |
| --- | --- | --- | --- |
| In a scenario | `i scenariot` | `i scenariet` | `w scenariuszu` |
| No answers | `inga svar` | `ingen svar` | `brak odpowiedzi` |
| No queries | `inga frågor` | `ingen forespørgsler` | `brak zapytań` |
| Expectation mismatch | `avviker från det förväntade` | `afviger fra det forventede` | `niezgodne z oczekiwaniami` |
| Assumption | `under antagandet att`, `förutsatt att` | `under forudsætning af at`, `forudsat at`, `antaget at` | `przy założeniu że`, `zakładając że`, `zakładając` |
| No change needed | `ingen ändring behövs` | `ingen ændring nødvendig` | `żadna zmiana nie jest potrzebna` |
| Add a fact | `lägg till` | `tilføj` | `dodaj` |
| Remove a fact | `ta bort` | `fjern` | `usuń` |


### 18.9 German and Dutch clauses

Templates are main clauses. In German and Dutch a condition is a subordinate
clause: it can keep the template's word order or move the fixed verb right
after its first place to the end. So `*ein Kind* spielt an *einem Datum*`
also matches `das Kind an dem Datum spielt`, and
`*een dossier* heeft in het register polisstatus *een status*` also matches
`het dossier in het register polisstatus een status heeft`. A separable
prefix joins its verb at the end of the condition, as in
`die Nachricht ankommt` for `*eine Nachricht* kommt an` and
`het dossier zorgtoeslag aanvraagt` for `*een dossier* vraagt *een toeslag* aan`.
The German prefixes are `ab`, `an`, `auf`, `aus`, `bei`, `ein`, `fest`,
`fort`, `her`, `hin`, `los`, `mit`, `nach`, `vor`, `weg`, `weiter`, `zu`,
`zurück` and `zusammen`; the Dutch ones are `aan`, `af`, `bij`, `door`, `in`,
`mee`, `na`, `om`, `op`, `terug`, `toe`, `uit`, `vast`, `weg` and `samen`. A
comma may precede the rule's `wenn` or `falls`. An inline `nicht` or `niet`
can stand anywhere in the clause, as in `het dossier niet geblokkeerd is`
([Section 7](#7-negation)).

In Dutch, a qualifier drops its `-e` after `een` before a neuter noun, so
`een ander dossier` and `het andere dossier` are one variable; this holds for
`ander`, `nieuw`, `vorig`, `volgend`, `oud`, `eerder` and `later`.

Definite references can share a variable across changes of article and case,
as in `eine andere Person` and `der anderen Person`, trying the exact phrase
first, then common qualifier and noun endings. A variable id such as `P`
makes a reference explicit. A genitive place such as `*eines Kindes*` also
accepts `von Ben`. Contractions such as `am` and `im` can match their
expanded forms, and before a date `am` can fill `an *einem Datum*`.

### 18.10 Swedish, Danish and Polish

These three languages refer back to a variable in their own way:

- Swedish and Danish mark *the* with a suffix on the noun: `en person`
  introduces a variable and `personen` refers back to it, as `ett belopp`
  and `beloppet` do. The suffixes are `-en`, `-et`, `-n`, `-t` and the
  plural `-na`, `-ne`, `-ene`, `-arna`, `-erna` and `-orna`. Before a
  qualifier the free article `den`, `det` or `de` also refers back, as in
  `den andra personen` for `en annan person`.
- Polish has no articles. A form of `pewien` (*a certain*) introduces a
  variable and a form of `ten` (*this*) refers back to it, the words compared
  by stem: `pewna osoba`, then `ta osoba` or `tej osoby`.

A reference resolves only when exactly one variable of the clause fits it;
otherwise the phrase is a name. A variable id, such as `X`, refers without
these rules and is written with Latin capitals in every language.

Each table of Sections [18.1](#181-sections-and-sentences)–[18.8](#188-words-in-answers)
has a second table below it with the same rows for these three languages.

## 19. Conformance

**Language coverage.** Full conformance covers all ten languages. A
processor that implements a subset conforms only for the languages it
implements. For each language in scope, the following requirements apply.

1. The processor MUST accept the documents defined by Sections
   [2](#2-documents)–[13](#13-rdf-data) and [18](#18-languages).
2. It MUST raise an error for constructs rejected by those sections or
   [Section 17](#17-not-supported).
3. It MUST produce the answers, unknowns and changes defined by Sections
   [5](#5-facts-and-rules)–[12](#12-flip-queries), using the representation
   in [Section 15](#15-output).

[Section 14](#14-compilation-to-ls) is normative for what a proof can
establish. The names of helper relations and the numbering of compiled
clauses are implementation-defined. A proof cites the clauses of the compiled
program it was made from, so it checks on another processor only when both
compile the same program. The wording of explanations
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

Other resource bounds are implementation-defined
([LS-SPEC Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)).

The [Logical English conformance suite](https://eyereasoner.github.io/eyemind/le-conformance/)
has cases for Sections [2](#2-documents)–[17](#17-not-supported); run them
with `node le-conformance/run.js` or in the
[LE browser runner](https://eyereasoner.github.io/eyemind/playground/conformance?suite=le).
Passing them is evidence of conformance, not a substitute for these
requirements.

## 20. Security

**Input handling.** A processor MUST read LE documents and included
Prolog resources as data, without executing any part as host code.

**Network access.** An include can identify a web resource
([Section 2](#2-documents)). A deployment accepting untrusted documents
SHOULD restrict or disable network requests triggered by includes.

**Resource limits.** Such a deployment SHOULD limit input size,
[reasoning work](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds),
elapsed time and memory.

**Proof scope.** A checked proof establishes the answers under the
compiled rules ([Section 15](#15-output)). Translation fidelity and the
trustworthiness of scenario sources remain outside that guarantee.

## 21. Quantity models

**Recognition.** Skip comments and an optional [language declaration](#18-languages).
If the first remaining line of a standalone `.le` document is `model NAME`,
interpret it as a quantity model. The name identifies the model to the reader.

**Language.** A model declares measured inputs and dimension-checked
calculations. All languages share the notation, type names, units and
decimal point. The declaration selects the language of the translated
rules and answers. The default is English.

**Lexical rules.** Each declaration, equation, comparison or assignment
occupies one line. Ignore blank lines, indentation and comments starting
with `%` or `#`. A case-sensitive symbol starts with an ASCII letter
followed by zero or more ASCII letters, digits or underscores.

`pi`, `sqrt` and `abs` are reserved in a model.

```text
model Small-angle pendulum
    given L : length
    given g : acceleration
    require L > 0 m
    require g > 0 m/s^2
    compute T : time = 2 * pi * sqrt(L / g)

scenario bench
    L = 100 cm
    g = 9.81 m/s^2
    expect abs(T - 2.00 s) < 0.01 s
```

`given SYMBOL : TYPE` declares an input. `require COMPARISON` tests earlier
inputs before any computed quantity of a scenario is derived.
`compute SYMBOL : TYPE = FORMULA` declares a new result and evaluates its
formula from previously declared quantities. A model has at least one
`compute` declaration and, after the declarations, at least one scenario.
Each `scenario NAME` has a distinct name: a lowercase ASCII letter followed
by lowercase letters, digits or hyphens. It assigns exactly one value to each
input, and can check a condition on any declared quantity with
`expect COMPARISON`. Checks are numbered from 1 within their scenario. A
check passes if its comparison has an answer and fails if it has none. When
a requirement fails, the scenario has no computed values, so a check that
needs one fails.

| Type | Canonical unit | Accepted units |
| --- | --- | --- |
| `length` | `m` | `m`, `cm`, `mm`, `km` |
| `area` | `m^2` | `m^2`, `cm^2` |
| `time` | `s` | `s`, `ms`, `min`, `h` |
| `mass` | `kg` | `kg`, `g` |
| `speed` | `m/s` | `m/s`, `km/h` |
| `acceleration` | `m/s^2` | `m/s^2` |
| `dimensionless` | `1` | `1` or an omitted unit |

A measurement is a number, a space and its unit. The units of the table have
fixed multiplicative conversions from the offline QUDT catalog. A number
alone is dimensionless. Formulas use `+`, `-`, `*`, `/`, unary `-`,
parentheses, `sqrt`, `abs` and `pi`, with the arithmetic of
[Section 9](#9-arithmetic-comparisons-and-built-in-templates). Comparisons
use `<`, `<=`, `=`, `!=`, `>=` or `>` on numeric values; to compare
approximately, use an explicit difference and tolerance.

A dimension is a vector of base-unit exponents. A product adds the vectors,
a quotient subtracts them and a square root halves the vector; absolute value
and negation keep it. Addition, subtraction and comparisons require equal
dimensions. A formula's result must match its declared type, and a scenario
value's unit the input's dimension. Errors name the source line, before the
program runs. Each computation has an explicit output and a fixed direction,
given by its formula.

A model lowers to LE templates, rules and scenarios. Each measurement is a
fact in its original unit, with a rule that gives the value in the canonical
unit. The compiler emits a `value SYMBOL` query for each computed quantity,
and a `checks` query when any scenario has expectations. The normal LE
output, `--program`, explanations and checked LS proofs all apply. A proof
certifies the computation and the stated checks under the given model and
inputs, including checks reported as `failed` in English or its counterpart
in another language.
[Runnable pendulum model](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## Appendix A. Logisch Nederlands

**Informatieve bijlage.** Logisch Nederlands (LN) is de Nederlandse
variant van Logical English (LE). Een Nederlands `.le`-document begint
met `de doeltaal is: prolog.` Dezelfde compiler zet het document om in
Logic Script (LS).

Deze bijlage beschrijft de Nederlandse schrijfwijzen. Bij verschillen
gelden de normatieve Engelstalige bepalingen. Het boek
[The art of eyemind](https://eyereasoner.github.io/eyemind/BOOK#4-logical-english)
werkt een Nederlands voorbeeld uit over mobiliteitsdossiers.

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

Bewaar het als `loopscore.le` en voer `eyemind loopscore.le` uit. Het
antwoord vult `welk dossier` in met de gevonden naam.

```text
% vraag loopdrempel
dossier-Milan haalt de loopdrempel.
```

### A.2 Documenten en secties

Een document bestaat uit secties. Een sectiekop eindigt op `:`, een zin op
een punt gevolgd door witruimte of het einde van het bestand; een zin mag
over meerdere regels lopen. `%` en `#` beginnen commentaar tot het einde van
de regel, en `/* ... */` is een blok commentaar.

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

Secties mogen in elke volgorde staan, en meerdere `.le`-bestanden vormen
samen één document. Een bron- of scenariolijst noemt bestanden, gescheiden
door komma’s en afgesloten met een punt; insluiten werkt als in
[Sectie 2](#2-documents). `regel NAAM:` geeft een regel een label.

### A.3 Sjablonen en waarden

Een sjabloon bestaat uit vaste woorden en plaatsen tussen asterisken. Het
sjabloon `*een dossier* heeft voor *een onderdeel* een score van *een score*`
heeft drie plaatsen: dossier, onderdeel en score. De relatie is genoemd naar
de vaste woorden, verbonden met underscores; de woorden in een plaats geven
alleen haar naam. Hoe een zin een sjabloon kiest en wanneer dat een fout is,
staat in de Secties [3](#3-templates) en [4](#4-sentences).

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

Vereisten aan een waarde schrijf je als voorwaarden. In een document zonder
asterisken mag een sjabloon dat met `een` begint de korte vorm
`een dossier heeft een score` gebruiken: elke `een` met het woord erna is dan
een plaats. Zodra één sjabloon asterisken heeft, is `een` in de andere
sjablonen een gewoon woord. Na `; synoniem` volgt een tweede formulering van
hetzelfde sjabloon, met de plaatsen in dezelfde volgorde.

Het ingebouwde sjabloon `*een zaak* is een *soort*`, ook
`*een zaak* is van het type *soort*`, gebruikt de relatie `is_a`. In de
ontologiesectie maakt `een student is een persoon.` elke student ook een
persoon.

### A.4 Feiten, regels en voorwaarden

Een feit stelt een zin van een sjabloon. Een regel bestaat uit een
conclusie, `als` en een of meer voorwaarden ([Sectie 5](#5-facts-and-rules)).
`en` en `of` verbinden voorwaarden, en diepere inspringing groepeert nauwer.
`alle volgende:` en `minstens één van:` verbinden de voorwaarden eronder met
`en`, respectievelijk `of`, en `als:` opent een genummerde lijst voorwaarden,
zoals `1.` en `2.1.`.

Een voorwaarde is een bijzin: ze volgt de woordvolgorde van het sjabloon of
zet het werkwoord achteraan ([Sectie 18.9](#189-german-and-dutch-clauses)).
Zo past `*een dossier* heeft in het register polisstatus *een status*` ook op
`als het dossier in het register polisstatus ACTIEF heeft`, en
`*een dossier* vraagt *een toeslag* aan` op `en het dossier zorgtoeslag aanvraagt`.
`een ander dossier` en `het andere dossier` zijn dezelfde variabele.

| Voorwaarde | Betekenis |
| --- | --- |
| `het is niet zo dat A` | Slaagt als het programma geen oplossing voor `A` vindt. |
| `het dossier is niet verzekerd`, `het dossier niet verzekerd is` | Hetzelfde, met `niet` in de zin zelf: `het is niet zo dat het dossier is verzekerd`. |
| `voor alle gevallen waarin A geldt dat B` | Slaagt als er geen oplossing voor `A` gevonden wordt waarbij `B` faalt. |
| `conclusie alleen als A.` | Maakt `A` noodzakelijk. Andere regels leveren de conclusie, die wegvalt zodra haar tegengestelde is afgeleid. |

Een negatie neemt de ingesprongen voorwaarden op
([Sectie 7](#7-negation)); variabelen die alleen daar voorkomen, staan voor
een willekeurige waarde. In de regel hieronder zijn dossier en onderdeel al
gebonden, en zoekt de laatste voorwaarde of voor die combinatie enige score
bekend is.

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier beoordeeld wordt
    en de voorziening voor het onderdeel minstens een grens punten vereist
    en het is niet zo dat
        het dossier heeft voor het onderdeel een score van een score.
```

Na `; tegengestelde:` krijgt een sjabloon een tegengestelde formulering,
een aparte relatie die bij `alleen als` kan volgen uit het falen van de
voorwaarde.

**Gevallen.** Een conclusie als `een auto is groen of de auto is blauw` zegt dat
minstens één van beide zinnen geldt. `het is nooit zo dat` zegt dat een zin
onwaar is, `het staat vast dat` vraagt wat in elk geval geldt, en
`het is open of ..., zoals in welk geval` toont een geval zonder de zin
([Sectie 7.1](#71-reasoning-by-cases-extension)).

### A.5 Rekenen, datums en lijsten

Een voorwaarde mag een vergelijking bevatten met `=`, `==`, `!=`, `\=`,
`\==`, `<`, `>`, `<=`, `=<` of `>=` tussen waarden, variabelen of formules.
Een formule gebruikt `+`, `-`, `*`, `/`, `//`, `mod`, haakjes, de functies
`ceiling`, `floor`, `round`, `truncate`, `integer`, `abs` en `sqrt`, en de
[rekenfuncties van Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#52-functions-and-arities).
Een getal met een decimaalpunt is exact, zodat `0.1 + 0.2` precies `0.3`
geeft, en `round(-1.005, 2, half_up)` geeft `-1.01`;
[Sectie 9](#9-arithmetic-comparisons-and-built-in-templates) geeft de
rekenregels.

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
staat zonder `is` en de resultaatplaats in een plaats of formule
([Sectie 6](#6-functions)). Een aggregaat verzamelt een waarde per oplossing
van de ingesprongen voorwaarden, ook dubbele waarden.

```text
een totaal is de som van elke score waarvoor
    het dossier heeft voor een onderdeel een score van de score
```

Na `is` kan ook `het aantal`, `het gemiddelde`, `het minimum`,
`het maximum` of `de lijst` staan, met `elk` of `elke` voor de verzamelde
variabele. Zonder oplossingen zijn som en aantal `0` en is de lijst leeg;
gemiddelde, minimum en maximum geven dan geen resultaat.

### A.6 Scenario’s en vragen

De kennisbank geldt in elk scenario, de feiten en regels van een scenario
alleen daar. Elke vraag wordt per scenario uitgevoerd, of één keer in een
document zonder scenario.

Een vraag is één zin met voorwaarden. `welk` of `welke` introduceert een
variabele, net als het voorvoegsel `voor welk dossier:`, waarna de
voorwaarden `het dossier` schrijven. Een zin zonder variabelen vraagt of de
voorwaarden gelden. `NAAM verwacht antwoorden [...].` in een scenario geeft
de verwachte antwoordzinnen van vraag `NAAM`, zonder slotpunt; een
afwijkende verzameling antwoorden krijgt een opmerking onder de vraag.

```text
scenario dossier-Milan is:
    dossier-Milan heeft een loopscore van 4.
    loopscore verwacht antwoorden ["dossier-Milan heeft een loopscore van 4"].

vraag loopscore is:
    dossier-Milan heeft een loopscore van welke score.
```

Dit fragment gebruikt het sjabloon uit het eerste voorbeeld. Een lege
verwachting `[]` zegt dat de vraag geen antwoorden hoort te geven.
Verwachtingen voegen geen feiten toe.

### A.7 RDF-gegevens

Een LN-programma kan naast zijn `.le`-bestanden RDF-gegevens lezen
([Sectie 13](#13-rdf-data)). De prefixsectie geeft IRI’s korte namen, en de
sectie met RDF-eigenschappen koppelt een sjabloon, ook het ingebouwde
`*een zaak* is een *soort*`, aan een eigenschap. Het onderwerp van een
triple vult de eerste plaats en het object de tweede. Een sjabloon met drie
plaatsen leest uit benoemde grafen, met de graafnaam op de derde plaats. Het
feit geldt in elk scenario.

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

Met die bestanden als `scores.le` en `scores.ttl` antwoordt
`eyemind scores.le scores.ttl` met `ex:milan heeft loopscore 4.`. Een
`xsd:boolean` `true` of `1` komt overeen met `ja`, en `false` of `0` met
`nee`; `"ja"` en `"nee"` met aanhalingstekens zijn tekst. Literals
`cdt:List` en `cdt:Map` van de
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest) worden
lijsten, zoals `[T, W] zit in de tabel` in het
[voorbeeld met uurwaarden](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)
laat zien. Met `--stream-messages` wordt elk RDF-bericht afzonderlijk
beoordeeld, en beginnen zijn antwoorden met `% bericht N`.

### A.8 Benoemde en geciteerde grafen

Een derde plaats vraagt een gegeven op samen met zijn graafnaam.
[Voorbeeld met benoemde grafen](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-nl-le)

```text
de RDF-eigenschappen zijn:
    *een persoon* heeft een loopscore van *een score* in *een graaf* is ex:walkingScore.
```

In `.n3`-gegevens kan een geciteerde graaf `{ ... }` onderwerp of object van
een triple zijn. Een sjabloon met twee plaatsen voor de eigenschap van die
triple zoekt de graaf op, en een triple in de graaf test je met:

```text
de graaf bevat de triple (ex:milan, ex:walkingScore, 4)
```

Elke positie van de triple kan een variabele zijn
([Sectie 13.1](#131-quoted-graphs)). Het
[voorbeeld met een geciteerd rapport](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-nl-le)
gebruikt dit.

### A.9 Bronnen, aannames en wijzigingen

De uitbreidingen van Logical English 2 hebben in LN Nederlandse woorden en
dezelfde betekenis als in LE (Secties [2](#2-documents),
[7](#7-negation), [11](#11-abduction) en [12](#12-flip-queries)). Een feit
kan zijn bron en herkomst meekrijgen, elk na een komma.

| Schrijfwijze | Betekenis |
| --- | --- |
| `, volgens BRON` | De bron van het feit. |
| `, zoals vermeld in DOCUMENT op VINDPLAATS` | Het document van het feit. `op VINDPLAATS` mag wegvallen. |
| `, omdat "..."`, `, vergelijk "..."` | Een toelichting die niets aan het bewijs verandert. |
| `scenario NAAM is, zoals vermeld in DOCUMENT:` | Het standaarddocument van de feiten van het scenario. |
| `regel NAAM met herkomst DOCUMENT, vergelijk "...":` | De herkomst van een regel. Die verandert niets aan het bewijs. |
| `DOCUMENT is gepubliceerd op "..."`, `de tekst van DOCUMENT staat op "..."` | Waar een document staat. eyemind slaat de zin over. |

De bron van een feit is die na `volgens`, anders zijn document. Een
voorwaarde `C volgens S` slaagt als `C` volgt uit de kennisbank en de
scenariofeiten waarvan de bron toelaatbaar is onder `S`, wat het ingebouwde
sjabloon `*een bron* is toelaatbaar onder *een kader*` uitdrukt.

Een zin van een aanneembaar sjabloon mag worden aangenomen als het programma
hem niet kan bewijzen. Na `;` maakt `aanneembaar`, `onbekend`, `aangenomen`,
`beoordeeld`, `open norm` of `evaluatief` een sjabloon aanneembaar.
`het is onbekend of ZIN.` maakt de zinnen die `ZIN` beschrijft aanneembaar.
`het mag niet waar zijn dat C.` is een integriteitsbeperking, en
`het is niet zo dat ZIN.` in een scenario sluit de aanname van die zin uit.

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
Het antwoord rust op een aanname, die eronder staat.

```text
% vraag volledig bij scenario dossier-Milan
dossier-Milan is volledig.
% aangenomen dat dossier-Milan heeft een verklaring van een arts
```

Elke volgende verzameling aannames begint met `% of aangenomen dat`.
`en onbekenden [...]` verwacht ook de aannames; met
`en eventuele onbekenden` vergelijkt eyemind alleen de antwoorden, en zonder
een van beide horen de antwoorden op geen aanname te rusten.

Een vraag `welke minimale wijziging van het scenario zorgt ervoor dat DOEL`
zoekt de kleinste verzamelingen wijzigingen aan de scenariofeiten waarna
`DOEL` zonder aannames geldt, elk met de wijzigingen verbonden door `en`,
zoals `voeg toe: stern is geringd` of `verwijder: stern is geringd`, of
`geen wijziging nodig`. `NAAM verwacht wijzigingen [["voeg toe: ..."]].` legt
de verwachte verzamelingen vast. Een voorwaarde `prolog DOEL` voert een
Prolog-doel uit, zoals in LE; `prolog` en de Prolog-syntaxis blijven
onvertaald.

### A.10 Compilatie naar Logic Script

LN compileert naar LS zoals LE ([Sectie 14](#14-compilation-to-ls)): feiten
en achterwaartse regels (`implied_by`), met het scenario als eerste argument
wanneer er scenario’s zijn, en per vraag een `le:answer`-term met de naam,
het scenario en de antwoordvariabelen. `--program` schrijft het
gecompileerde LS-programma.

### A.11 Antwoorden, uitleg en bewijzen

De CLI schrijft antwoordzinnen onder de kop `% vraag NAAM` of
`% vraag NAAM bij scenario SCENARIO`, met de gevonden waarden in plaats van
de variabele woordgroepen; een open variabele verschijnt als `_`. Een vraag
zonder resultaten krijgt `% geen antwoorden`, en een afwijkende verwachting
een regel die begint met `% afwijking:`.

| Opdrachtregeloptie | Resultaat |
| --- | --- |
| `--to le` | Schrijft de Nederlandse antwoordzinnen van een LN-programma. |
| `--to eyemind` | Schrijft de antwoordtermen in Logic Script-vorm. |
| `--explain` | Leest de afleiding uit een gecontroleerd bewijs en schrijft haar in het Nederlands. `omdat` begint de redenen, `en` voegt redenen toe en inspringing toont onderliggende afleidingen. |
| `--proof` | Schrijft een bewijsdocument in JavaScript-vorm voor de antwoorden van het gecompileerde programma. |
| `--check-proof BESTAND` | Controleert een bewijs tegen het programma dat uit dezelfde invoer wordt gecompileerd. |
| `--prove-and-check` | Maakt een bewijs en schrijft het controlerapport. |

De uitleg volgt de afleiding in het bewijs, en houdt binnen een ontkenning
de formulering van een open variabele aan, zoals `een einddatum` en daarna
`de einddatum`. De bewijscontrole
([LS-specificatie](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking))
bevestigt de antwoorden onder de ingevoerde feiten en regels; of die de
bedoelde praktijk weergeven, beoordelen de mensen die het programma
opstellen.

### A.12 Gebruik vanuit JavaScript

`compileLe(inputs, io)` neemt paren `[tekst, bestandsnaam]` aan en levert
onder meer `program` en `text`, de gecompileerde LS-bron.
`run(loaded.program)` beantwoordt de vragen, en `writeLe(result, loaded)`
schrijft de antwoorden in de taal van het document. Voor insluitingen kan
`io` de functies `readFile` en `readDocument` leveren. Het voorbeeld
[mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
geeft een compleet programma met opgeslagen antwoorden, bewijs en
controlerapport.
