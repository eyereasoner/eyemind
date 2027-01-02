# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Logic Markdown specification

```text
Title:      Logic Markdown
Version:    eyemind 1.5.14
Date:       2027-01-02
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Logic Markdown gives a small set of Markdown constructs a precise reading
as Logic Script (LS). A list supplies facts, RDF data can supply more, another list supplies the conditions
of a rule and a task list tests the results. Checks look at every answer in a second way that can disagree with the rules. The rest of the document can
explain the policy. What the reader sees is what the program says. Text
needs no quotes, and a link names a thing on the web, an RDF property or a blank node of its page.
Rules can calculate, existential rules can say that something exists, and a heading with `or` keeps several possibilities open. See the [example](https://eyereasoner.github.io/eyemind/examples/deck/discount-md)
and the [conformance suite](https://eyereasoner.github.io/eyemind/md-conformance/).

## Table of contents

- [1. Scope](#1-scope)
- [2. Documents](#2-documents)
- [3. Facts](#3-facts)
  - [3.1 RDF data](#31-rdf-data)
  - [3.2 RDF Messages](#32-rdf-messages)
  - [3.3 RDF profiles](#33-rdf-profiles)
  - [3.4 Checked messages](#34-checked-messages)
  - [3.5 Lists](#35-lists)
- [4. Rules](#4-rules)
  - [4.1 Alternatives and cases](#41-alternatives-and-cases)
  - [4.2 Unknown amounts](#42-unknown-amounts)
  - [4.3 Recursion with new values](#43-recursion-with-new-values)
- [5. Answers](#5-answers)
- [6. Expectations](#6-expectations)
  - [6.1 Checks](#61-checks)
- [7. Proofs](#7-proofs)
- [8. Private facts](#8-private-facts)

---

## 1. Scope

This specification defines a line-oriented subset for UTF-8 `.md` files.
It uses the appearance of task lists in
[GitHub Flavored Markdown](https://github.github.com/gfm/). It reads the
source directly. It does not interpret HTML, execute code, retrieve links or
parse natural language. Within values it reads links and refuses other inline
Markdown formatting.

A processor must reject malformed logical constructs and unmet expectations, and report failed checks.
A successful evaluation must return the complete answers below or report a
resource limit. The translation to [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)
defines what a proof establishes.

## 2. Documents

One or more files form one program in input order. Each file starts outside
a section. Definitions and uses can occur in either order across the files.
RDF inputs can accompany them and supply facts as Section 3.1 describes. No other
input participates. At least one question is required.

A heading has one to six leading hashes, whitespace and a title. Ignore
optional trailing hashes preceded by whitespace. A level one or two heading
ends the preceding section. Six exact level two titles open logical sections.

| Heading | Meaning |
| --- | --- |
| `## Data` | Each bullet names a relation for an RDF property or class. |
| `## Facts` | Each bullet states one fact. |
| `## Rules` | Each level three heading gives one rule head, or alternatives, with `if` before conditions. `never if` is a fuse. |
| `## Questions` | Each bullet asks one question. |
| `## Checks` | Each level three heading names answers and ends with `only if`. Its bullets are the conditions they must meet. |
| `## Expectations` | Each bullet tests one ground question. |

Three more titles, `## Credential`, `## Presentation` and `## Verification`, make a page sign, present or
check facts, as Section 8 describes. They too are logical sections.

A heading ends the current rule. A bullet starts with `-`, `+`
or `*` and whitespace. Each heading or bullet occupies one
line. Ignore surrounding whitespace, blank lines, lines indented by at least four
spaces or a tab, and other prose, except as stated below. A fence of three or more backticks or
tildes with up to three leading spaces hides lines through a closing fence
of at least as many of the same character. A line starting with `<!--`
after trimming hides lines through the first line containing `-->`, with any text after it.
Close each comment and fence in the same file. Examples in prose should
use fences so they contribute no statements.

A line that a reader takes for logic must not be ignored, because a missing condition
or fact changes the answers. Reject the following lines outside fences, and outside comments except where stated.

- In a logical section:
  - an indented line, as above, that starts with a list marker and whitespace or with a pipe,
    or that directly follows a bullet;
  - a line that starts with one to nine digits, a period or closing parenthesis, and whitespace;
  - a line that starts with `-`, `+` or `*` directly followed by a Unicode letter, `?`, `(` or `[`,
    unless it starts with `*` and has another `*`;
  - a line of prose directly after a bullet, without a blank line, comment or fence between them;
  - a line that starts with a pipe, because facts are bullets and not table rows;
  - the last line of a comment when it has anything after `-->` besides whitespace and whole comments.
- A heading that resembles one of the six titles, or equals one of the three except for case, periods, colons and whitespace at its end, without being that level two heading. Headings below
  level two inside a logical section are exempt.
- A heading below level two in a logical section that reads as a rule head, except a level three heading under `## Rules` or `## Checks`. It does when each of its
  alternatives is a relation directly followed by its values in parentheses, with or without `never`, or a comparison that starts
  with a name directly followed by an opening parenthesis. Leave out `if` or `only if` at its end first. The heading `never if` reads as a rule head too. Under `## Facts`, a single relation without `never` and `if` is
  exempt, because answers copied there have their question as heading.
- A line of only `=` or only `-` directly after a line that resembles one of the six titles.
- The last line of a comment when the text after `-->` reads as a heading that resembles one of the titles or equals one.

A list marker is `-`, `+`, `*`, or one to nine digits with a period or closing parenthesis.
A title resembles a reserved one when, in lower case and without periods, colons
and whitespace at its end, it equals that title in lower case or, except for `Data`, the title without its final `s`. For `Questions` and
`Expectations` it also does when both have at least six letters and at most two
insertions, deletions or replacements of a letter turn one into the other.

## 3. Facts

A fact is a bullet with one ground atom: a relation followed by one or more values in parentheses, separated by commas. Repeating
a fact has no effect.

```markdown
## Facts

- passenger(Alice, 16)
- [type]([Socrates], [Human])

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[Socrates]: http://example.org/socrates#Socrates
[Human]: http://example.org/socrates#Human
```

Reject a fact with a variable, a comparison, `or`, `not`, `never`, `certain` or `open`. Any other level three heading in this section is prose, except as Section 2 states.

A name starts with an ASCII letter followed by ASCII letters, digits or
underscores. Case matters. Relations and variables have names. A variable
is `?` followed by a name. Variables occur only in rules and questions.

A value has one of these forms.

| Form | Example | Denotes |
| --- | --- | --- |
| Integer | `-12` | The exact integer. |
| Decimal | `0.5` | The exact decimal number. |
| Float | `5e-1`, `1.2e-3` | The nearest 64-bit floating-point number. |
| Date | `2026-12-24` | The day in the Gregorian calendar. |
| Plain text | `Blue tit` | The string itself. |
| Quoted string | `"16"` | The string of the JSON literal. |
| Link | `[Ada](https://example.org/ada)` | The IRI in parentheses. |
| Address | `<https://example.org/ada>` | The IRI in angle brackets. |
| Local link | `[the museum](#museum)` | The blank node with this name in its file. |
| Reference | `[Ada]` | The value of the link with this label and the address that the file gives it. |
| List | `(Gent, Brugge)` | The values in this order ([Section 3.5](#35-lists)). |

An integer is a sequence of decimal digits with an optional minus sign. A decimal
adds a period and digits. A **float** is an integer or a decimal followed by `e`,
an optional sign and digits. It denotes the IEEE 754 binary64 number nearest to it, and
must be finite. Turtle and SPARQL tell the three kinds apart in the same way.

Integers and decimals are the **exact numbers**. Two exact numbers that are numerically
equal are the same value, so `2`, `2.0` and `2.00` match each other. RDF
keeps such literals apart as terms. A float differs from every exact number as a value, also
when they are numerically equal.

Codes such as telephone numbers can look like numbers. Reject a number whose integer part has
a zero before another digit, such as `0475`, and one with the exponent letter `E`, such as `12E4`. Quote
a code, as in `"0475"`.

A **date** has four digits for the year, two for the month and two for the day, separated
by hyphens. It denotes the same day as an `xsd:date` without a time zone. Reject text of this form that names
no day, such as `2026-02-30`, and the year `0000`. A date differs from every string and number.

Strings and local names are compared in Unicode Normalization Form C, so an accented
letter is the same whether it is written with one code point or two.
Plain text starts with a Unicode letter or digit. It has no control character,
line separator, double quote, backtick, asterisk, angle bracket, square
bracket, backslash or pipe. In an atom a comma ends it. It includes names, `true` and `false`. A run of
space separators denotes one space, as in rendered Markdown. Reject text
made only of digits, commas and periods unless it is a number, text with the form of a
float or date that is refused above, text that
starts with `http://` or `https://`, and text where `?` precedes an ASCII
letter without a Unicode letter or digit before it. Such text needs quotes.

An IRI starts with `http://`, `https://` or `urn:`. It has no
whitespace, angle brackets, double quotes, backticks, backslashes or pipes, and within a
link no parentheses. Write these characters percent-encoded. A link label is nonempty and has no square or
angle brackets, double quotes, backticks, asterisks, backslashes or pipes.
Two links denote the same value exactly when their IRIs have the same
characters. So `https://example.org` and `https://example.org/` are different names, as in RDF. A label only affects presentation. An IRI differs from every string.

A local link has the same kind of label, followed in parentheses by `#` and a
nonempty local name. The name has no whitespace, `#`, parentheses, angle brackets,
double quotes, backticks, backslashes or pipes. The name is a **blank node
identifier** and the thing it denotes is a **blank node**, as `_:museum` in
[Turtle](https://www.w3.org/TR/turtle/#BNodes). Two local links denote the
same blank node exactly when they occur in the same file and their local names
have the same characters. The scope of the identifier is its file, as
[RDF](https://www.w3.org/TR/rdf11-concepts/#section-blank-nodes) prescribes for a document.
The name need not match a heading.

A **reference** is the label of a link in square brackets, without an address. The file gives the address on a line of its own,
the **definition** of the label, as Markdown does.

```markdown
- mayState([HR office], [clearance])

[HR office]: https://example.org/badges#hrOffice
[clearance]: https://example.org/badges#clearance
```

- A definition is a label in square brackets, a colon, optional whitespace, and an address that a link can have in parentheses. It can stand
  anywhere in the file outside fences, comments and indented lines, before or after its use. It cannot directly follow a line of prose or a bullet, because
  Markdown would read it as part of them. Such a line, and one with any other address, defines nothing.
- Two labels are the same when they are equal in lower case and in Normalization Form C, with each run of whitespace as one space. Two definitions
  of a label in one file must have the same address.
- A reference can stand wherever a link can in the facts, rules, questions, expectations and `## Data` items, and means the link with its own label and
  the defined address. Reject a reference without a definition. A bracket pair directly followed by `[`, or by an address in parentheses, is no
  reference, and neither is the box of an expectation.
- A definition also gives its address a label for the answers, when no link or reference in the file does.

Blank nodes are compared as names. A blank node equals itself and differs from
every other value, although RDF leaves open that two blank nodes denote one resource.

A relation is named by a word, or by the IRI of an RDF property. In the second case it is written as a link, a reference or an address in angle brackets, directly before the
parentheses.

- Such an atom has two places, the subject and the value of the property. It can have a third for the graph or message, or two more for both, as in Section 3.1. Reject any other
  number, and a local link as a relation. The members of a class are written with the property `rdf:type`, as in `[type](?x, [Human])`.
- The IRI names the same relation in every file. With another number of places it is another relation, and they say nothing about each other.
- The triples of the RDF inputs with this property are facts of the relation, as if Section 3.1 had an item for it. No item is needed. Such a
  relation is known even when neither the page nor the RDF inputs have a fact of it.
- An item under `## Data` names a relation of its own. A fact or rule of the page for `age` adds nothing to the property that the item selects.

### 3.1 RDF data

Each bullet under `## Data` selects triples of the RDF inputs as facts of a relation.

```markdown
## Data

- loan(?loan) is a [Loan]
- due(?loan, ?date) is [due on]
- score(?place, ?score, ?graph) is [score]

[Loan]: https://example.org/library#Loan
[due on]: https://example.org/library#dueOn
[score]: https://example.org/score
```

| Form | Facts |
| --- | --- |
| `name(?s, ?o) is LINK` | The subject and object of each triple whose predicate is the IRI, in every graph. |
| `name(?s, ?o, ?g) is LINK` | The same for named graphs only, with the name of the graph. |
| `name(?s) is a LINK` | The subject of each `rdf:type` triple whose object is the IRI, in every graph. `is an` means the same. |
| `name(?s, ?g) is a LINK` | The same for named graphs only, with the name of the graph. |
| `name(?s, ?o, ?g, ?m) is LINK` | The triples of messages only, with their graph and message ([Section 3.2](#32-rdf-messages)). |
| `name(?s, ?g, ?m) is a LINK` | The same for the instances of a class. |

`LINK` is a link, a reference or an address with an IRI. The places are different variables, whose
names only inform the reader. Several items may name one relation, and one IRI may occur in several items. Such a
relation can also have facts and rules on the page, and then has the facts of all of them. Without RDF inputs the items
state no facts. RDF inputs without any item under `## Data` or relation named by an address are an error. Triples that no item
selects have no effect. No subclass, subproperty or other entailment is added, unless a run asks for a profile of
Section 3.3.

An RDF term denotes a value as follows.

| RDF term | Value |
| --- | --- |
| IRI | The IRI, with any scheme. |
| Blank node | A blank node, different from those of links and of other inputs. |
| `xsd:integer` and the types derived from it | The integer. |
| `xsd:decimal` | The exact decimal number. |
| `xsd:double`, `xsd:float` | The nearest 64-bit floating-point number, when finite. |
| `xsd:date` without a time zone, of a day that Section 3 can write | The date. |
| `xsd:boolean` | The string `true` or `false`. |
| Any other literal | Its lexical form as a string, in Normalization Form C. |
| Triple term | A triple of these values. |

The last kinds include `xsd:string`, language-tagged strings, `xsd:dateTime` and literals that are ill-typed. Their
datatype and language tag are not kept, so `"chat"@en` and `"chat"@fr` are the same string. A
comparison that needs a number or a date stops with an error on such a string.

### 3.2 RDF Messages

An [RDF Message Log](https://w3c-cg.github.io/rsp/spec/messages) is read in one of two ways.

A processor that **streams** the log runs the program once per message, in order. The facts of a run are
those of the program, of the triples in that message and of the other RDF inputs. Nothing is kept from one message for the next.
The triples of the message are asserted, so the message can state whatever the program reads. A program that names a
property of the message vocabulary below, or has an item with a place `?m`, reads each streamed message as a replayed log of that one message instead. Its `offset` keeps the
number of the message in the stream.
The answer to message N starts with the line `# Message N` and an empty line, and an empty line
separates two answers. Every expectation is tested in every run.

Otherwise the log is **replayed** as one graph in the vocabulary
`https://eyereasoner.github.io/eyemind/vocab/message#`. An envelope for each message has its number as
`offset` and its content as `payload`, and the envelopes are linked in order by `nextEnvelope`.
The payload describes the triples of its message and does not assert them. So only an item with a last place `?g` or `?m`
in Section 3.1 selects a triple of a message.

With both places, `?m` holds the payload, whichever graph of the message the triple is in. `?g` holds the name of the graph as the message
gives it, or the string `default graph`. No graph has a string as its name, so a message cannot imitate that. A triple in two graphs of a message
gives two facts. Triples that are not in a replayed message give none.

With `?g` alone, that place holds the payload for a triple in the default graph of its message. A named graph
has a node of its own there, which `namedGraph` links from the payload and `graphName` links to its name. A page about
messages with named graphs is therefore simpler with both places.

```markdown
- temperature(?reading, ?degrees, ?graph, ?payload) is [temperature](https://example.org/alerts#temperature)
- payload(?message, ?payload) is [payload](https://eyereasoner.github.io/eyemind/vocab/message#payload)
```

The addresses of the envelopes, payloads and graphs of messages start with `urn:eyemind:message-log:`. They are names for one run,
and say nothing about what else they could mean. An RDF input that is not a message log and has such an address in any place is
an error when a log is replayed, as it could otherwise add triples to a message. A message may use one, and is quoted as
always. What names a message outside the run is its digest ([Section 3.4](#34-checked-messages)).

A message stream profile says how the messages of a stream are read for some use. It can also say how a stream shows that it follows the
profile, for example by a type. A profile can be a page of its own, whose rules conclude a relation that other pages use, and one of their conditions can
recognize the stream. A processor does not look for profiles itself. Those who run the program give the pages that may apply.

A blank node label names a different node in every message. A replayed log is an error when no item has a place for the graph
or message and none names a property of the message vocabulary, because the program could not read it.

### 3.3 RDF profiles

A processor may offer profiles, which derive triples from the RDF inputs before the program reads them. A run
names the profiles it applies. eyemind has these:

| Switch | Triples that the items under `## Data` can also select |
| --- | --- |
| `--owl2rl` | The entailments of OWL 2 RL, including RDFS. |
| `--skos` | The entailments of SKOS Core. |
| `--qudt` | Quantities converted to SI units. |
| `--shacl` | The SHACL validation report. |
| `--odrl` | The evaluation report of an ODRL snapshot. |

- Profiles combine, and each then reads what the others entail. An item under `## Data` selects the
  given and the derived triples alike, and a value counts once however many triples state it.
- The program reads the triples of the profiles and adds none to them. Its own facts and conclusions have no effect on
  an entailment or a report, so a rule can use `not` on a relation of derived triples.
- A blank node that a profile creates, such as a validation report, is a blank node of its own.
- A literal that a profile computes has the value of Section 3.1, but its string is not normalized. A triple whose subject is a literal is
  not selected.
- A contradiction that a profile finds contradicts the program, so no question has an answer
  ([Section 5](#5-answers)).
- A profile needs RDF inputs. `--odrl` reads a message log only when it is streamed.
- With streaming, the profiles reason over each message together with the other RDF inputs. In a
  replayed log they see the envelopes, and not the triples that a payload describes.

A proof covers the program, the data and the rules of the profiles together. It must be checked with the same profiles.

### 3.4 Checked messages

Four properties of the message vocabulary ask the processor to check messages. It states them about the payload of
a message when the program has an item for them:

| Property | Value |
| --- | --- |
| `verifiedKey` | The key of each signature on the message that is valid |
| `failedKey` | The key of each signature that does not fit, although a usable key is given |
| `unknownKey` | The key that a signature names, when no usable key is given for it |
| `digest` | The digest of the message, as text |

```markdown
- signed(?payload, ?key) is [verified key](https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey)
- holder(?key, ?party) is [controller](https://w3id.org/security#controller)
```

A signature is a [Data Integrity](https://www.w3.org/TR/vc-data-integrity/) proof of the cryptosuite
[`eddsa-rdfc-2022`](https://www.w3.org/TR/vc-di-eddsa/). In a message it is a named graph:

```turtle
_:message sec:proof _:proof .
_:proof {
  [] a sec:DataIntegrityProof ;
    sec:cryptosuite "eddsa-rdfc-2022"^^sec:cryptosuiteString ;
    dct:created "2026-12-29T09:00:00Z"^^xsd:dateTime ;
    sec:proofPurpose sec:assertionMethod ;
    sec:verificationMethod <https://example.org/badges#hrKey> ;
    sec:proofValue "z…"^^sec:multibase .
}
```

- A graph is a proof when exactly one triple of the default graph links to it with `sec:proof`, all its triples have one subject,
  and that subject is a `sec:DataIntegrityProof`.
- The proof signs all other triples of the message, those of its named graphs included. Only proofs and the links to them are
  left out, so a message can carry several signatures.
- A proof has the properties shown, each once. `dct:created` may be missing, and is signed but not judged. A proof with any
  other property, such as `sec:expiration` or `sec:challenge`, is not valid, because the processor would not check what it asks.
- The key is the `sec:publicKeyMultibase` of the verification method in an RDF input that is not a message log. A key
  in a message is never used, and neither is one with `sec:revoked` or `sec:expires`.

The digest is the SHA-256 hash, in lowercase hexadecimal, of the canonical N-Quads that
[RDFC-1.0](https://www.w3.org/TR/rdf-canon/) gives for the triples that a proof on the message signs. Another signature therefore does not
change it. A message with no such triples has no digest.

Only the processor states these four properties. An RDF input that is not a message log and has one of their addresses in any place is
an error when the program has an item for one of them. A message may use them, and says then what its sender has
found out about some message. As with any property of a message, only a relation with a last place for the message reads
that:

```markdown
- digest(?message, ?digest) is [digest](https://eyereasoner.github.io/eyemind/vocab/message#digest)
- reportedDigest(?checked, ?digest, ?report) is [digest](https://eyereasoner.github.io/eyemind/vocab/message#digest)
```

Anybody can add a signature that does not fit to a message. So `failedKey` tells why a message without a valid signature does not
count, and is no reason to refuse a message that has one.

The processor says on standard error why it does not accept a proof, unless an item reads that outcome. A proof that is no
complete proof of this kind gives no fact. What a signer may state is for the rules of the program to say. A signature can only
be checked with the complete message, and not with triples taken from it or merged with others. It shows who made a
message. It does not show that the message is true, or that it was not sent before. A proof of the program is
checked with the messages and keys, whose signatures and digests are computed again.

### 3.5 Lists

A **list** is a value that holds other values in a fixed order. It can stand wherever an atom has a value.

```markdown
## Facts

- route(coast, (Gent, Brugge, Oostende))
- route(nowhere, ())

## Rules

### start(?route, ?city) if

- route(?route, (?city, ...?rest))
```

- A list starts with a parenthesis, has values separated by commas, and ends with the matching parenthesis. The
  values can be lists. `()` is the **empty list**, and `(Gent)` has one value.
- In a rule, question or check a place can be a variable. After at least one place, the last one can be `...` directly followed by a variable, which stands for
  the **rest** of the list, itself a list. So `(?city, ...?rest)` matches every list that is not empty.
- In the head of a rule `...` followed by a variable can be any place of a list, and more than one. The values of that list then stand in its place, in order, so `(...?done, ?city)` adds
  a value at the end. Another value than a list is an error that ends the run. Reject `...` anywhere else.
- An argument is a list only when it starts with a parenthesis. Text such as `Loans (2027)` stays text, and its parentheses do not protect a comma.
  Inside a list, quote text that has a parenthesis of its own.
- Two lists are the same value when they have the same number of values and these are the same in order. So `(1, 2)` differs from `(2, 1)`.
  A list differs from every other value, except that the quoted string `"[]"` denotes the empty list.

RDF collections remain the triples that RDF makes of them. No list is read from RDF data.

## 4. Rules

An atom is a relation, a name or an address as in Section 3, followed by one or more comma-separated values or
variables in parentheses. Commas inside quoted strings and links do not
separate arguments. Whitespace around arguments is optional.
Every relation named by a word must have a fact, a rule head or an item under `## Data`, and one consistent arity.

```markdown
### discount(?person) if

- passenger(?person, ?age)
- ?age < 18
```

A level three heading under `## Rules` is a **rule head**, and the bullets below it are its conditions. It ends with whitespace and
the word `if` exactly when there are conditions. A heading with conditions and without `if`, one with `if` and without conditions, and one with
`only if`, which belongs to the checks of [Section 6.1](#61-checks), are errors.

Each bullet below a rule head is a positive atom, `not` followed by
whitespace and an atom, `some` followed by whitespace and a variable, a
comparison between two expressions, or a form of [Section 4.1](#41-alternatives-and-cases) or [4.2](#42-unknown-amounts).
An expression is a value, a variable or a **calculation**. The comparison operator
is the first one outside quoted strings, links and parentheses. A bullet without
one is an atom.

A calculation starts with a parenthesis, starts with a function name directly followed by a
parenthesis, or has an arithmetic operator between whitespace. It is built from
the following parts. Other text in a calculation is an error.

| Part | Meaning |
| --- | --- |
| Number, variable | An integer, a decimal, a float or the number a variable denotes. |
| `pi`, `e` | The floats nearest to these constants. |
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
| `mod(x, y)` | The remainder `x - y * n` for the whole number `n` that gives it the sign of `y` or makes it 0. |
| `length(L)` | The number of values of a list, given as a variable or a list. |
| `count(A, ...)` | The number of ways to match one or more atoms. |
| `sum(x for A, ...)` | The sum of `x` over the ways to match the atoms. |
| `min(x for A, ...)`, `max(x for A, ...)` | The smallest or the largest `x`, a number or a date. |
| `list(x for A, ...)` | The list of `x` over the ways to match the atoms, in LS term order. |

Whitespace surrounds each arithmetic operator. A minus sign directly before digits, where a
number is expected, belongs to the number. Such a number needs parentheses as the base of `^`.
Implementations must accept 100 nested parentheses, function calls and powers, and may refuse more.

The last four rows are **totals**. A total speaks about all facts that match, as in this rule, which gives each day its takings:

```markdown
### takings(?day, ?total)

- open(?day)
- ?total = sum(?pieces * ?price for sale(?receipt, ?day, ?product, ?pieces), price(?product, ?price))
```

A variable of a total that occurs in a positive atom of the rule, or in an earlier assignment, has the value it has there, so the rule
gives one total for each. Every other variable of its atoms is local to the total and stands
for every value. A local variable must not occur in the head, in a negative atom, or elsewhere in the rule without a value of its own.
Two totals of a rule can use one name for local variables of their own.
On a page with an unknown amount called `count` or `sum` (Section 4.2), that name means the amount.

A way to match is a choice of one fact for each atom that agrees on the variables. Facts are a set, so a fact that is stated or derived more than
once counts once, while two facts that give the same `x` both count.
A count or sum without a match is 0, and a list is empty. Without a match, `min` and `max` have no value and the condition fails.
Each `x` must be a number. For `min` and `max` it can also be a date, and for `list` any value. Another value, or a mix of numbers and dates, is an error that ends the run.
A sum of exact numbers is exact. When some are floats, add those from the smallest to the largest,
and then add the exact sum, converted to the nearest float.

The atoms of a total are positive. Reject `not`, comparisons, the forms of Sections 4.1 and 4.2 and another total inside it: a helper relation can state any of these.
Reject a total over a relation that cases decide, except through `certain` in a helper rule. A total waits until all facts of its relations are known,
so reject a rule whose head its atoms depend on.

A condition can also ask about the values of a list:

| Condition | Holds when |
| --- | --- |
| `V in L` | `V` is a value of the list `L`. It gives a variable that has no value yet each value of the list. |
| `V not in L` | `V` is no value of the list `L`. Every variable has a value already. |

`V` is a value or a variable, and `L` a list or a variable. Whitespace surrounds the words. These conditions are evaluated among the comparisons, in source order.
A comparison with `=` or `!=` can have a list on either side: text in parentheses that is empty or has a comma of its own is a list, and
any other is a calculation. Where `in` or `length` meets a value that is no list, the run ends with an error.

There must be at least one positive atom or total, except as stated in Sections 4.1 and 4.2.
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

Every other variable of the rule must occur in a positive atom, or only inside totals. A comparison may use an assigned variable
only after its assignment. The head and negative atoms may always use it.

Match all positive atoms, then assignments and comparisons, then negative atoms,
in source order within each group. Equality `=` and inequality `!=` compare
values, so `1 = 1.0` holds and `1 = 1e0` does not. Ordering `<`, `<=`, `>` and `>=` and
every comparison with a calculation require numbers on both sides and compare their
numerical values. Both also compare two dates, the earlier one being smaller.

Dates count days. A date minus a date is an integer, the number of days from the second to the first, negative when the first
comes earlier. A date plus or minus an integer, or an integer plus a date, is the date that many days later or earlier in the
Gregorian calendar, which also holds for days before it was introduced. A result outside the years 0001 to 9999 is an error, and
so is any other calculation with a date: a sum of two dates, a number minus a date, a decimal or float number of days, a product, a quotient, a power or a function.

A value of another kind is an error, also when a variable is bound to it as the condition is reached.
So is comparing a date with a number by order. Such an error ends the run, because a condition that merely
failed would look like a negative answer. An earlier condition in the
rule, such as `?price != free`, can exclude such values.

On exact numbers, `+`, `-`, `*`, `mod`, `abs`, `min`, `max`, `count`, `sum`, `floor`, `ceiling`, `round` and
powers with an integral exponent of at least zero are exact, without a limit on
the number of digits. A quotient of exact numbers is exact when it has a finite decimal
expansion. Otherwise write it in lowest terms as P / Q, take the larger of 0 and
34 + digits(Q) - digits(P) decimal places, where digits counts the decimal digits of the absolute value,
and round to nearest with ties to even. This keeps at least 34 significant digits. A power with a
negative integral exponent is the quotient of 1 and the power with the opposite exponent.

Every other calculation is one on floats. This holds when an operand is a float, and always for
a power of exact numbers with an exponent that is not integral, `sqrt`, `exp`, `ln`, `log`, `degrees`, `radians` and the
trigonometric functions. Convert each exact operand to the nearest float and
calculate as in LS Section 5. The result is a float, and an integer for `floor`,
`ceiling` and `round`. A comparison of a float with an exact number converts the
latter in the same way. An implementation may also accept an integer beyond the range of
binary64 in a logarithm.

An undefined result, such as `1 / 0`, `mod(1, 0)`, `ln(0)` or `sqrt(-1)`, and a float beyond the range
of binary64 are errors that end the run, also when a later condition would fail. An earlier condition in the
rule can exclude such operands.
A negative atom succeeds when the corresponding fact is absent: no fact states it and no rule concludes it.
That something is false is stated with `never` ([Section 4.1](#41-alternatives-and-cases)).
Conclude the head when all conditions hold. Multiple rules give alternatives.
Use the forward evaluation and stratification of LS Sections 6–8, including
its rejection of unstratifiable programs. A relation depends on the relations in
the bodies of its rules, directly or through other rules. A rule that makes new values may depend on its own results only
as [Section 4.3](#43-recursion-with-new-values) allows. The chase therefore terminates and every evaluation is finite.

The heading `never if` makes a **fuse**. It says that its conditions never hold together.

```markdown
### never if

- state(?door, locked)
- state(?door, open)
```

When they do, for some values of the variables, the facts and rules contradict each other. No question has an answer, and the run ends as
[Section 5](#5-answers) describes. A fuse concludes nothing that a rule, question or check can use, so `some` is an error in it. It
needs a positive atom or a total, and at least one condition. The heading `never` alone is an error.
A fuse is `contradiction` of [LS Section 8.5](https://eyereasoner.github.io/eyemind/LS-SPEC#85-contradictions).

### 4.1 Alternatives and cases

A rule can say that at least one of several atoms holds without saying which,
and that an atom is false. A question can then ask what holds whichever way
the alternatives turn out.

```markdown
## Rules

### green(?car) or blue(?car) if

- car(?car)

### never rusty(beetle)

## Questions

- certain inspect(?car)
- open inspect(?car)
```

A **literal** is an atom, or `never` followed by whitespace and an atom, its
**denial**. A **case** settles the alternatives in a way that every rule and fact allows.

| Form | Where | Meaning |
| --- | --- | --- |
| `L1 or L2` | A rule head, with two or more literals | At least one of them holds. More than one may. |
| `never A` | A rule head, an alternative, a condition | `A` is false. |
| `certain L` | A condition, a question, an expectation | `L` holds in every case. |
| `not certain L` | A condition | `L` is not certain. |
| `open L` | A question, an expectation | Some case leaves out `L`. |

Whitespace surrounds the word `or`. It separates alternatives outside
quoted strings, links and parentheses. The words `never`, `certain` and `open`
have this meaning only before whitespace and a name, so `open(?door)` is an ordinary atom.
Conditions, questions and expectations have no `or`.

There are two negations. `not A` says that the page cannot derive `A`, and `never A` that `A` is false.

| | `not A` | `never A` |
| --- | --- | --- |
| Where | A condition | A rule head, an alternative, a condition, or after `certain` or `open` |
| Rests on | The absence of `A` from all facts, given and concluded | A rule that states the denial, or alternatives that leave nothing else |
| When `A` is added as a fact | The condition fails, and what rested on it is not concluded | No case is left, if `never A` was certain |

An atom that is not derived is not thereby false, so `not A` never gives `never A`. For a relation that a case decides, `not A` is an
error, and there are two conditions to choose from: `not certain A` holds when some case leaves out `A`, or when no rule can
reach it, and `never A` holds in the cases where `A` is false.

`open` answers for every atom that can hold and is not certain, also for one that is
certainly false. Ask `certain never A` to tell the two apart.

A case **decides** a relation when an `or` or `never` names it, in a rule or after
`certain` or `open`, or when it is in the head of a rule with a condition `never A` or with a plain
atom of a relation that a case decides. The following hold for such relations.

- A condition `not`, a question or an expectation must not name one without `certain` or `open`.
- A rule with a condition `certain L` or `not certain L` must not have one in its head.
- A rule with `some` must not have one in its head.

A condition `certain L` counts as a positive atom. Each variable of a
condition `never A` must occur in a positive atom. A rule without
conditions is allowed when its head has alternatives or a denial and no variables.

A fuse with a condition that a case decides does not end the run by itself. It excludes the cases in which its conditions hold, so
`never if` with `green(?car)` and `rusty(?car)` says that no green car is rusty. The run ends when no case is left. Such a fuse must not also have a
condition `certain L` or `not certain L`.

The head `never green(?car)` with the condition `rusty(?car)` excludes the same cases as that fuse. It also makes `green` a relation that a case decides,
which the fuse does not do by itself. So with the fuse, and no other rule that lets a case decide `green`, a question can ask for `green(?car)` without `certain`.

The meaning is that of [LS Section 6.5](https://eyereasoner.github.io/eyemind/LS-SPEC#65-alternatives-and-cases),
with `certain L` as `certain(L)` and `open L` as `open_case(L, Case)`. An atom that no
rule can reach is neither certain nor open. When no case is left, the facts and
rules contradict each other and the run ends as Section 5 describes. Without
any of these forms, a document has a single case and none of this applies.

### 4.2 Unknown amounts

A comparison can be about amounts that no fact gives. A question then asks
what holds whatever they are.

```markdown
### income(?parent) >= 0 if

- parent(?parent)

### income(?parent) <= 24000 if

- parent(?parent)

### within(student) if

- income(Ann) + income(Bob) <= 49482.95
```

With both parents as facts of `parent`, `certain within(student)` holds. With a
limit of 45000 it does not, and `open within(student)` gives a case with an
amount for each income.

A name followed directly by `(` is an **unknown amount** when a comparison in a rule
head uses it and it is not a function of Section 4. Its arguments are values
and variables, as in an atom. It MUST NOT also be the name of a relation. Any rational
number can be its value.

| Form | Where | Meaning |
| --- | --- | --- |
| `S < T`, `S <= T`, `S > T`, `S >= T` | A rule head, an alternative, a condition | The comparison holds. |
| `S = T` | A rule head by itself, a condition | Both `S <= T` and `S >= T` hold. |
| `S != T` | A rule head, an alternative | `S < T` or `S > T` holds. |

Each side is a calculation that adds and subtracts amounts, amounts multiplied by known
numbers, and known numbers. Every variable MUST occur in a positive atom or an
earlier calculation. The following are errors.

- A product of two amounts, a division of an amount or a function of one.
- A comparison of amounts after `never`, `not`, `certain` or `open`, or as a question or expectation.
- A comparison without amounts in a rule head.
- A float in a comparison of amounts.
- A head that compares amounts in a rule with a condition `certain L` or `not certain L`, or with `some`.

A rule whose head compares amounts needs no condition when it has no variables.
A case decides every relation in the head of a rule with a condition about
amounts, as in Section 4.1. A case also gives each amount a value, and it is a
case only when all its comparisons hold for these values. The case that answers
`open` lists the values of the amounts that its comparisons name, as
`income(Ann) = 24000`, and leaves out the comparisons. A value that no
decimal writes exactly is shown as a fraction such as `1 / 3`. Any case without the
literal is a correct answer.

### 4.3 Recursion with new values

A rule **makes new values** when it has an assignment or an existential variable, or when its head puts a list together: one with a variable that is not a part of a
value in its positive atoms, or one with `...` in a place that only a head allows. Taking a list apart makes no new values. Recursion that makes new values needs a counter, so that it ends.

```markdown
## Facts

- fibonacci(0, 0, 1)

## Rules

### fibonacci(?next, ?b, ?sum) if

- fibonacci(?n, ?a, ?b)
- ?next = ?n + 1
- ?next <= 90
- ?sum = ?a + ?b
```

A relation takes part in a **recursion** when it depends on itself. The recursive atoms of a rule are those of relations that depend on its head.
When some rule of a recursion makes new values, each relation in it needs one place that is its **counter**, with a variable there in the head and the
recursive atoms of every rule of the recursion. In the whole recursion the counters all go up, or all go down.

- In a rule that makes new values, the counter of the head is that of each recursive atom plus a whole number of at least 1, or minus one when they
  go down. Equalities of the rule say so, each of a variable with another one plus or minus an integer.
- Such a rule compares a counter, or a variable that such equalities tie to it, with a **limit**: `<` or `<=` when the counters go up, `>` or `>=` when they go down. The limit is a number, or a
  calculation whose variables all occur in positive atoms outside the recursion.
- In any other rule of the recursion, the counter of the head is that of each recursive atom plus a whole number of at least 0, or minus one when they go down.
- No rule of the recursion has alternatives or a condition `never`, and none has `not` or a total over a relation of the recursion.

Reject a page whose recursion makes new values in any other way. When a rule that makes new values applies, the counters of its recursive atoms must be
integers. Another value is an error that ends the run.

Only finitely many facts come from outside the recursion, and a rule that makes no new values adds finitely many to them without setting a counter back. Each round that makes new values starts from facts with a lower count, or a higher one when counting down, and the
limit leaves finitely many rounds.

## 5. Answers

Each question is one atom, or `certain` or `open` with a literal. Return a Markdown document headed `## Answers`.
In order, write a level three heading with the question text and then the
answer, separating blocks by one blank line. End with a newline.
A ground question returns `Yes.` or `No.`. Otherwise project the distinct
matching tuples onto the variables in first occurrence order. Write
`No answers.` for an empty result. For a nonempty result write a list with one
bullet per tuple, in the lexicographic order of the tuples. Values follow the LS term order,
with decimals placed among the numbers by their numerical value. Each bullet starts with `-` and a space, and repeats the
question with the values of the tuple in place of the variables, as in `- discount(Alice)` or `- certain inspect(beetle)`. Write a comma and a space
between arguments, and every value and address of a relation, also those that the question gives itself, as below. An answer to an atom then has the form of a fact.
The answer to an `open` question is always a list or `No answers.`. After each literal a colon and a space introduce the literals of
one case without the literal asked about, separated by a comma and a space, as in `- open rented(cabin): free(barn), never rented(barn)`. Leave out the colon when there are none. Atoms come
before denials, each in LS term order. Literals that it does not name can go either way. Write an integer in decimal digits. Write
a decimal with a period and without zeros at its end, so `2.50` becomes `2.5` and `2.0`
becomes `2`. Write a float as an LS float and add `e0` when that has no exponent, as in
`3.0e0`. Write a date as in Section 3. Each of them then reads back as the same value.
Write a string bare when it is plain text by Section 3 with no run of
spaces to shorten, no space at its end and no comma, and otherwise as a JSON string. A value
copied from the rendered answer then reads the same in a question. Write an IRI as
a link with the first label given to it in input order, or in angle
brackets when it has none. Escape these brackets when Section 3 does not accept the scheme, such as `mailto:` or `javascript:`, so that
RDF data cannot place such a link in an answer. Write the blank node of a local link as a local link in the same
way. When its local name is used in more than one input file, put the name of
its file before `#`, with percent-encoding. Such an answer is a relative link and not a value that
Section 3 reads. Write a blank node of an existential rule as its variable's name without the question mark,
a space and a number, in single asterisks. Number the blank nodes of each variable name
from 1 in the order in which the document first shows them. A blank node of RDF data has the name `blank node`,
as in `*blank node 1*`. Write a list as in [Section 3.5](#35-lists), with a comma and a space between its values. In a list, text with a parenthesis is a JSON string. A triple is its three values between `<<(` and `)>>`. Emphasis is
no value of Section 3, so such a blank node cannot be mistaken for text. Escape Markdown punctuation in headings, labels
and other data so a value cannot end its bullet, make a link or start HTML.
Links and references in the text of a question remain links.

Then write each link with a label as a reference, its label in square brackets. After the answers write an empty line and the definition of each label as in
[Section 3](#3-facts), each on one line, in the order in which the document first shows them. Keep a link whole when its label, compared as in Section 3,
names more than one thing in the program or in the document, or is `x`, which could read as a checked box. A definition here can also have an address
with the name of a file. With streaming, the answer to each message has its own definitions.

```markdown
- mayState([HR office], [clearance])

[HR office]: https://example.org/badges#hrOffice
[clearance]: https://example.org/badges#clearance
```

When a fuse ends the run or no case is left, the document has the sentence `The facts and rules contradict each other,
so no question has an answer.` on one line in place of the questions, and the exit status is 65.
An empty line and one more sentence follow, which tells what clashes. For a fuse whose conditions hold it names the line of the fuse, and its file when
there are several, and gives the conditions with their values:

```markdown
The rule never if on line 28 says that this cannot be: state(front door, locked) and state(front door, open).
```

A run may name any fuse whose conditions hold, with any values for which they do.

When no case is left, the sentence names statements that cannot all be true instead:

```markdown
These cannot all be true: green(beetle) (line 4) and never green(beetle) (line 6 or line 8).
```

They are atoms, denials and alternatives that the page states or concludes, with those of RDF data first, then in the order of their lines, and those without a place last. A
place is the line of the fact or rule that says so, and its file when there are several. For RDF data it is only the file. When more than one can say the same, up to three are named
with `or`. Otherwise the place is left out, as it is for a comparison of unknown amounts that more than one rule could have made.
At most ten statements are listed, followed by the number of others, as in `and 2 more`. An implementation may name other statements, as long as they cannot
all be true together. A contradiction that a profile finds has no such sentence.

The LS translation represents an IRI as `iri(Text)` and the blank node of a local link as
`'$local'(File, Name)`, with the number of its input file counted from 1, and a date as
`'$date'(Year, Month, Day)`. A list is an LS list. A blank node of RDF data is `bnode(Scope, Label)`, whose scope tells its input and message, and a triple term `triple(S, P, O)`. A blank
node of an existential rule is the Skolem term of LS Section 8.2 for a head variable
that the body leaves open. The translation prefixes relation names with
`$md:` and numbers variables from `V0` within each rule and question. For a relation named by an address, the name after `$md:` is the IRI. It emits the facts of the page, those of RDF data in input order, then all rules,
then one projection rule and query per question. Projection predicates
are `$answer:0`, `$answer:1` and so on. The case of an `open` question is their last argument. A ground projection is a nullary atom.
The proof checks these projections before presentation and sorting.

## 6. Expectations

Each bullet begins with `[x]`, `[X]` or `[ ]` and whitespace followed by a
ground question. A checked box requires a positive answer, which for an atom is membership in the final relation.
An unchecked box requires that there is none. The test says nothing
about unlisted values. It cannot supply a fact.

After the questions, compile each test to a query that raises an error on
a mismatch and otherwise has no solutions. A mismatch fails the run.
Run these queries only when no other rule can conclude anything new. So when the facts and rules contradict each other, the run ends as Section 5 describes, also if an expectation is unmet.
A valid proof must also establish that these queries have no answers.

### 6.1 Checks

An answer can follow from the rules while the rules are wrong. A check looks at
the answers in a second way that can disagree with the first.

```markdown
## Checks

### order(?kind, ?pizzas) only if

- slices(?perPizza)
- ?pizzas * ?perPizza >= sum(?slices for guest(?guest, ?slices, ?kind))
```

The heading is an atom, or `certain` with a literal, followed by whitespace and `only if`. It is an error without these last words, because
a check does not conclude its heading: it says what must be true of every answer. The bullets are conditions as in
[Section 4](#4-rules), at least one, that can use the variables of the heading. The
check **holds** for an answer to the heading when some values of the other variables
meet all conditions, and otherwise it **fails** for that answer. The heading can name any relation. One
about given facts can require an answer for each of them.

A check concludes nothing that a rule, question or other check can use. In a check:

- `open`, `some` and comparisons of unknown amounts are errors;
- a relation that a case decides needs `certain`, in the heading and in the conditions.

Every check runs in every run. After the questions, the answer document has the heading `## Check results` and a
list with one item per check, in order: a box, the text of the heading without `only if`, a colon, a space and the result.

| Answers to the heading | Box | Result |
| --- | --- | --- |
| None | `[ ]` | `nothing to check` |
| The check holds for all N | `[x]` | `holds for N answers`, or `holds for 1 answer`, and what is shared |
| It fails for M of them | `[ ]` | `fails for M of N answers`, what is shared, a colon and the answers for which it fails |

List at most three failing answers in the order of Section 5, and then the number of others, as in `and 2 more`.
Leave this heading out of a page without checks, and when the facts and rules contradict each other.

**What is shared** tells how independent the check is. A relation rests on the relations in the rules that conclude it, on
those these rest on, and so on. What a case decides also rests on every relation in
a rule that mentions it, in its head or its body. Take the relations on which both the heading and the conditions rest, themselves included.

| These relations | Text |
| --- | --- |
| Some have a rule in the page | `, shares the rules of` and those relations |
| None has, but there are some | `, shares only` and the relations |
| There are none | `, shares nothing` |

Name them in the order in which they are reached from the conditions, breadth first, with commas and `and` before the last.
A mistake in a shared rule can escape the check. That nothing is shared does not
show that two ways are independent: both can rest on the same wrong idea.

A failed check is no error in the document. The run writes its answers, names each failed check with its line on standard error and
ends with exit status 1. A check with nothing to check does not fail.

The translation concludes `$holds:0` with the variables of the heading from the heading and the conditions, and `$fails:0` from the heading and
`not` of the former, where 0 is the number of the check, counted from 0. Both are queries after those of the questions. So a proof
establishes the results, and a valid proof can establish that a check fails.

## 7. Proofs

A proof of a Logic Markdown program can itself be a Logic Markdown document. It
holds the statements of the Logic Script proof, so checking it means the same.

```markdown
### discount(Alice)

Clause 5, line 19:

?person = Alice, ?age = 16

- passenger(Alice, 16, true)
- ?age must be a number or a date
- 16 \< 18
```

The document starts with the line `# Proof in Logic Markdown` and has these
sections. The first is always there, and the others are left out when empty.

| Section | Contents |
| --- | --- |
| `## Answers` | The claims, under their questions as in Section 5. Claims of a contradiction are a list. |
| `## Check results` | Under the heading of each check, the answers for which it holds, with `[x]`, and then those for which it fails, with `[ ]`. Without either, `Nothing to check.` |
| `## Steps` | The steps. Each has its conclusion as heading, its clause and source line, or the input of a fact of RDF data, a line with the value of each variable, and the conditions with these values. A disjunction in a rule of a profile (Section 3.3) has `By its parts:` and the goals that solved it instead. |
| `## Derived facts` | Each listing, with the pattern as heading and its facts in a list. |
| `## Calls` | Each call table in the same form. `Yes.` and `No.` answer a call without variables. |

`question N(...)` is an answer to the Nth question, `check N holds(...)` and `check N fails(...)` are results of the Nth check, and `some x(...)` is the thing
that a rule introduces for `some ?x` from the values in parentheses. Relations with a
colon in their name, such as `cases:solve`, belong to the rules that
implement Sections 4.1 and 4.2. A term without a notation here is written as Logic Script
text in a code span. Links are written as references with their definitions at the end, as in Section 5. A document in which every
link is whole, without any definition, is the same proof.

A reader takes the claims, values, calls and listings from the document, and the
conclusions and conditions of a step from the clause it cites in the program.
The document written again from these MUST be the document that was read, except for line
endings. Otherwise it is invalid. So each condition that a proof shows is one that the
program states, with the values that the checker uses.

Sections with these headings contribute no clauses to a program.

## 8. Private facts

An issuer signs facts about a person, that person proves what follows from them, and a verifier checks it
without seeing the hidden numbers. Pages state the `Issue`, `Present` and `Verify` statements of
[LS-SPEC Section 24](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure), which defines the documents, the
cryptography, the search and the [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model). The
cryptography is unaudited, so use demonstration data only.

A run has at most one of these sections. Each bullet is an item `name: value`, written once unless the table says otherwise.

| Section | Required items | Optional items | LS statement |
| --- | --- | --- | --- |
| `## Credential` | `issuer`, `holder key`, `valid from`, `valid until` | `seed` | `Issue` |
| `## Presentation` | `audience`, `nonce` | `hide`, `never use`, `seed`, `at` | `Present` |
| `## Verification` | `audience`, `nonce`, `trust` | `revocation list`, `at` | `Verify` |

`hide` is `neverReveal` and `never use` is `neverUse`. Each takes names of relations, separated by commas. The other items are the
fields of the LS statement, as `holderKey` for `holder key`. A `trust` item has an issuer, its public key and any relations it is trusted for,
separated by commas, and can be repeated. Without relations the issuer is trusted for all. A `revocation list` names trusted issuers
whose current list is needed.

```markdown
## Rules

### mayBorrow(?person, chainsaw) if

- born(?person, ?year)
- 2027 - ?year > 18

## Questions

- mayBorrow(Noor, chainsaw)

## Presentation

- audience: tool library
- nonce: 7f3a19c2
- hide: born
```

The program has the facts in input order, then the rules as LS backward rules in input order, and then the question. A
relation keeps its name. Text is an atom, a whole number an integer and an address `iri(Address)`. The conditions of a rule are its
relations and then its comparisons, each in source order. `<`, `<=`, `>` and `>=` are `lt`, `le`, `gt` and `ge`, and `+`, `-` and `*`
are `add`, `sub` and `mul`. The rules can stand in a file of their own, so that the holder and the verifier use the same one.

A page with `## Credential` has facts and nothing else. The first value of each is the same text, the person they are about.
The other two sections need exactly one question, a relation without variables. Reject the following.

- `## Data`, `## Checks` and `## Expectations`, RDF inputs and RDF profiles beside these sections.
- A rule with anything besides one relation as its head and relations and comparisons as conditions, or with a head variable that occurs in no relation.
- Another comparison or calculation, a relation named by an address, a date and a number that is not whole.
- A name after `hide` or `never use` that the question and the conditions do not use, because a misspelled name would hide nothing.

JSON inputs are the documents that the LS statement takes, such as a `Credential` or a `KeyPair`. `## Credential` writes a
credential and `## Presentation` a presentation, byte for byte as the LS program does. `## Verification` needs `--check-proof` and
the presentation. With `--to md` it writes this report.

```markdown
# Presentation check

The presentation is **checked**. The answer follows from the rules and the signed facts.

## Answers

### mayBorrow(Noor, chainsaw)

Yes.

## What the verifier learns

- born(Noor, ?V1), signed by town-hall
- ?V1 \< 2009
```

It continues with a section `## What was checked`, which gives the holder's key, the time and the revocation lists. A presentation that rests on public
facts alone has neither of the last two sections. A presentation that fails has the line "The presentation is **not
valid**, so it establishes nothing." and a section `## Failures` with the reason.
