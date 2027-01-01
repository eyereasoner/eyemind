# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> The art of eyemind

```text
Title:      The art of eyemind: rules, answers and proofs anyone can check
Version:    eyemind 1.5.6
Date:       2027-01-01
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

## Contents

  - [Introduction](#introduction)
  - [Getting started](#getting-started)
    - [In the browser](#in-the-browser)
    - [In a terminal](#in-a-terminal)
- [Part I — Reasoning you can check](#part-i--reasoning-you-can-check)
  - [1. A program is a little theory](#1-a-program-is-a-little-theory)
    - [1.1 Filling in the blanks](#11-filling-in-the-blanks)
    - [1.2 Forward and backward](#12-forward-and-backward)
    - [1.3 Numbers that keep their word](#13-numbers-that-keep-their-word)
    - [1.4 Words, text and data](#14-words-text-and-data)
    - [1.5 Rules that make rules](#15-rules-that-make-rules)
    - [1.6 Rules that read rules](#16-rules-that-read-rules)
    - [1.7 Historical background](#17-historical-background)
  - [2. What is not there](#2-what-is-not-there)
    - [2.1 An empty field is not a no](#21-an-empty-field-is-not-a-no)
    - [2.2 What must never happen](#22-what-must-never-happen)
    - [2.3 Historical background](#23-historical-background)
  - [3. Proofs you can check](#3-proofs-you-can-check)
    - [3.1 What a proof holds](#31-what-a-proof-holds)
    - [3.2 A forged proof fails](#32-a-forged-proof-fails)
    - [3.3 Questions, halts and limits](#33-questions-halts-and-limits)
    - [3.4 Proofs as JSON-LD](#34-proofs-as-json-ld)
    - [3.5 Checking the translation](#35-checking-the-translation)
    - [3.6 A checker for AI](#36-a-checker-for-ai)
    - [3.7 Proofs that keep secrets](#37-proofs-that-keep-secrets)
    - [3.8 A number in a sealed envelope](#38-a-number-in-a-sealed-envelope)
    - [3.9 Calculating with hidden numbers](#39-calculating-with-hidden-numbers)
    - [3.10 A credential that serves once](#310-a-credential-that-serves-once)
    - [3.11 Historical background](#311-historical-background)
- [Part II — Rules in human words](#part-ii--rules-in-human-words)
  - [4. Logical English](#4-logical-english)
    - [4.1 One program, ten languages](#41-one-program-ten-languages)
    - [4.2 Answers that explain themselves](#42-answers-that-explain-themselves)
    - [4.3 A case in Dutch: mobiliteitsdossiers](#43-a-case-in-dutch-mobiliteitsdossiers)
    - [4.4 Rules that recur](#44-rules-that-recur)
    - [4.5 Data from the Web](#45-data-from-the-web)
    - [4.6 Quantities and equations](#46-quantities-and-equations)
    - [4.7 Reviewing and translating](#47-reviewing-and-translating)
    - [4.8 Someone exists](#48-someone-exists)
    - [4.9 Answers that rest on an assumption](#49-answers-that-rest-on-an-assumption)
    - [4.10 When nobody says which](#410-when-nobody-says-which)
    - [4.11 Logical English 2](#411-logical-english-2)
    - [4.12 Historical background](#412-historical-background)
  - [5. The law as a program](#5-the-law-as-a-program)
    - [5.1 Deadlines and exceptions](#51-deadlines-and-exceptions)
    - [5.2 Test a change in the scenario](#52-test-a-change-in-the-scenario)
    - [5.3 Historical background](#53-historical-background)
  - [6. Prolog, with sets](#6-prolog-with-sets)
    - [6.1 Requests and answers](#61-requests-and-answers)
    - [6.2 How it runs](#62-how-it-runs)
    - [6.3 Reusing an answer](#63-reusing-an-answer)
    - [6.4 Words into trees](#64-words-into-trees)
    - [6.5 When the answer is wrong](#65-when-the-answer-is-wrong)
    - [6.6 Datalog tables](#66-datalog-tables)
    - [6.7 Historical background](#67-historical-background)
  - [7. Logic Markdown: a page that answers](#7-logic-markdown-a-page-that-answers)
    - [7.1 Boxes that test the policy](#71-boxes-that-test-the-policy)
    - [7.2 A proof you can read](#72-a-proof-you-can-read)
    - [7.3 Dates and sums](#73-dates-and-sums)
    - [7.4 Names on this page and on others](#74-names-on-this-page-and-on-others)
    - [7.5 Saying less than everything](#75-saying-less-than-everything)
    - [7.6 Published facts and messages](#76-published-facts-and-messages)
    - [7.7 Pages to try](#77-pages-to-try)
    - [7.8 Historical background](#78-historical-background)
- [Part III — Puzzles and models](#part-iii--puzzles-and-models)
  - [8. Crossings, plans and routes](#8-crossings-plans-and-routes)
    - [8.1 Give each step a price](#81-give-each-step-a-price)
    - [8.2 Historical background](#82-historical-background)
  - [9. Bridges, cases and chains](#9-bridges-cases-and-chains)
    - [9.1 Either way](#91-either-way)
    - [9.2 Probabilities without rounding](#92-probabilities-without-rounding)
    - [9.3 Beams, molecules and qubits](#93-beams-molecules-and-qubits)
    - [9.4 Historical background](#94-historical-background)
- [Part IV — Reasoning on the Web](#part-iv--reasoning-on-the-web)
  - [10. Data with names](#10-data-with-names)
    - [10.1 Notation3](#101-notation3)
    - [10.2 Logic Script in JSON-LD](#102-logic-script-in-json-ld)
    - [10.3 One canonical form](#103-one-canonical-form)
    - [10.4 Historical background](#104-historical-background)
  - [11. Asking the data: SPARQL](#11-asking-the-data-sparql)
    - [11.1 Lists and maps](#111-lists-and-maps)
    - [11.2 Changing the data](#112-changing-the-data)
    - [11.3 Rules in SPARQL syntax](#113-rules-in-sparql-syntax)
    - [11.4 Historical background](#114-historical-background)
  - [12. Vocabularies that promise more](#12-vocabularies-that-promise-more)
    - [12.1 Contracts and combinations](#121-contracts-and-combinations)
    - [12.2 Historical background](#122-historical-background)
  - [13. Messages that keep coming](#13-messages-that-keep-coming)
    - [13.1 Historical background](#131-historical-background)
  - [14. Policies, evidence and decisions](#14-policies-evidence-and-decisions)
    - [14.1 Decisions that can be revisited](#141-decisions-that-can-be-revisited)
    - [14.2 Repairs that restore a service](#142-repairs-that-restore-a-service)
    - [14.3 Historical background](#143-historical-background)
- [Part V — Reference](#part-v--reference)
  - [15. Command line](#15-command-line)
    - [15.1 Input formats](#151-input-formats)
    - [15.2 Proofs and checks](#152-proofs-and-checks)
    - [15.3 Questions and explanations](#153-questions-and-explanations)
    - [15.4 Statistics and limits](#154-statistics-and-limits)
    - [15.5 Output and conversion](#155-output-and-conversion)
    - [15.6 RDF profiles](#156-rdf-profiles)
    - [15.7 RDF input and message streams](#157-rdf-input-and-message-streams)
    - [15.8 General](#158-general)
    - [15.9 Exit codes](#159-exit-codes)
    - [15.10 Reviewing Logical English rules](#1510-reviewing-logical-english-rules)
    - [15.11 JSON check reports](#1511-json-check-reports)
    - [15.12 Resource limits](#1512-resource-limits)
    - [15.13 Unused clauses](#1513-unused-clauses)
  - [16. JavaScript library](#16-javascript-library)
    - [16.1 Reading a result](#161-reading-a-result)
    - [16.2 Loading a program](#162-loading-a-program)
    - [16.3 Checking and exchanging proofs](#163-checking-and-exchanging-proofs)
    - [16.4 Logical English, Prolog, Datalog and Logic Markdown](#164-logical-english-prolog-datalog-and-logic-markdown)
    - [16.5 Updating a dataset](#165-updating-a-dataset)
  - [17. Format and profile APIs](#17-format-and-profile-apis)
  - [18. RDF formats](#18-rdf-formats)
    - [18.1 Jelly](#181-jelly)
    - [18.2 JSON-LD](#182-json-ld)
    - [18.3 RDF 1.2 Full and Basic](#183-rdf-12-full-and-basic)
    - [18.4 RDF terms in Logic Script](#184-rdf-terms-in-logic-script)
    - [18.5 YAML-LD](#185-yaml-ld)
    - [18.6 CBOR-LD](#186-cbor-ld)
    - [18.7 RDF message logs](#187-rdf-message-logs)
  - [19. RDF profiles in detail](#19-rdf-profiles-in-detail)
    - [19.1 OWL 2 RL and contradictions](#191-owl-2-rl-and-contradictions)
    - [19.2 QUDT unit conversion](#192-qudt-unit-conversion)
    - [19.3 SKOS entailment](#193-skos-entailment)
    - [19.4 SHACL validation](#194-shacl-validation)
  - [20. ODRL in detail](#20-odrl-in-detail)
  - [21. Troubleshooting](#21-troubleshooting)
  - [22. Testing and releasing](#22-testing-and-releasing)
    - [22.1 Run the tests](#221-run-the-tests)
    - [22.2 Upstream suites and benchmarks](#222-upstream-suites-and-benchmarks)
    - [22.3 Publish a release](#223-publish-a-release)
  - [23. How eyemind is developed](#23-how-eyemind-is-developed)

## Introduction

![Quill, Mind and Checker stand side by side. Quill says: I write the rules. Mind says: I find the answers. Checker says: and I check every one.](assets/book/cast/01-cast.svg)

<p aria-hidden="true"><em>Quill, Mind and Checker stand side by side. Quill says: I write the rules. Mind says: I find the answers. Checker says: and I check every one.</em></p>

Socrates is human. Every human is mortal. Is Socrates mortal?

Most people can answer that question at a glance. Now imagine a law with
dozens of exceptions. Which facts settled the question? Which rule applied?
Could someone else check the answer?

eyemind is a reasoner. Give it facts, rules and a question, and it finds
the answers. Ask for a proof and anyone with the same program and data
can check how those answers follow.

Three characters will help us follow the reasoning. **Quill** writes the
facts, rules and questions. **Mind** searches for answers. **Checker**
compares the answers and each step of the proof with Quill's program.

Start with [the first program](#1-a-program-is-a-little-theory), or with
[Logical English](#4-logical-english) if you prefer to write rules in
sentences.

Chapters 1 to 14 each start from a small problem, look at how eyemind deals
with it, and end with the history of the ideas behind it. The chapters after
them, in [Part V](#part-v--reference), are for looking things up. Along the
way you will meet Euler's bridges, Alcuin's goat, Markov's vowels and
Kowalski's work on statutes. The title is a nod to Sterling and Shapiro's
*The Art of Prolog*, which taught a generation to read a rule first as a
statement and only then as a computation.

Whatever language a rule is written in, it travels the same way. eyemind
reads the facts, rules and questions and turns them into one program in its
own language, Logic Script. Mind works on that program and comes back with
the answers, and with a proof if you ask for one. Checker takes the same
program and the proof, and reports whether every answer follows and none is
missing. A saved proof can be checked on another day, by somebody else, with
the same inputs.

## Getting started

### In the browser

Open [Socrates in the playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates).
Run the example and look for the conclusion that Socrates is mortal.
Then view the proof. Can you find the fact about Socrates and the rule
that connects being human to being mortal?

The [catalog](https://eyereasoner.github.io/eyemind/examples/) opens each
example in the playground. You can edit the program, check a saved proof,
look for unused clauses or process a log of RDF messages one at a time.
The [browser conformance suites](https://eyereasoner.github.io/eyemind/playground/conformance)
let you run individual cases for Logic Script, Logical English, Prolog, Datalog,
Logic Markdown and Notation3.

The playground runs the reasoner in your own browser. An example runs when it
opens, and again when you choose another output or option, so its answer is
always beside it. A program of your own, or one that somebody shared with you,
waits until you press **Run**. Switch off **Run automatically** to start every
run yourself. After a run of more than five seconds, a new option also waits
for **Run**. **Share link** copies
a link that contains your program, its options and a loaded proof, so a
colleague who opens it sees what you see. A link to an example can also choose
the output and its format, as in
[`#example=pickup-md&mode=--qa`](https://eyereasoner.github.io/eyemind/playground/#example=pickup-md&mode=--qa),
with `&to=json-ld` for another format. **Share link** makes such a short link
when you did not change the example. For inputs too long for a link,
**Create Gist share** uploads them to an unlisted GitHub Gist, which anyone
with the link can read.

### In a terminal

Use Node.js 24 or later. The commands in this book use files from the
repository. If you already have a copy, start in its top directory.
Otherwise, get the files first.

```sh
git clone https://github.com/eyereasoner/eyemind.git
cd eyemind
```

Run the example once with `npx`. The first file contains the program.
The second supplies the data.

```sh
npx --yes eyemind examples/socrates.jsonld examples/data/socrates.jsonld
```

For the rest of the book, install the command or use `node bin/eyemind.js`
wherever a command starts with `eyemind`. Here we install it and ask for
a proof check in the same run.

```sh
npm install --global eyemind
eyemind --prove-and-check examples/socrates.jsonld examples/data/socrates.jsonld
```

Look for `verdict('checked')` at the end of the report.
[Chapter 3](#3-proofs-you-can-check) explains what that verdict establishes.

# Part I — Reasoning you can check

We'll follow a single question from a fact and a rule to an answer.
Then we'll ask what happens when a fact is missing, and how someone
else can check the reasoning.

## 1. A program is a little theory

Who is mortal? We can ask that question with just three statements.

1. **Fact** — Socrates is human.
2. **Rule** — Anyone who is human is mortal.
3. **Query** — Find everyone who is mortal.

Here is a self-contained version of the example. All three statements
live in one Logic Script (LS) file, a JSON-LD document of type `Program`.
Look for `Fact`, `Rule` and `Query` in the same order.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "statements": [
    { "@type": "Fact", "then": { "call": "human", "args": ["socrates"] } },
    {
      "@type": "Rule",
      "and": [{ "call": "human", "args": [{ "@id": "var:X" }] }],
      "then": { "call": "mortal", "args": [{ "@id": "var:X" }] }
    },
    {
      "@type": "Query",
      "and": [{ "call": "mortal", "args": [{ "@id": "var:X" }] }],
      "then": { "call": "mortal", "args": [{ "@id": "var:X" }] }
    }
  ]
}
```

Save it as `socrates.jsonld` and run `eyemind --to eyemind socrates.jsonld`
to see the answer `mortal('socrates')`. A `call` names a predicate and its
arguments. An identifier beginning with `var:` names a variable, and
`and` lists the goals that must hold together. Add `--proof`, and Mind writes
a second paper, meant for Checker. [Chapter 3](#3-proofs-you-can-check) opens it.

![Mind stands in the middle with two papers. One, with the answer that Socrates is mortal, goes to Quill. The other, with the proof, goes to Checker. Mind says: an answer for you, a proof for you.](assets/book/workflow/03-two-papers.svg)

<p aria-hidden="true"><em>Mind stands in the middle with two papers. One, with the answer that Socrates is mortal, goes to Quill. The other, with the proof, goes to Checker. Mind says: an answer for you, a proof for you.</em></p>

The JavaScript library also offers a program builder. The following
chapters use its notation to show how the statements work. In that
notation, `fact(human('socrates'))` states the fact, and
`implies(human(X), mortal(X))` states the rule.
[Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates) ·
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC)

| Statement | Meaning |
| --- | --- |
| `fact(...)` | States that something holds. |
| `implies(Premise, Conclusion)` | A forward rule: whenever the premise holds, the conclusion holds too. |
| `implied_by(Conclusion, Premise)` | A backward rule, used only when a question needs its conclusion. |
| `query(...)` | Reports every instance of this that holds. |
| `restricted(Premise, Conclusion)` | A forward rule that creates a new value only when no known value already satisfies the conclusion. |
| `contradiction(...)` | Stops the run when this holds: an integrity constraint. |
| `facts_from(path)` | Reads a document's terms as facts, without ever running it as code. |
| `tabled(Name, Arity)` | Remembers each call to a relation and its answers, so recursive calls can reuse them. |

### 1.1 Filling in the blanks

How does eyemind see that a rule about everybody applies to Socrates? It
lays the premise of the rule next to the fact and asks what the variable
would have to be to make the two the same. `human(X)` and
`human('socrates')` become equal when `X` is `'socrates'`, so from that
moment `X` means Socrates everywhere in the rule, in its conclusion as
well.

This small operation is called *unification*, and nearly everything in
this book rests on it. It works like a form with blanks. A blank can be
filled in once, and the same name must get the same value wherever it
occurs. If a rule speaks of `likes(X, X)`, somebody who likes
themselves, the fact that Ann likes Bob does not fit: the first blank
makes `X` Ann, and the second then finds Bob in Ann's place. Unification
never fills in more than it has to. What a rule leaves open stays open
until another premise settles it.

### 1.2 Forward and backward

![Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.](assets/book/logic-script/01-directions.svg)

<p aria-hidden="true"><em>Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.</em></p>

A **forward rule** starts from the facts. Think of a map with roads from
Ghent to Brussels, from Brussels to Leuven and from Leuven to Liège. One
rule says that a road connects two towns. Another says that if you can
get from one town to a second, and a road leads on from there, you can
get to the third. With `implies`, eyemind applies such rules round after
round. It finds the direct connections, then the ones that go through
another town, and stops when a round brings nothing new. Three roads
turn out to connect six pairs of towns.

![Three roads run from Ghent through Brussels and Leuven to Liège. Mind draws longer and longer arcs over the towns, six connections in all, and says: another round, until nothing is new.](assets/book/workflow/02-rounds.svg)

<p aria-hidden="true"><em>Three roads run from Ghent through Brussels and Leuven to Liège. Mind draws longer and longer arcs over the towns, six connections in all, and says: another round, until nothing is new.</em></p>

It would be a waste to begin each round from scratch, because everything
that could be combined last time has been combined already. eyemind
therefore looks only at combinations with something new in them: a
connection found a moment ago, and the roads that continue from it. On a
large map that saves a great deal of work.

On a busy map there might be a hundred towns through which we can
reach Liège. One of them is enough to know that we can get there, and
the first route found supplies the proof, so eyemind can often skip the
others. If the rule also reports the town along the way, each route
gives a different answer and eyemind keeps them all.

Does it matter in which order the rules are applied? As long as rules
only add conclusions, it does not. A new fact never makes an earlier
conclusion wrong, so every order leads to the same collection in the
end, the smallest one that agrees with the facts and the rules.
Logicians call it the *least model*. It holds everything that has a
reason, and nothing else.

Does it always end? On a map it does, even if a road leads back to its
starting point. Four towns have only sixteen pairs, each pair is added
once, and at some point there is nothing left to add. A rule that keeps
computing new numbers is another matter. No program can tell in general
whether another program will stop, which is why eyemind has
[limits](#1512-resource-limits) that you can set.

A **backward rule** starts from a question. With `implied_by`, eyemind
waits until it needs the conclusion. Asked for the way to Liège, it
looks for a rule that could lead there, turns its premises into new
questions, and continues with those. Where several rules fit, it tries
them in the order written and follows each to its end before it tries
the next, the way you might explore a maze with one hand on the wall.
This does no work that nobody asked for. It suits tasks such as taking a
list apart or computing a value from given numbers.

The two directions work together. A forward rule can call a backward
rule to establish a premise. A backward rule can use facts that forward
rules have already derived.

A forward rule can also say that *something exists* without naming it.
`implies(person(X), has_parent(X, P))` says that every person has a
parent. For Ann, eyemind names that parent with a *Skolem term*,
`skolem(2, 'P', ['ann'])`: a stable name that means "the parent that this
rule promised for Ann".

`restricted` is the cautious version of such a rule. `restricted(human(X),
[father(X, F), man(F)])` creates a father only for a human who has no
known father who is a man. At the end of reasoning eyemind checks again,
and raises an error if facts derived later made the new father
unnecessary. Because such a rule's outcome can depend on the order in
which facts were found, its proof is checked by rerunning the rounds of
the rules involved, which shows that no known father existed when the rule
fired.

### 1.3 Numbers that keep their word

![Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.](assets/book/logic-script/07-numbers.svg)

<p aria-hidden="true"><em>Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.</em></p>

In Logic Script, operators such as `+` and `>` do not build terms. You
write arithmetic as terms instead, `is(Y, add(X, 1))` and `gt(X, 1)`, and
if you write `X + 1` the program stops with a message telling you what to
write. In return, integers are exact at any size, a number is a float only
when you write `float(N)`, and integers and floats are never silently
converted into each other. Logical English, Logic Markdown, Notation3 and
SPARQL use exact decimals, so 0.1 plus 0.2 is exactly 0.3. eyemind computes
`exp`, logarithms, trigonometric functions and `pow` of floats itself rather
than asking the computer's math library, so a float result is the same on
every computer and a saved proof checks on any of them.

### 1.4 Words, text and data

Terms are written as JavaScript values. A string such as `'socrates'` is
an atom, an array is a list, written `[H, ...T]` to split off its head and
tail, and a function call such as `parent('ann', 'bob')` is a compound
term. `struct('hello world', X)` builds a compound term whose name is not
a valid identifier, and `const range = preds('range')` declares a
predicate whose name would otherwise clash with JavaScript. Integers
larger than 2^53 are written as BigInts, such as `9007199254740993n`.

For text there are `atom_chars`, `atom_concat`, `atom_length`,
`atom_lower` and `atom_upper`; regular expressions with `regex_match`,
`regex_find` and `regex_replace`; hashes with `digest('sha256', A, Hex)`;
and `term_text`, which writes a term as its canonical text.
`findall_sorted` collects answers in the standard order of terms, and
`once` keeps only the first answer. Tests such as `is_atom`, `is_number` and
`is_ground` ask what kind of term a variable holds, and `functor` takes a
compound term apart into its name and arguments.

A term is ground when it contains no unbound variables. For example,
`is_ground(pair('ann', _))` fails. Negation allows that anonymous variable
because it asks whether any value would work.

Data that you don't trust can be read without being run. `facts_from`
and its JSON-LD spelling `FactsFrom` read terms as facts. Use them to read
another run's logical conclusions, proof or check report. Proof records
are wrapped as `proof_record(Record)` facts so rules can inspect them.
[Audited grants](https://eyereasoner.github.io/eyemind/examples/deck/audited-grants) ·
[Goals and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### 1.5 Rules that make rules

A rule's conclusion can itself be a rule. Here the fact `enabled('demo')`
switches on two new rules, one forward and one backward, for the name
`demo`:

```js
fact(enabled('demo'), p('a'), q('a'))
implies(enabled(Name), [
  implies([p(X), q(X)], [r(Name, X), s(Name, X)]),
  implied_by([known(Name, X), available(Name, X)], r(Name, X)),
])
query([known('demo', X), available('demo', X)])
```

The query answers `and(known('demo', 'a'), available('demo', 'a'))`. In
the generated rules, `Name` keeps the value `'demo'` from the rule that
created them, while `X` stands for a new variable each time a generated
rule is used.
[Derived rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule)

### 1.6 Rules that read rules

Used in a premise, `implies` and `implied_by` match the program's own
rules, so a rule can read other rules as data:

```js
fact(a('b'))
implies(a(X), c(X))
implies(implies(X, Y), test(X, Y))
query(test(X, Y))
```

The answer is `test(a(A), c(A))`: the rule `implies(a(X), c(X))`, with its
shared variable kept as one variable.
[Rule inspection](https://eyereasoner.github.io/eyemind/examples/deck/rule-inspection)

What Logic Script leaves out matters just as much. It has no cut, no
database that rules can change while they run, and no file or network
access in the middle of a rule. Without these, a derivation depends only
on the program and its input, and that is what makes a proof meaningful.

### 1.7 Historical background

Logic is older than its notation. Aristotle's *Prior Analytics*
describes a deduction as speech in which, "certain things having been
supposed, something different from those supposed results of necessity".
That is still a fair description of what a rule does. Socrates appears
in Aristotle's examples too, although the famous syllogism about his
mortality does not seem to be there. Two thousand years later Gottfried
Leibniz planned a way of reasoning so exact that one could always say: let
us calculate. In 1706, writing to the Electress Sophia of Hanover, Leibniz
looked back on that plan and doubted whether it would ever be carried out.
[Aristotle's logic](https://plato.stanford.edu/entries/aristotle-logic/) ·
[Leibniz's universal characteristic](https://en.wikipedia.org/wiki/Characteristica_universalis)

The son of an English shoemaker took a first step. In *The Laws of Thought*
of 1854 George Boole turned logic into algebra: classes got letters, and
drawing a conclusion became solving an equation. That worked for "every
human is mortal". It did not work for "everyone has a mother", in which
one person is linked to another.
[George Boole](https://en.wikipedia.org/wiki/George_Boole)

The step that made such sentences fit for calculation came in 1879, when
Gottlob Frege published his *Begriffsschrift*, a formula language for
pure thought. Its two-dimensional notation puzzled readers, and the book
was neither widely understood nor well received. Yet it contained the
first predicate calculus, in which "every" and "some" are part of the
logic. The variables in a Logic Script rule descend from it. In America
Charles Sanders Peirce and his student Oscar Howard Mitchell found
quantifiers on their own, and the notation of Peirce's paper of 1885
reached Giuseppe Peano, whose ∃ we still write. The stable names that
eyemind gives to unnamed individuals recall the Norwegian logician
Thoralf Skolem, whose name is also attached to a normal form in which
such names replace "there is".
[Frege](https://plato.stanford.edu/entries/frege/) ·
[Quantifier](https://en.wikipedia.org/wiki/Quantifier_(logic)) ·
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

Jacques Herbrand's 1930 thesis laid the groundwork for proving a set
of first-order clauses unsatisfiable using finitely many ground
instances. Each instance uses terms built without variables, including
terms made by nesting function symbols. In 1965 J. Alan Robinson's
resolution principle used unification to work with clauses containing
variables, instantiating them only as far as a resolution step required.
eyemind uses unification, including the occurs check, when it matches
terms.
[History of automated reasoning](https://plato.stanford.edu/entries/reasoning-automated/) ·
[Robinson, *A Machine-Oriented Logic Based on the Resolution Principle*](https://web.stanford.edu/class/linguist289/robinson65.pdf)

Prolog ran in Marseille in 1972, a story for [chapter
6](#67-historical-background). Robert Kowalski, whose collaboration with
Marseille helped shape it, gave the reason why such a language works.
Kowalski's 1974 paper explains how a clause can serve as a procedure. To
establish its conclusion, establish its premises. In 1976 Maarten van
Emden and Kowalski gave definite programs a semantics in which
repeatedly applying the consequence operator yields the least model.
That is the idea behind the forward rounds for positive, function-free
rules.
[Colmerauer and Roussel, *The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf) ·
[Kowalski, *Predicate Logic as Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/IFIP74.pdf) ·
[Van Emden and Kowalski, *The Semantics of Predicate Logic as a Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/kowalski-van_emden.pdf)

In 1979 Kowalski put the distinction in the title *Algorithm = Logic +
Control*. The same rule can guide different searches. In Logic Script
the author makes one of those choices explicit by stating a rule with
`implies` or `implied_by`.
[Kowalski, *Algorithm = Logic + Control*](https://www.doc.ic.ac.uk/~rak/papers/algorithm%20%3D%20logic%20%2B%20control.pdf)

## 2. What is not there

An order is ready to ship. Can it leave the warehouse? The answer
depends on whether anyone has placed a hold on it.

In Logic Script, `not(hold(Order))` succeeds if the search for a hold
on that order finds no answer. To see *all* the orders on hold, use
`findall(Order, hold(Order), Orders)`. It collects the answers in the
list `Orders`.

![Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.](assets/book/logic-script/02-negation.svg)

<p aria-hidden="true"><em>Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.</em></p>

In the previous chapter new facts could only add conclusions. With "not"
that comfort is gone. An order without a hold may leave, and one phone
call from the bank about a hold takes that conclusion away again. So it
matters a great deal *when* the question is asked. Somebody who looks at
the hold list at nine and ships at ten may ship too much.

What if another rule can still put the order on hold? eyemind settles
this before it starts. It looks at which rules feed which, and arranges
them in layers, like the layers in a rock face. Everything that can lead
to a hold goes in a lower layer than the rule that asks whether there is
none. The layers then run from the bottom up. By the time the question
comes, the list of holds is final, and "none" means none. Collecting
answers in a list is treated in the same way, because a list is only
right when it is complete.

The layers depend on what a rule really says, not on names alone. A rule
that declares a status *open* may ask that the status *closed* is
absent, because the two can never be confused.

Some rules cannot be put in layers at all. Suppose `implies(not(q), p)`
lets us conclude `p` when `q` is absent, but `implies(p, q)` immediately
gives us `q` again. The first rule wants to be above the second, and the
second above the first, like two people who each insist that the other
go through the door first. The meaning is just as impossible: if `q` is
absent, it is present. eyemind rejects this program.

Some programs seem to run in such a circle and still have one clear
meaning. This happens with rules about properties on the Web. Take a
club where every member may enter unless the member's status is
*suspended*, and add the general rule that a statement about a property
also holds for any broader property. The general rule can conclude
anything, even a status, so on paper it could undo the very absence that
let somebody in. For that to happen, somebody would have to declare that
*may enter* is a kind of *status*, which would be absurd but is not
forbidden.

eyemind examines such cases more closely. It starts at each rule with a
negation and follows what its conclusion could set in motion, step by
step, to see whether the chain can come back and overturn what the rule
relied on. In the club it can, so the program is refused. Add a
`contradiction` that rules out the absurd declaration, and every
dangerous chain breaks. The program is then *chain-stratified*, and it
has exactly one *stable model*, a single set of conclusions in which
each has its reason and every "not" is true. The test is cautious. It
may turn away a program that would have behaved, but it does not let
through one that has two meanings or none.
[The Nixon diamond](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond) ·
[Chain stratification](https://eyereasoner.github.io/eyemind/LS-SPEC#64-chain-stratification)

A negation also needs values for its named variables when it runs.
For a given `X`, write `not(q(X, _))` to check that no second argument
makes `q` hold.

When a goal cannot run yet, because its arithmetic has an input without a
value or its negation has an unbound variable, it **waits** instead of
failing. The rest of the rule goes on, and the goal runs as soon as a
later goal supplies what it needs. That is why `implied_by(total(T),
[is(T, add(P, 1)), price(P)])` works, even though the price is looked up
after the sum. `when_ground([X], G)` asks for the same waiting explicitly:
the goal `G` waits until `X` has a value.

This "not" says that nothing was found. Saying that something is false is another matter,
and has a word of its own: [two ways to say no](#two-ways-to-say-no).

### 2.1 An empty field is not a no

![Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.](assets/book/incomplete-records/01-register.svg)

<p aria-hidden="true"><em>Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.</em></p>

Real records have gaps. In the [unknown
facts](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le)
example, a register confirms that no decision has been made on an
application, records a partner code, and says nothing about the rents. The
rules keep these three cases apart. The decision is *absent*, because the
register says there is none. The partner code is *known*. The rents are
*unknown*, and treating an unknown rent as zero would quietly produce wrong
answers.

![Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.](assets/book/incomplete-records/02-known-test.svg)

<p aria-hidden="true"><em>Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.</em></p>

Some questions can be answered anyway. If a test is known to be false,
then "the rent is high *and* the test holds" is false whatever the rent
is. If a test is known to be true, then "the rent is high *or* the test
holds" is true. Every other question waits, and the example lists exactly
which missing fields each calculation needs. Add the applicant's rent and
one more answer falls into place, while the comparison of the two rents
still needs the partner's rent.

### 2.2 What must never happen

Most rules say what follows. Some say what may never be. An account
balance may not be negative, and a door cannot be locked and open at the
same time. In Logic Script such a rule is a `contradiction`:

```js
fact(balance('alice', 30), balance('bob', -5))
contradiction([balance(Account, Amount), lt(Amount, 0)])
query(balance(Account, Amount))
```

It works like a fuse. As soon as Bob's balance turns up, eyemind concludes
`'false'`, stops, and exits with code 65. It does not answer the query
either, not even for Alice. That may seem harsh, but in classical logic
anything at all follows from a contradiction, so an answer drawn from
facts that contradict each other is worth little. Better no answer than
one you cannot trust.

A fuse that blows should also tell you where to look. The proof names the
rule and the values that set it off:

```js
step('false', clause(3), {Account: 'bob', Amount: -5}, [balance('bob', -5), lt(-5, 0)])
```

If you would rather have a list of everything that is wrong, write an
ordinary rule that derives a finding for each problem, or use
[SHACL](#12-vocabularies-that-promise-more), which reports on every record
without stopping. A contradiction is for the things after which it makes no
sense to go on.
[An integrity constraint](https://eyereasoner.github.io/eyemind/examples/deck/integrity) ·
[An inconsistent door](https://eyereasoner.github.io/eyemind/examples/deck/fuse-n3), also
[in Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/fuse-md)

### 2.3 Historical background

A timetable can list the flights that exist and leave the rest implicit.
In 1978 Raymond Reiter formalized this reading as the *closed-world
assumption*. In the same volume Keith Clark related *negation as failure*
to a program's *completion*. Completion treats the clauses for a
predicate as an exhaustive account of when it holds. When a search for a
ground goal finitely fails, its negation can be justified by that reading.
[Reiter's closed-world assumption in *Fifty Years of Prolog and Beyond*](https://www.cambridge.org/core/journals/theory-and-practice-of-logic-programming/article/fifty-years-of-prolog-and-beyond/3A5329B6E3639879301A6D44346FD1DD) ·
[Clark, *Negation as Failure*](https://www.krichardson.me/files/naf.pdf)

Cycles through negation made the next question harder. In 1988 Michael
Gelfond and Vladimir Lifschitz introduced *stable models*. A program may
have several, each representing a different consistent choice, or none.
Allen Van Gelder, Kenneth Ross and John Schlipf's *well-founded semantics*,
published in full in 1991, assigns a single partial model in which some
statements can remain undefined.
[Gelfond and Lifschitz, *The Stable Model Semantics for Logic Programming*](https://www.cs.utexas.edu/~ai-lab/?gel88=) ·
[Van Gelder, Ross and Schlipf, *The Well-Founded Semantics for General Logic Programs*](https://www.cs.columbia.edu/~kar/pubsk/wfjacm.pdf)

A favourite example of those years was about a president. Quakers are
usually pacifists, and Republicans usually are not. Richard Nixon was
both. Is he a pacifist? A *credulous* reasoner may accept either
conclusion, and a *skeptical* one accepts neither, as the evidence
cancels out. The example became known as the Nixon diamond, after the
shape of its drawing, and it is one of eyemind's examples as well.
[Non-monotonic logic, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/logic-nonmonotonic/)

Databases met the question of what must never happen as well. One of the
twelve rules that E. F. Codd drew up for relational databases, *integrity
independence*, says that such constraints belong in the database itself and
not in the programs that use it. Otherwise every new program could forget
one. A `contradiction` follows that advice: it stands among the rules and
holds for whatever data comes in.
[Codd's 12 rules](https://en.wikipedia.org/wiki/Codd%27s_12_rules)

eyemind requires a stratification that lets it settle a negated goal
before relying on its absence. Chain stratification lets it accept
some programs with cyclic predicate dependencies when the permitted
chains of rule applications still give a unique stable model. In the
register example the rules explicitly distinguish a missing entry from
a confirmed absence.
[Chain stratification](https://eyereasoner.github.io/eyemind/LS-SPEC#64-chain-stratification)

## 3. Proofs you can check

![Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.](assets/book/proofs/01-check.svg)

<p aria-hidden="true"><em>Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.</em></p>

Suppose Mind sends you a proof. What else do you need to check it?
The proof cites clauses by number, so you need the exact program that
gave those numbers their meaning.

Finding and checking are different kinds of work. Anyone who has solved
a crossword knows the feeling: it may take an evening to fill in the
grid, and a minute to see that a given solution fits. Mind has to
discover which rules lead somewhere, and may wander down many roads that
do not. Checker sees only the road that worked.

Try it with the small Socrates program in `test/programs`. The first
command saves the proof. The second reads it back and checks it against
the same program.

```sh
eyemind --proof test/programs/socrates.jsonld > proof.js
eyemind --check-proof proof.js test/programs/socrates.jsonld
```

### 3.1 What a proof holds

Here is the proof for Socrates. It is written in JavaScript syntax, but
Checker only reads it as data, so checking someone else's proof never runs
any of their code:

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

A proof has three parts. The **claims** are the answers. The **steps**
record how each derived fact was obtained: the number of the clause that
justifies it, the values of its variables, and the facts it used. The
**certificate** lists every answer to each call the question makes
(`called`), and every fact that forward rules derived for a relation the
search looked at (`derived`).

Checker has to be sure of two things: that everything in the proof is
true, and that nothing is missing.

The first is a matter of retracing steps. Each step names a rule and the
facts it used, and Checker applies that rule once more. It also makes
sure that no fact leans on itself, not even by way of others, since two
rumours that confirm each other are still rumours.

The second seems harder. How can a list show that it is complete? Think
again of the map in [chapter 1](#1-a-program-is-a-little-theory), and
suppose that somebody hands you a list of all connected towns and has
left out the connection from Ghent to Liège. You do not need to search
the map. Take each connection on the list and look one road further.
From Ghent you can reach Leuven, says the list, and there is a road from
Leuven to Liège, so Ghent to Liège should be there. It is not, and the
gap is exposed. If looking one road further from every entry never leads
to anything new, then two or a hundred roads further will not either,
and the list is complete.

That is how Checker works. It takes the lists in the certificate,
applies the rules once to what they contain, and rejects the proof if
anything appears that is not listed. Questions answered by backward
rules get the same treatment: Checker expands each call by one level and
reads the answers to the inner calls from their own tables, which are
checked in turn. When an answer depends on the order in which facts were
derived, as a `findall` or a `once` over them does, Checker also reruns
the rounds of the forward rules over the listed facts, and requires each
list to be in the order those rounds derive it. Nowhere does it have to
search. Checker writes its report as a document as well:

![Quill hands Checker the same program that Mind used. Checker lays the program beside the proof and stamps a check report: every answer follows, none is missing.](assets/book/workflow/04-report.svg)

<p aria-hidden="true"><em>Quill hands Checker the same program that Mind used. Checker lays the program beside the proof and stamps a check report: every answer follows, none is missing.</em></p>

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

### 3.2 A forged proof fails

![Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.](assets/book/proofs/02-forged.svg)

<p aria-hidden="true"><em>Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.</em></p>

Add one false claim to the proof, `type('plato', 'mortal')`, and check it
again:

```js
failure('the question does not return this answer: type(\'plato\', \'mortal\')')
verdict(failed(1))
```

The check fails and exits with code 2. Leaving out an answer fails in the
same way, as does a step that cites the wrong clause or a step that the
check never uses. Checker never asks Mind to fill a gap. eyemind checks
every proof before it gives it to you, and when the proof format cannot
certify a result, for instance because it rests on `compare/3` over terms
that are not ground, eyemind refuses to give a proof rather than hand you
one that has not been checked.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

### 3.3 Questions, halts and limits

A proof answers the questions the program asks. If you asked an extra
question with `--goal`, pass the same goal again when you check the proof.
If a run stops because a `contradiction` holds, its proof still shows that
the claims it made follow from the program, but not that they are all the
answers. If a run exceeds a limit on search depth, rounds or inferences,
it stops with an error rather than returning a partial answer.

The proof format does not certify results that it cannot establish:

- a first answer, a collection or a `restricted` firing whose order rests
  on derived facts that rule templates, chain strata, inspection, tabled
  calls or backward rules over derived facts help derive;
- `compare/3` on terms that are not ground;
- a call table beyond its bound.

In those cases a plain run still prints the conclusions; only the proof is
refused. A check report can also be written as JSON, with `--json`.
[JSON check reports](#1511-json-check-reports) ·
[Resource limits](#1512-resource-limits)

### 3.4 Proofs as JSON-LD

A proof can also be written as a JSON-LD document, with
`--proof --to ls-jsonld`. It holds the same proof statements in the same
order, with each term in canonical text, and IRIs written with the prefixes of the
program, as in `rdf(:beetle, rdf:type, :Car)`. It can be stored with the data it
justifies, queried with SPARQL, or canonicalized and hashed. `--check-proof`
reads either serialization. For JSON-LD it parses each term separately
before checking the proof. With `--to ls-jsonld`, `--prove-and-check` and
`--check-proof` write a JSON-LD check report with an EARL outcome of
`earl:passed` or `earl:failed`.
[Proofs and check reports in Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#23-json-ld-proofs-and-check-reports)

### 3.5 Checking the translation

![Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.](assets/book/proofs/03-unused.svg)

<p aria-hidden="true"><em>Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.</em></p>

A checked proof shows that the answers follow from the program. It does
not show that the program says what the law or the textbook says. To help
with that, `--unused` lists the clauses that no conclusion needs. Those
are the places where a translation is most likely to be incomplete,
untested or simply unnecessary:

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "statements": [
    { "@type": "Fact", "then": { "call": "p", "args": ["a"] } },
    { "@type": "Fact", "then": { "call": "q", "args": ["b"] } },
    {
      "@type": "BackwardRule",
      "and": [{ "call": "q", "args": [{ "@id": "var:X" }] }],
      "then": { "call": "s", "args": [{ "@id": "var:X" }] }
    },
    { "@type": "Fact", "then": { "call": "z", "args": ["c"] } },
    {
      "@type": "Rule",
      "and": [
        { "call": "p", "args": ["a"] },
        { "call": "not", "args": [{ "call": "s", "args": ["a"] }] }
      ],
      "then": { "call": "ok" }
    }
  ]
}
```

```text
$ eyemind --unused program.jsonld
unused(line(2), fact(q('b')))
unused(line(3), implied_by(s(X), q(X)))
unused(line(4), fact(z('c')))
```

A clause that is consulted only by a negation, the way `not(s('a'))`
consults `q('b')`, is listed only if removing it changes no conclusion.
[Unused clauses](#1513-unused-clauses)

### 3.6 A checker for AI

![Quill compares a regulation with the rules a model proposed from it and asks: is this rule what the law says? Below the rules, the proof is marked checked, and Checker says: yours to review; I check the proof.](assets/book/proofs/04-review.svg)

<p aria-hidden="true"><em>Quill compares a regulation with the rules a model proposed from it and asks: is this rule what the law says? Below the rules, the proof is marked checked, and Checker says: yours to review; I check the proof.</em></p>

A language model reads a regulation well and answers fluently, but it
cannot show that its answer follows from the regulation. eyemind can, and
the two fit together. A model proposes facts and rules from the documents,
eyemind derives the answers, Checker verifies the proof against those facts
and rules, and the model explains the checked answer in plain words, or
`--explain` does. Retrieval can find the right documents; it does not by
itself establish that a conclusion follows from them.

The division also says what each part can be trusted with. Checker trusts
the program, not the reasoner and not the model. A checked proof
establishes that the answers follow from the facts and rules; it does not
establish that the facts are true, or that a rule says what the document
says. A wrong rule that a model proposes yields a wrong answer with a valid
proof. So people review the rules, as they review the text of a law, and
Logical English keeps the rules readable for them. Absence needs the same
care: `not` holds when the program does not derive something
([What is not there](#2-what-is-not-there)), so whether a missing record
counts as a no is a decision for whoever writes the rules.

eyemind supplies the reasoning, the checked proof and the explanation.
Connecting a model and a retrieval system to it is left to the application
that uses it: intelligence and reliability need not come from the same
component.

### 3.7 Proofs that keep secrets

A city needs to know whether Ana's income falls below a threshold.
Does it need to know the amount? With [selective disclosure in Logic
Script](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure), Ana can
show that she qualifies without sending the amount.

Three parties take part, each with a Logic Script program of its own that
makes one request. Ana and the issuer also each have a key pair, made with
`GenerateKey`.

1. The **issuer**, here the social services, uses `Issue` to sign facts about
   Ana. The result is a private credential, bound to Ana's public key and
   valid for a stated period. It holds her income and what she needs to prove
   something about it later.
2. The **holder**, Ana, uses `Present` to prove a goal from those facts and
   public `BackwardRule` statements. With `"neverReveal": ["income"]` and
   `"neverUse": ["address"]` she says what must stay out of sight. eyemind
   considers up to 64 proofs to depth 32 and, among those she allows, picks
   the one with the fewest cited claims plus hidden comparisons. Her key signs
   the result, together with the name of the city and the *nonce*, a number
   the city chose for this one occasion.
3. The **verifier**, the city, uses `Verify` to check the same goal against
   its own public rules, trusted issuer keys, name and nonce. It checks each
   signature, period, claim, inference and range proof without searching. An
   issuer withdraws credentials with `Revoke`, and the verifier can demand its
   current list.

Try the [eligibility example](https://eyereasoner.github.io/eyemind/examples/deck/private-eligibility).
The issuer, the holder and the verifier can also each write a [Logic Markdown](#7-logic-markdown-a-page-that-answers) page, with a section
`## Credential`, `## Presentation` or `## Verification`. The [tutorial](https://eyereasoner.github.io/eyemind/TUTORIAL#13-prove-it-and-keep-it-secret)
proves that way that somebody is old enough for a chainsaw, without giving the year of birth.

```sh
eyemind examples/private-eligibility.jsonld examples/data/private-eligibility.json
```

The presentation includes a zero-knowledge proof of the comparison
`lt(I, 35000)`. The verifier reports

```text
%   eligible('ana')
%   resident('ana', 'belgium'), from social-services
%   income('ana', V1), from social-services
%   V1 < 35000
```

The policy hides direct integer arguments. Other arguments, the holder's
name and the issuer remain visible. Credentials and key pairs are private.
A copied credential is useless without Ana's key, and a presentation
serves one verifier, once.

### 3.8 A number in a sealed envelope

How can anyone be convinced that a number is below 35,000 without seeing
it? It sounds like a conjuring trick, but there is nothing up the
sleeve. The idea can be followed with envelopes.

Ana earns 18,000 euros a year. When the social services sign that fact,
they first put the number in a sealed envelope. The envelope has two
properties. Nobody can look through the paper, however hard they try.
And Ana cannot secretly exchange the note inside, because the seal would
no longer match the signature. Cryptographers call this a *commitment*.
In reality it is a point on an elliptic curve, computed from the number
together with a large random number that hides it.

These envelopes have a third, almost magical property: you can calculate
with them unopened. Put two of them together, and you have an envelope
that holds the sum of the two numbers. The city can therefore take Ana's
sealed income and turn it, by itself, into a sealed envelope that holds
34,999 less her income. If she earns less than 35,000 euros, that number
is zero or more. If she earns too much, it is negative. So the question
has become a simpler one: is the number in this new envelope not
negative?

Now Ana writes that number, 16,999, in binary, as a row of noughts and
ones, and seals each digit in an envelope of its own. The city cannot
see the digits, but it can combine the small envelopes, giving each its
proper weight, and check that together they make up the envelope it
computed. A negative number cannot be written in this way. In the
arithmetic used here, going below zero is like turning a clock back past
twelve: you end up at an enormous number, and it would never fit in the
54 digits that are allowed. That number of digits follows from the
largest integer an issuer may sign, so it says nothing about Ana.

One worry remains. What if Ana cheats and puts a 7 in an envelope that
should hold a nought or a one? For each envelope she must show that it
holds one of the two, without saying which. She does it with a
conversation in two halves. In one half she shows that the envelope
holds a nought, in the other that it holds a one, and each time she has
to respond to a challenge that nobody can predict. Only one half can be
true. The other she has to fake, and faking works only if she picks its
challenge herself in advance. The rules of the game let her pick one of
the two, never both. So one half must be honest, and because a good fake
looks exactly like the real thing, the city cannot tell which half that
was. If the envelope held a 7, both halves would have to be faked, and
that is not allowed.

The challenges do not even have to come from the city. They are computed
from a hash of everything Ana has already put on the table, which she
can neither foresee nor steer. The name of the city and the number it
chose for this occasion go into that hash as well, so nobody can use the
proof a second time somewhere else.

This is what *zero knowledge* means: the city is convinced, and has
learned nothing beyond the one thing it asked. It does learn that one
thing, though. A city that keeps asking, below 30,000, below 20,000,
below 19,000, would close in on the amount, so it is Ana who decides
which questions she answers.

### 3.9 Calculating with hidden numbers

Because sealed numbers can be added, a comparison may add, subtract and
negate them, multiply them by public numbers, and set one against another.
In the [tenancy
example](https://eyereasoner.github.io/eyemind/examples/deck/private-rent),
an agency asks for a wage, less the repayments on loans, of at least three
times the rent: `ge(sub(W, L), mul(3, R))`. The employer signs the wage and
the credit register the repayments. The agency learns

```text
%   wage('holder', V1), from bakery
%   repayments('holder', V2), from credit-register
%   V1 - V2 >= 1950
```

Products of two hidden numbers and other arithmetic are refused. An issuer
signs integers from -(2^53 - 1) to 2^53 - 1 only, so that no sum can go
round the end of the number range and pass for another. A comparison takes a
few tenths of a second to prove and to check, and about 20 kB.

### 3.10 A credential that serves once

Verifiers who compare notes recognize a credential they have both seen.
`GenerateKey` with `"count": 10` makes a batch of ten key pairs. The
holder sends the public ones to each issuer, whose `Issue` with
`holderKeys` signs the same facts once for each key. The facts call
their subject `holder`, and the period covers whole days, because a name
or an odd second would link the credentials again. `Present` takes the
batches and every earlier presentation, and uses a key that none of them
shows.

```sh
eyemind present.jsonld keys.json wage.json debts.json earlier-1.json earlier-2.json
```

An issuer can still recognize the credentials it signed.
The [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model)
lists what else is protected and what is not. The cryptography is unaudited and
uses variable-time arithmetic. Use only demonstration data.

### 3.11 Historical background

Nicolaas Govert de Bruijn conceived Automath in 1966, and from 1967 a
group in Eindhoven worked on it. Mathematical texts were to be written in
a language that a computer could check. In Edinburgh LCF,
which grew out of Robin Milner's Stanford LCF, only trusted inference
operations could construct values of the abstract theorem type. A proof
search could use those operations in any order it liked, and each theorem
it produced still had to come through them.
[De Bruijn, *The AUTOMATH Mathematics Checking Project*](https://pure.tue.nl/ws/portalfiles/portal/4304253/696505.pdf) ·
[Harrison, *Milner's Work in Theorem Proving and Verification*](https://www.cl.cam.ac.uk/obituaries/milner/2-jrh_slides.pdf)

In 1996 George Necula and Peter Lee demonstrated *proof-carrying code*
with kernel extensions. Each extension arrived with a proof that it
satisfied the host's safety policy. The host could check the proof before
letting the extension run.
[Necula and Lee, *Safe Kernel Extensions Without Run-Time Checking*](https://www.usenix.org/conference/osdi-96/safe-kernel-extensions-without-run-time-checking)

In 2020 Patrick Lewis and his colleagues combined a language model with
retrieval from documents, and named providing provenance for its decisions
as an open problem. The same year Artur d'Avila Garcez and Luis Lamb argued
that trust and accountability in AI call for reasoning and sound
explanation to be integrated with learning, which they called the third
wave of neurosymbolic AI. A checked proof is one answer to both: the
provenance of each conclusion, in a form anyone can verify.
[Lewis et al., *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401) ·
[Garcez and Lamb, *Neurosymbolic AI: The 3rd Wave*](https://arxiv.org/abs/2012.05876)

An eyemind proof carries evidence about an answer. Checker expands the
recorded calls one level at a time and replays the recorded firings
against the source program. That evidence lets it check the claims
without calling the reasoner to reconstruct the search.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

A proof can also show less than it knows. In 1985 Shafi Goldwasser, Silvio
Micali and Charles Rackoff conceived zero-knowledge proofs, which convey
nothing beyond the truth of what they prove. In the same year David Chaum
proposed in *Security without Identification* that people be known by a
different pseudonym to each organization, even one used a single time.
[Zero-knowledge proof, History](https://en.wikipedia.org/wiki/Zero-knowledge_proof#History) ·
[Chaum, *Security without Identification*](https://www.cs.ru.nl/~jhh/pub/secsem/chaum1985bigbrother.pdf)

The best-known explanation is a children's story. In 1990 Jean-Jacques
Quisquater and others published *How to Explain Zero-Knowledge Protocols
to Your Children*. In a cave a path splits in two, and the two branches
meet at a door that opens only with a magic word. Peggy walks in and
takes a branch, unseen. Victor then calls from the entrance which side
she should come back from. If she knows the word she can always do as he
asks. If not, she will be caught half of the time, and after twenty
rounds hardly any doubt is left. Yet Victor has not learned the word,
and a film of the event would convince nobody else, as the two could
have agreed on the calls beforehand. The faked half of Ana's
conversation is of that kind.

In 1986 Amos Fiat and Adi Shamir had already shown how to do without
Victor, by letting a hash function make the calls. The short proofs of
knowledge that Ana's envelopes need go back to Claus Schnorr's work on
signatures for smart cards, and the envelopes themselves are named after
Torben Pedersen.
[The Ali Baba cave](https://en.wikipedia.org/wiki/Zero-knowledge_proof) ·
[Fiat–Shamir heuristic](https://en.wikipedia.org/wiki/Fiat%E2%80%93Shamir_heuristic) ·
[Schnorr signature](https://en.wikipedia.org/wiki/Schnorr_signature)

eyemind's range proofs are zero-knowledge proofs as well, over Pedersen
commitments, which hide a value information-theoretically. The W3C
Verifiable Credentials Data Model v2.0, a Recommendation since May 2025,
names the issuer, holder and verifier roles in this example, and calls a
holder's fine-grained choice of what to share selective disclosure.
[Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme) ·
[Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/)

# Part II — Rules in human words

How close can a rule stay to the words of a law? We'll write rules in
Logical English, available in ten languages, then follow a citizenship case
through its exceptions. Prolog asks similar questions and shows what changes
when answers form a set. The last chapter of this part turns an ordinary
Markdown page into a program.

## 4. Logical English

![Quill shows ten slips that say Socrates is mortal. Mind checks the proofs.](assets/book/logical-english/01-languages.svg)

<p aria-hidden="true"><em>Quill shows ten slips that say Socrates is mortal. Mind checks the proofs.</em></p>

Logical English (LE) is a controlled natural language designed by Robert
Kowalski. You write ordinary sentences in your own words, and a small,
fixed grammar connects them:

```text
the templates are:
    *a thing* is a type of *a class*,
    *a class* is a subclass of *a class*.

the knowledge base socrates includes:

a thing is a type of another class
    if the thing is a type of a class
    and the class is a subclass of the other class.

Socrates is a type of Human.
Human is a subclass of Mortal.

query mortal is:
    which thing is a type of which class.
```

`eyemind examples/socrates-en.le` answers with sentences too: `Socrates is
a type of Mortal.` and `Socrates is a type of Human.`

![A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.](assets/book/consumer-withdrawal/03-templates.svg)

<p aria-hidden="true"><em>A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.</em></p>

The **templates** declare the shapes of sentences, with asterisks around
the places that each sentence fills in. In a rule, `a thing` introduces a
variable and `the thing` refers back to it. Conditions are joined with
`and` and `or`, and deeper indentation groups conditions more tightly. `it
is not the case that` negates a condition, `the sum of each ... such that`
adds up values, and dates, lists and arithmetic have phrases of their own.
A **scenario** can state the answers it expects, and eyemind points out
any answer that differs.
[LE specification](https://eyereasoner.github.io/eyemind/LE-SPEC)

It may look as if eyemind understands English. It does not, and that is
a good thing. No language model is involved, and nothing is guessed.
eyemind looks for the template whose fixed words occur in the sentence,
and what stands between those words fills the open places. For `Socrates
is a type of Human` the words *is a type of* decide, and it makes no
difference to eyemind what a type is, or a human. The same text always
gives the same program.

The small words do the work that symbols do in a formula. *A thing*
introduces somebody or something new, *the thing* points back to it, and
*another class* makes clear that a second one is meant. Together they
say what a logician would write with "for all". The rule about Socrates
holds for every thing and every class, although the word "every" does
not occur in it.

Ordinary English leaves some things open. In "the applicant is a student
and is under 26 or has a disability", does the disability help an
applicant who is not a student? Lawyers have gone to court over less. In
Logical English the layout decides. A condition that is indented further
belongs to the one above it, so anyone can see at a glance what goes
with what.

The price of this precision is that eyemind takes you at your word. If
you write `the custmoer`, it does not know that you meant the customer.
The [reviewing tool](#47-reviewing-and-translating) is there for such slips.

### 4.1 One program, ten languages

The first sentence of a document picks its language: `de doeltaal is:
prolog.` for Dutch, `die Zielsprache ist: prolog.` for German, and similar
sentences for Portuguese, Spanish, French, Italian, Swedish, Danish and
Polish. In German a condition puts its verb last, as German grammar
requires (`wenn das Ding eine Instanz von einer Klasse ist`), and it still
matches its template. Each language also reads numbers and dates in its
own way, so `2,35` and `02.03.2026` mean what a German reader expects.
Socrates, the invoice total, the river crossing and many other examples
come in all ten languages.
[Run Socrates in German](https://eyereasoner.github.io/eyemind/playground/#example=socrates-de-le) ·
[The translated examples](https://eyereasoner.github.io/eyemind/examples/#logical-english-in-ten-languages)

Behind the ten languages is one and the same compiler, with a different
vocabulary and word order for each. What it produces is the same logic,
whatever language went in.

The decimals deserve a word as well. Most computers cannot write 0.1
exactly, just as nobody can write a third exactly as a decimal fraction,
and so they keep something very close to it. Add up enough invoices and
the difference shows. eyemind stores 2.35 as the whole number 235 and
the remark that two digits come after the point. It then calculates as
you would on paper: with whole numbers, putting the point in the right
place at the end. Nothing is rounded along the way, and the proof covers
the sum too.

### 4.2 Answers that explain themselves

![Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.](assets/book/logical-english/02-explain.svg)

<p aria-hidden="true"><em>Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.</em></p>

`--explain` first checks the proof. Then it fills in the document's own
templates with the values recorded in the proof, so the reasons are
written in the language of the rules. Reading took the values out of a
sentence, and explaining puts them back. Nothing is thought up for the
occasion: each "because" is a step of the proof that Checker has just
approved:

```text
% requête mortels
Socrate est mortel
    car Socrate est un être humain.
```

### 4.3 A case in Dutch: mobiliteitsdossiers

The
[mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
example assesses fictional dossiers for a reserved parking space and an EU
disability card. A dossier is *incomplete* when a required score is unknown,
*not eligible* when a known score is too low, and *eligible* otherwise.
Milan has no score yet for using public transport. The rule that finds a
missing score uses a negation, which holds only when no score at all is on
record; a score of 0 would count as a known score:

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier beoordeeld wordt
    en de voorziening voor het onderdeel minstens een grens punten vereist
    en het dossier niet voor het onderdeel een score van een score heeft.
```

So Milan's dossier is eligible for the parking space and, at the same
time, incomplete for the card. Asked why, eyemind explains in Dutch:

```text
dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig
    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer
        omdat dossier-Milan wordt beoordeeld
        en EU-handicaptenkaart vereist voor gebruik van vervoer minstens 2 punten
        en het is niet zo dat dossier-Milan heeft voor gebruik van vervoer een score van een score.
```

### 4.4 Rules that recur

A recursive rule is written just as you would say it. In the [Dutch train
network](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le),
the list of connections is finite, so the rule runs forward: from
Amsterdam you can reach Brussels, Paris, Lyon and Amsterdam itself, but
not London, because its only train runs the other way. A rule that could
produce answers without end, such as the one for [the reachable
numbers](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le),
runs backward instead. With `--tabling`, eyemind remembers each call and
its answers, so proving that 3 is reachable takes just the steps from 0 to
3.

### 4.5 Data from the Web

`the prefixes are:` declares short prefixes for web addresses, and `the
RDF properties are:` links a template to an RDF property, so that each
triple with that property reads as a sentence:

```text
the RDF properties are:
    *a loan* is due on *a date* is lib:dueOn.
```

A third place in a template receives the name of the graph that a triple
comes from. A quoted graph from a `.n3` file can be asked which triples it
contains, with `G contains the triple (S, P, O)`. With
`--stream-messages`, the rules answer each RDF Message of a log in turn,
and SPARQL CDT lists and maps arrive as ordinary LE lists.
[Library loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le) ·
[Named graphs](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le) ·
[Badge requests](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le) ·
[Nitrogen dioxide](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-en-le)

### 4.6 Quantities and equations

The [Heron's
formula](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)
example compares two formulas using exact integers before it takes a square
root. A quantity model goes further and makes units part of the
declarations. In the
[pendulum](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)
example, a length given in centimetres is converted to metres,
`compute T : time = 2 * pi * sqrt(L / g)` declares a formula and the
dimension of its result, and two tolerances test the answer: the looser one
passes and the tighter one fails. The proof traces each value from the
measurements to the checks.
[Quantity models](https://eyereasoner.github.io/eyemind/LE-SPEC#21-quantity-models)

### 4.7 Reviewing and translating

`eyemind --review-le` reads the rules without running them, and flags
wording that often hides a mistake: `another person`, which may still be
the same person; a variable in the conclusion that no condition mentions;
`and` and `or` mixed at one level of indentation; or a misspelling such as
`the custmoer`, which would quietly be read as a name. To translate a
document into another language, translate the templates first, then name
shared variables with letters, such as `P`, `O` and `K`, so that each rule
keeps its shape in every language. Finally, compare the compiled programs
with `--program`: a faithful translation compiles to the same program.
[Reviewing Logical English rules](#1510-reviewing-logical-english-rules)

### 4.8 Someone exists

In a fact, `a person likes cats.` means that *everyone* likes cats. `some
person likes cats.` means instead that *someone* does, without saying who.
In the same way, `Ann has some parent as parent.` can follow from a rule
without naming the parent. Each language has its own words for this, such
as `iemand`, `alguém`, `quelqu'un` and `jemand`. Here eyemind departs from
Logical English 2, which reads `some` in a fact in the same way as `a`; a
program that names its individuals gets the same answers in both.
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)

### 4.9 Answers that rest on an assumption

Sometimes the useful answer is a conditional one. A shop has two orders in
stock, and knows that one of them is paid. About the other it has not heard
yet. One sentence tells eyemind that this may be assumed:

```text
it is unknown whether an order is paid.

an order can be shipped
    if the order is in stock
    and the order is paid.

scenario today is:
    order 12 is in stock.
    order 15 is in stock.
    order 15 is paid.
```

Asked which order can be shipped, eyemind answers:

```text
order 12 can be shipped.
% assuming that order 12 is paid
order 15 can be shipped.
```

Order 15 can go. Order 12 can go too, *if* somebody confirms the payment, and
that is exactly the thing to find out next. Doctors and detectives reason
this way all the time: what would have to be true for this to make sense? It
is called *abduction*. eyemind assumes only what the document allows, writes
every assumption below the answer that needs it, and lets the rules exclude
assumptions that cannot go together, with `it must not be true that`. The
proof covers such answers too, but `--explain` does not put them into words.
[Abduction](https://eyereasoner.github.io/eyemind/LE-SPEC#11-abduction)

### 4.10 When nobody says which

Every car is green or blue, and nobody says which. A rule may say just that,
since a conclusion can join two sentences with `or`:

```text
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

The Beetle is beautiful either way, so that is certain. Its colour stays open,
and the answer shows a case to prove it:

```text
it is certain that beetle is beautiful.
it is open whether beetle is green, as in [beetle is beautiful, beetle is blue, it is never the case that beetle is green].
```

A third phrase, `it is never the case that`, says that a sentence is false.
`it is not the case that` says less, namely that the sentence does not follow.
All thirteen Beetle examples exist in Logical English, with the same rules as
in Logic Markdown and Notation3, and three of them in all ten languages. The
`--explain` option lists the alternatives and rules behind a certain answer.
[Section 9.1](#91-either-way) tells how it works.
[Reasoning by cases](https://eyereasoner.github.io/eyemind/LE-SPEC#71-reasoning-by-cases-extension)

### 4.11 Logical English 2

eyemind also reads what Logical English 2 adds to the shared core:
constants and functions; included files and web addresses; Prolog
resources and embedded Prolog goals; rule labels; numbered and grouped
conditions; `only if` rules; the template additions `synonym`,
`opposite` and `chain of`; provenance, with proofs scoped to their
sources; abduction, with negation and integrity constraints; and flip
queries. It also reads the constructs of insurance and legal wordings:
a list after `any of the following:`, conditions that a whole section
shares, a write-back (`rule wet does not apply if ...`) that limits the
rule it names, and amounts such as `the cost or the value, whichever is
the less, less the excess, up to the limit`. It reports LPS,
s(CASP), decision tables and services as unsupported. The Logical English
conformance suite also runs in the browser.
[Logical English conformance](https://eyereasoner.github.io/eyemind/le-conformance/)

### 4.12 Historical background

C. K. Ogden's *Basic English*, published in 1930, used a small vocabulary
to make English easier to learn. Attempto Controlled English, begun at
the University of Zurich in the 1990s, imposed restrictions for a
different purpose. Its grammar lets software translate a sentence into
a formal representation with a defined reading.
[Kuhn, *A Survey and Classification of Controlled Natural Languages*](https://aclanthology.org/J14-1005.pdf)

Such languages have been invented more often than one might think.
Tobias Kuhn's survey describes a hundred of them based on English alone,
from 1930 to 2014. Some were made for learners, some for the manuals of
aircraft mechanics, and some for computers. They all look for the same
balance between the freedom of ordinary language and the precision of a
formula.

In a 2020 position paper Robert Kowalski described Logical English as a
way to write logic programs in sentences that people without programming
training could read. The language of law was one inspiration. Templates
give a rule its grammatical structure while leaving room for the
author's own vocabulary.
[Kowalski, *Logical English*](https://www.doc.ic.ac.uk/~rak/papers/LPOP.pdf)

Reasoning from an observation back to what could explain it has been called
*abduction* since the American philosopher Charles Sanders Peirce, who
developed the idea from the second half of the nineteenth century onwards.
He gave good advice for it as well: a hypothesis should not be more
extraordinary than the facts it is meant to explain.
[Abductive reasoning](https://en.wikipedia.org/wiki/Abductive_reasoning)

eyemind reads the core that Logical English 1 and 2 share and supports
templates in ten European languages. The full test run includes the
Logical English 2 examples with stated expected answers.
[LE2 language reference](https://le2.logicalcontracts.com/docs/user/reference/language) ·
[Logical English specification](https://eyereasoner.github.io/eyemind/LE-SPEC)

## 5. The law as a program

![Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.](assets/book/statutes/01-subsections.svg)

<p aria-hidden="true"><em>Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.</em></p>

Legislation is already half a program: it has definitions, conditions and
exceptions, and it is careful about "unless". The [British
citizenship](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)
example writes section 1 of the British Nationality Act 1981 in Logical
English, with one rule per subsection, so a reader can compare each rule
with the text it encodes. Section 1(2), about foundlings, ends with a
*rebuttable presumption*: a new-born child found abandoned in the UK
counts as a citizen unless the contrary is shown.

```text
a person is a British citizen
    if the person is found as a new-born infant in the UK on a date
    and the date is after commencement
    and the contrary is not shown for the person.
```

The last condition is a negation, and it does something that lawyers
will recognize: it divides the burden of proof. That the child was found
in the UK has to be shown. That its parents were British or settled does
not have to be shown by the child. Whoever disputes the citizenship must
come forward with something. The rule applies until a fact such as `the
contrary is shown for Finn.` is recorded, and stops applying once it is.

This is unlike mathematics, where a theorem stays true whatever you
discover next. In a court, new evidence can overturn a conclusion that
was perfectly reasonable the day before. eyemind handles it with the
layers of [chapter 2](#2-what-is-not-there): everything that could show
the contrary is worked out before the presumption is allowed to speak.

![Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.](assets/book/statutes/03-explain.svg)

<p aria-hidden="true"><em>Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.</em></p>

`--explain` turns the checked proof into reasons. Ben is a citizen because
his mother Anna is one, and Anna is a citizen because her father was
settled in the UK before she was born. For Eve the explanation ends with
`it is not the case that the contrary is shown for Eve`: the presumption
held because nothing rebutted it.

### 5.1 Deadlines and exceptions

![A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.](assets/book/consumer-withdrawal/05-days.svg)

<p aria-hidden="true"><em>A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.</em></p>

The [consumer
withdrawal](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)
example applies selected articles of the EU Consumer Rights Directive to a
web shop. The jacket arrived on 4 March, so `is 14 days after` makes 18
March the last day to withdraw, and Ben's withdrawal on 20 March is too
late. The engraved ring is personalized, so an exception rule excludes it
from the right of withdrawal.

Fourteen days after 4 March is easy. Fourteen days after 20 February is
not, until you know the year. eyemind avoids the puzzle of long and
short months in the way astronomers do, by numbering the days one after
another. Counted from the first of January 1970, the jacket arrived on
day 20,516. Add 14, and the last day is number 20,530, which turned back
into a date is 18 March 2026. The same road can be walked in every
direction. eyemind can also tell which day came 14 days *before* a date,
or how many days lie between two.

A refund adds up every charge, delivery included. A total looks like the
most innocent of statements, but it hides a "not": these are the
charges, *and there are no others*. That is why eyemind first completes
the list of charges and only then adds them up, and why the proof
contains the whole list. The proof establishes two things that are easy
to get wrong by hand: that no exception applies, and that no charge was
left out of the sum.

### 5.2 Test a change in the scenario

![Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.](assets/book/consumer-withdrawal/06-scenarios.svg)

<p aria-hidden="true"><em>Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.</em></p>

The `web shop` scenario states the answers it expects. Add this fact to
it:

```text
the consumer sent back the goods of the coffee machine order on 2026-04-21.
```

The `withheld` query now has no answers, and eyemind reports that it no
longer matches the expected answers, while the withdrawal itself remains
valid. Scenarios do for rules what tests do for code: when the outcome
changes, they tell you.

One document can hold several scenarios, each with its own facts, and
they never mix. Think of a filing cabinet: the rules hang on the wall
and hold for every drawer, but what is in one drawer has no effect on
another. A single run can thus compare what would happen with and
without the returned machine.

### 5.3 Historical background

Laws have had the form of rules for as long as they have been written
down. The Code of Hammurabi, a Babylonian text of about 1753 BC,
consists of sentences of the form "if … then". The stone on which it
survives was rediscovered in 1901 at Susa, in present-day Iran.
[Code of Hammurabi](https://en.wikipedia.org/wiki/Code_of_Hammurabi)

In 1949 Lee Loevinger proposed *jurimetrics*, calling for empirical
methods in the study of law. By 1977 L. Thorne McCarty could report on
TAXMAN, an experiment in representing legal reasoning about corporate tax
in a computer program.
[Loevinger, *Jurimetrics: The Next Step Forward*](https://scholarship.law.umn.edu/mlr/1796/) ·
[McCarty, *Reflections on TAXMAN*](https://www.jstor.org/stable/1340132)

In 1986 Marek Sergot, Fariba Sadri, Robert Kowalski, Frank Kriwaczek,
Peter Hammond and Therese Cory published *The British Nationality Act as
a Logic Program*. They translated provisions of the 1981 Act into
clauses that could answer questions about cases. The paper received the
inaugural CodeX Prize in 2021. The citizenship example follows its
treatment of section 1.

The work itself was done with modest means. Fariba Sadri, a student at
the time, translated some fifty pages of the act in July and August
1983, without expert legal assistance. By December a part with about 150
rules on acquiring citizenship ran on a microcomputer with 128 kilobytes
of memory. The authors found that they were refining the rules by trial
and error, as each new section showed that an earlier rule had been too
simple. They did not see that as bad programming. To them it was like
finding the right axioms for a theory.
[Sergot et al., *The British Nationality Act as a Logic Program*](https://www.doc.ic.ac.uk/~rak/papers/British%20Nationality%20Act.pdf) ·
[Imperial College London on the CodeX Prize](https://www.imperial.ac.uk/news/219293/doc-researchers-awarded-2021-inaugural-codex/)

Numbering the days has a history of its own. In October 1582 the
Gregorian reform dropped ten days from the calendar: Thursday the 4th
was followed by Friday the 15th. One year later Joseph Scaliger proposed
a period of 7,980 years to which every date in history could be tied.
The *Julian day number* that astronomers use is based on it, and counts
from noon on 1 January 4713 BC. A computer that counts from 1970 follows
the same idea with a more recent beginning.
[Julian day](https://en.wikipedia.org/wiki/Julian_day) ·
[Gregorian calendar](https://en.wikipedia.org/wiki/Gregorian_calendar)

The consumer example draws from Directive 2011/83/EU. It uses the
14-day withdrawal period, the exceptions in Article 16 and the
reimbursement rules in Article 13. The directive required Member States
to apply their implementing measures from 13 June 2014.
[Directive 2011/83/EU](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?from=EN&qid=1396270472570&uri=CELEX%3A32011L0083)

## 6. Prolog, with sets

![Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.](assets/book/prolog/01-prolog.svg)

<p aria-hidden="true"><em>Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.</em></p>

eyemind also reads a pure subset of Prolog. A `.pl` file is compiled to
Logic Script, the answers come back as a Prolog document, and the proof is
checked like any other. Logical English took the same road in chapter 4, and
Notation3, or N3, will take it in chapter 10.

![Quill brings three pages, one in Logical English, one in Prolog and one in N3. All three say that every human is mortal. Mind copies them onto one Logic Script card and says: three languages, one program.](assets/book/workflow/01-one-program.svg)

<p aria-hidden="true"><em>Quill brings three pages, one in Logical English, one in Prolog and one in N3. All three say that every human is mortal. Mind copies them onto one Logic Script card and says: three languages, one program.</em></p>

### 6.1 Requests and answers

```prolog
human(socrates).
mortal(Person) :- human(Person).

?- mortal(Who).
?- check(mortal(socrates)).
```

```text
% Answer 1
mortal(socrates).

% Goal check 2
check_result(2, true).
```

In this Prolog, relations are **sets**: if an answer can be derived in two
ways, it is still reported once. The order of the clauses can affect how
answers are found and whether a search finishes. The subset includes lists
and records, exact integer arithmetic, negation with `\+`, `aggregate_all/3`,
`findall/3`, grammar rules with `-->`, and a library with `append/3`,
`member/2`, `between/3` and other familiar predicates.
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) ·
[Five queens](https://eyereasoner.github.io/eyemind/examples/deck/five-queens-pl) ·
[Job shop scheduling](https://eyereasoner.github.io/eyemind/examples/deck/job-shop-scheduling-pl)

### 6.2 How it runs

A Prolog program says what is true, and leaves open how to find it. eyemind
decides that for each rule. A rule whose body gives a value to every
variable runs forward, as in [chapter 1](#1-a-program-is-a-little-theory).
Other rules run backward, on demand.

The interesting case is a rule that calls itself. Take the classic one
for the length of a list: an empty list has length 0, and any other list
is one longer than what remains when you take off its first element.
Running it forward would never end, because there is always a longer
list. The question makes it finite. To know the length of a list of
three, you need the length of a list of two, for that the length of a
list of one, and finally of the empty list.

eyemind writes these needs down as facts of their own: this list is
asked for, so its tail is asked for too. The rules then run forward, but
each waits until somebody has asked. First the requests travel down to
the empty list, and then the answers come back up: 0, 1, 2, 3. It is
like a kitchen that cooks only what has been ordered. The technique
carries the lovely name of *magic sets*, and `--program` shows what it
makes of your rules.

In a rule that runs on demand, arithmetic, a comparison or `\+` written
before the goal that supplies its input waits for that goal, so
`total(T) :- T is P + 1, price(tea, P).` gives an answer where ISO
Prolog would raise an error. `aggregate_all(list(T), Goal, L)` collects
one item per distinct answer, as befits sets, while `findall/3` collects
every solution. Several `.pl` files form one program, RDF data given
alongside arrives as `rdf(S, P, O, G)` facts, and a Logical English
document can include a `.pl` file and call its predicates. The Prolog
conformance suite contains cases from the reference and queries from
ISO/IEC 13211-1.
[Binding modes](https://eyereasoner.github.io/eyemind/PL-SPEC#51-binding-modes) ·
[Prolog conformance](https://eyereasoner.github.io/eyemind/pl-conformance/)

### 6.3 Reusing an answer

![Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.](assets/book/prolog/03-fibonacci.svg)

<p aria-hidden="true"><em>Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.</em></p>

To compute the Fibonacci number F(300) you need F(299) and F(298), and
F(299) needs F(298) again. Each of those falls apart into two more, and
the same questions return over and over. Already for F(30) this takes
2,692,537 calls. For F(300) the number of calls has 63 digits, and no
computer will ever finish.

The remedy is to keep a notebook. With `:- table fibonacci/2.` each
answer is written down the first time and looked up from then on. Three
hundred entries are enough. The proof records each table once, so
Checker follows the links instead of recomputing. Logic Script writes
the same thing as `tabled(Name, Arity)`, and Logical English has
`--tabling`.

The notebook also helps where a search would chase its own tail. A rule
may say: to find where I can get from Ghent, first find where I can get
from Ghent. Without a notebook that never ends. With one, the second
question recognizes the first, uses whatever has been found so far, and
waits for more. When nobody has anything new to add, the answer is
complete.
[Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl)

### 6.4 Words into trees

![Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.](assets/book/reading-logic-programs/01-attachments.svg)

<p aria-hidden="true"><em>Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.</em></p>

In "the ranger spotted the child with binoculars", who has the
binoculars? The grammar gives the sentence both readings, as two
different trees, and leaves the choice to whatever reads the trees next.

A grammar rule is easier than it looks. Think of the sentence as a strip
of paper. The rule for a sentence tears off a noun phrase at the front,
hands the rest of the strip to the rule for an action, and is satisfied
when nothing is left. Each rule needs to know only two things: the strip
it receives and the strip it passes on. Prolog adds these two to every
grammar rule behind the scenes, and the rules become ordinary Prolog. If
the strip can be torn up in two ways, there are two trees. Prolog itself
began this way, as a tool for reading French.
[Attachment grammar](https://eyereasoner.github.io/eyemind/examples/deck/attachment-grammar-pl)

### 6.5 When the answer is wrong

![Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.](assets/book/tracing-rule-errors/01-wrong-answer.svg)

<p aria-hidden="true"><em>Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.</em></p>

A list rule meant to find the largest number returns 1 for `[1, 5, 3]`.
Start with the smallest call: `[3]` gives 3, which is right, but `[5, 3]`
gives 3, which is wrong. So the fault lies in the clause that handled that
step, not deeper down. A checked proof will happily confirm a wrong answer
that follows from wrong rules; only comparing the result with what the
rule was meant to do exposes the bug.
[Declarative fault localization](https://eyereasoner.github.io/eyemind/examples/deck/declarative-fault-localization-pl)

### 6.6 Datalog tables

![A railway runs through the stops A, B and C. A table lists the journeys A to B and B to C, and Mind adds A to C with a change at B. Quill asks: can I get from A to C? Mind says: yes, change at B.](assets/book/prolog/04-journeys.svg)

<p aria-hidden="true"><em>A railway runs through the stops A, B and C. A table lists the journeys A to B and B to C, and Mind adds A to C with a change at B. Quill asks: can I get from A to C? Mind says: yes, change at B.</em></p>

Imagine a timetable with two columns. One row takes you from A to B,
another from B to C. A traveller wants to see every pair of stops
connected by a journey of one or more legs. Save this as `journeys.dl`.

```datalog
.decl edge(a:symbol, b:symbol)
.decl path(a:symbol, b:symbol)
edge("A", "B").
edge("B", "C").
path(X, Y) :- edge(X, Y).
path(X, Z) :- path(X, Y), edge(Y, Z).
.output path
```

Run `eyemind journeys.dl`. The first rule copies the two direct links.
The second joins on Y, the stop where you change trains. Its new row
can serve as the first part of a longer trip in the next round.

```text
path("A", "B").
path("A", "C").
path("B", "C").
```

Even a return train cannot make the table grow forever. A pair already
in the table stays there once. The [routes example](https://eyereasoner.github.io/eyemind/examples/deck/routes-dl)
adds a loop and uses `!leg(X, _)` to find a terminus. The underscore
accepts any destination. The absence test succeeds only if no train
leaves X. A negative dependency cannot lead back to the same relation.

Each column holds a quoted `symbol` or an integer `number`. A name in
an argument position is a variable, even in lowercase. A positive body
atom must supply each named variable before a test can use it. The
[stock example](https://eyereasoner.github.io/eyemind/examples/deck/restock-dl)
compares counts and excludes pending orders. [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-dl)
shows how the same rule follows several subclass links.

Several `.dl` files form one program. Each `.output` asks for a complete
relation in sorted order. Use `--program` to see the forward rules and
queries, or `--prove-and-check` to verify the answers against them.
The [Datalog specification](https://eyereasoner.github.io/eyemind/DL-SPEC)
defines the subset. Supply the facts in Datalog. This mode has no RDF
input, file imports, aggregates or arithmetic expressions.

### 6.7 Historical background

In July 1970 two young researchers, Robert Pasero and Philippe Roussel,
arrived in Montreal at the invitation of Alain Colmerauer, who was
teaching computer science there. They wanted machines to understand
French. Two years later, back in Marseille, the language they needed for
it had a name. Roussel chose *Prolog*, short for *programmation en
logique*, from suggestions his wife had made. The first large program in
it was a system for conversation in French, with 610 clauses.
[Colmerauer and Roussel, *The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf)

In 1972 an early Prolog program in Marseille read a short French text
about a psychiatrist named Jacques. Asked where Jacques was, it answered
Marseille. Asked whether he was ill, it said it did not know: the text
said only that the people he analysed were ill.
[Colmerauer and Roussel, *The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf#page=6)

David H. D. Warren brought the Marseille system to Edinburgh and
developed a compiler for the DEC-10. In 1980 Fernando Pereira and Warren
published their account of *definite clause grammars*. A grammar rule
written with `-->` becomes a Prolog clause, which is how the binoculars
example relates a sentence to its parses. In 1983 Warren described the
instruction set and memory model now called the Warren Abstract Machine.
[Pereira and Warren, *Definite Clause Grammars for Language Analysis*](https://cgi.di.uoa.gr/~takis/pereira-warren.pdf) ·
[*Fifty Years of Prolog and Beyond*](https://www.cambridge.org/core/journals/theory-and-practice-of-logic-programming/article/fifty-years-of-prolog-and-beyond/3A5329B6E3639879301A6D44346FD1DD)

Japan's Fifth Generation Computer Systems project began in 1982 and
made logic programming central to its research on parallel computing.
Ehud Shapiro's work on algorithmic debugging, published as a book in
1983, used the intended meaning of a program to trace a wrong result
back to the call responsible for it. ISO published the Prolog core
standard in 1995.
[*Fifty Years of Prolog and Beyond*](https://www.cambridge.org/core/journals/theory-and-practice-of-logic-programming/article/fifty-years-of-prolog-and-beyond/3A5329B6E3639879301A6D44346FD1DD) ·
[Shapiro, *Algorithmic Program Debugging*](https://mitpress.mit.edu/9780262192187/algorithmic-program-debugging/) ·
[ISO/IEC 13211-1:1995](https://www.iso.org/standard/21413.html)

Tamaki and Sato's OLDT resolution described tabled evaluation in 1986.
XSB made it available as a Prolog programming technique in the 1990s.
A table lets a recursive call reuse answers already found and receive
new ones as they appear. That is the idea behind Logic Script's
`tabled` and the Prolog subset's `:- table`.
[Swift and Warren, *XSB: Extending Prolog with Tabled Logic Programming*](https://arxiv.org/abs/1012.5123)

The other route, letting the question steer a forward computation, came
from the world of databases. In the mid-1980s François Bancilhon, David
Maier, Yehoshua Sagiv and Jeffrey Ullman presented it under the title
*Magic Sets and Other Strange Ways to Implement Logic Programs*. The
strange ways turned out to be practical. They later found a place in
commercial databases such as IBM's DB2.
[*Magic Sets and Other Strange Ways to Implement Logic Programs*](https://doi.org/10.1145/6012.15399) ·
[Datalog](https://en.wikipedia.org/wiki/Datalog)

## 7. Logic Markdown: a page that answers

![Quill holds a page with two passengers, a discount rule and a checklist with Alice ticked and Bob left blank, and says: I only wrote a page. Mind says: and I can run it.](assets/book/logic-markdown/01-page.svg)

<p aria-hidden="true"><em>Quill holds a page with two passengers, a discount rule and a checklist with Alice ticked and Bob left blank, and says: I only wrote a page. Mind says: and I can run it.</em></p>

To learn by doing, start with the tutorial
[From data to proof](https://eyereasoner.github.io/eyemind/TUTORIAL), whose pages open in the playground.

A transport company gives passengers under 18 a discount. Somebody in the
office writes that down on a page: where to find the online bookings, the
passengers who paid at the desk, the rule, a second look at its answers, and a short list of cases to test. In Logic
Markdown that page *is* the program. Save it as `fare.md`.

```markdown
## Data

- passenger(?person, ?age) is [age]

## Facts

- passenger(Alice, 16)
- passenger(Bob, 42)

## Rules

### discount(?person) if

- passenger(?person, ?age)
- ?age < 18

## Questions

- discount(?person)

## Checks

### discount(?person) only if

- passenger(?person, ?age)
- ?wait = 18 - ?age
- ?wait >= 1

## Expectations

- [x] discount(Alice)
- [ ] discount(Bob)

[age]: https://example.org/travel#age
```

Run `eyemind fare.md`. The answer repeats the question with a name filled in,
`- discount(Alice)`. A question mark introduces a variable. The
heading of the rule is its conclusion, the word `if` stands before its conditions, and
the bullets are those conditions. The first bullet takes both variables from a passenger,
and the second tests the age. Another heading with the same words gives a
second way to qualify. A name with spaces, such as `Blue tit`, needs no
quotes.

The page also checks its own answers. A heading there ends with `only if`: it concludes nothing,
and says what must be true of every answer. Whoever gets the discount must wait at least
one more year to turn 18. The result stands below the answer:

```text
- [x] discount(?person): holds for 1 answer, shares only passenger
```

If somebody writes `<=` in the rule, a passenger of 18 gets the discount and the check fails.

The online bookings are RDF data in a file of their own, `bookings.ttl`:

```turtle
@prefix : <https://example.org/travel#> .

:carol :age 12 .
:dave :age 35 .
```

Run `eyemind fare.md bookings.ttl`, and Carol gets the discount too. The line under
`## Data` turns every `:age` in the file into one more fact about a `passenger`, so the
rule needs no change. The last line of the page gives the full address of `[age]`, the
way Markdown keeps addresses out of the text. Carol is still shown as a web address,
because that is the name the bookings use. Add one more line at the end, and the answer says Carol:

```text
[Carol]: https://example.org/travel#carol
```

These six sections are all there is. Only `## Questions` is required, and each of them can do more
than this page shows:

| Section | On this page | Also possible |
| --- | --- | --- |
| `## Data` | a property of RDF data | classes, messages, signatures and RDF profiles ([7.6](#76-published-facts-and-messages)) |
| `## Facts` | a list with names and numbers | dates and decimals ([7.3](#73-dates-and-sums)), links, short references to them and local names ([7.4](#74-names-on-this-page-and-on-others)) |
| `## Rules` | a conclusion with two conditions | `not`, calculations, `count` and `sum` ([7.3](#73-dates-and-sums)), `some` ([7.5](#75-saying-less-than-everything)), `or` and `never` ([9.1](#91-either-way)), a fuse with `never if` ([7.1](#71-boxes-that-test-the-policy)) |
| `## Questions` | one question | several questions, `certain` and `open` ([9.1](#91-either-way)) |
| `## Checks` | the years until 18 | counting, comparing with other answers, and seeing what both ways share ([7.1](#71-boxes-that-test-the-policy)) |
| `## Expectations` | an answer that must be there and one that must not | catching a mistake in the policy ([7.1](#71-boxes-that-test-the-policy)) |

All other text on the page is for readers. You can explain the policy
between the lists, quote the law it comes from, or put an
example that should stay inert in a fenced code block. A note that readers should not see
goes in a comment, `<!-- ... -->`, on lines of its own. To switch off a fact for a while, put its bullet in one.

What if a line only looks like logic? A condition numbered `1.`, an
indented bullet, a fact behind a comment on the same line or a heading `## Rule` would not be read, and the
answers would change without a word. eyemind refuses such a line, and the
message says how to write it.

### 7.1 Boxes that test the policy

![Quill has changed the age of Alice from 16 to 18 on the page. The ticked box beside discount(Alice) turns red. Mind says: your page expected a yes.](assets/book/logic-markdown/02-box.svg)

<p aria-hidden="true"><em>Quill has changed the age of Alice from 16 to 18 on the page. The ticked box beside discount(Alice) turns red. Mind says: your page expected a yes.</em></p>

The checkboxes say what the author expects. A ticked box means that the
answer must be there, and a blank one that it must not. Change Alice's age
to 18, and the discount is gone. The run stops and names the box that no
longer holds:

```text
eyemind: fare.md: line 31: Logic Markdown: unmet expectation [x] discount(Alice)
```

A box can catch an error in the policy without adding a single passenger to
the answer.

A blank box requires absence from the computed answers. It says nothing
about people outside the data. That is the "not" of
[chapter 2](#2-what-is-not-there), and it is just as careful: it waits until
the list is complete. If the page turns out to contradict itself, you hear that first, and the boxes wait.

The [travel discount](https://eyereasoner.github.io/eyemind/examples/deck/discount-md)
adds a second age band and a ticket check.

A box needs an answer that you know in advance. Often you do not know it, and
you can still tell whether it makes sense. The check on the fare page does that
for every passenger, also for those of tomorrow. Another example: if you order pizza for a party, you
do not recalculate the order. You ask whether everybody has enough, and
whether one pizza less would do. `## Checks` holds the first question like this:

```markdown
## Checks

### order(?kind, ?pizzas) only if

- slices(?perPizza)
- ?pizzas * ?perPizza >= sum(?slices for guest(?guest, ?slices, ?kind))
```

Every answer that fits the heading must meet the conditions below it. Here the
pizzas must hold what the guests want. The result stands below the answers:

```text
- [x] order(?kind, ?pizzas): holds for 2 answers, shares only slices and guest
```

Why `only if`? Because a check turns the arrow around. A rule goes from its conditions to its
heading, and a check goes from its heading to its conditions. Everyday language has the same
two directions. *You may enter if you have a ticket*: a ticket is enough. *You may
enter only if you have a ticket*: without one you stay outside, and with one there may still be
another reason to refuse you. For the pizzas, enough slices are necessary and not sufficient. With a plain `if`,
every number that is large enough would be the order, and ten pizzas would be as right as five.

So a check never adds an answer. It can only object to one that is there. In
conversation *only if* sometimes means *exactly if*. Here it never does.

A proof and a check guard against different mistakes. The proof shows that the
answer follows from the rules. It says nothing about a wrong rule, such as one
that rounds down. The check takes another way and can disagree. When it does,
the page names the answers that fail, the run ends with exit status 1, and
`--explain` tells which condition is not met.

A second opinion is worth less when it comes from the same source. So the
result says what the two ways share. `shares only slices and guest` means
that they start from the same facts and have no rule in common. `shares the rules
of demand` would mean that a mistake in that rule can fool both. eyemind cannot
see whether you had the same wrong idea twice, and a wrong fact stays wrong.
A check about guests instead of orders finds the guest who was forgotten.

How good is a check? A green result says that it found nothing, and not that it would find something.
`eyemind --test-checks fare.md` makes one mistake at a time in the rules, such as a forgotten condition or `<=` for `<`,
and runs the page again:

```text
The page notices 3 of 3 mistakes in its rules.

## Noticed

- [x] line 14: `passenger(?age, ?person)` instead of `passenger(?person, ?age)`: the run stops with an error
- [x] line 15: without `?age < 18`: by the check on line 23
- [x] line 15: `?age > 18` instead of `?age < 18`: by the check on line 23

## No other answer

- line 15: `?age <= 18` instead of `?age < 18`
```

A mistake under *Not noticed*, with an empty box, changes an answer while no check or expectation objects. This page has none.
The last mistake makes no difference here, because nobody on the page is exactly 18. Add such a passenger, and the check catches it.

Most checks start from an answer, so they miss an answer that has disappeared. Let another check start from a given
fact: every passenger on a list, every product that was scanned. The [Delfour scanner](https://eyereasoner.github.io/eyemind/examples/deck/delfour-md)
does both, and notices every mistake tried that changes its answers. [Section 15.3](#testing-the-checks) lists the mistakes.

The page with the [pizzas](https://eyereasoner.github.io/eyemind/examples/deck/pizza-order-md)
has both checks. [Complex numbers](https://eyereasoner.github.io/eyemind/examples/deck/complex-md)
are checked by their lengths, and
[five pigeons in four holes](https://eyereasoner.github.io/eyemind/examples/deck/pigeonhole-md) by counting.

A failed check still shows the answers. Sometimes that is too friendly. A door that is locked and open
does not exist, and then no answer about the building deserves trust. For that a page has a fuse, like
the `contradiction` of [section 2.2](#22-what-must-never-happen):

```markdown
### never if

- state(?door, locked)
- state(?door, open)
```

When the conditions hold together, eyemind answers no question, ends with exit status 65, and names what went wrong:

```text
The facts and rules contradict each other, so no question has an answer.

The rule never if on line 28 says that this cannot be: state(front door, locked) and state(front door, open).
```

So the last words of a heading tell what happens:

| Heading | Read it as | When it goes wrong |
| --- | --- | --- |
| `A if` | where the conditions hold, A holds | a wrong answer, or none |
| `A only if` | where A holds, the conditions must hold | the check names the answer |
| `never if` | the conditions never hold together | no question is answered |

A fuse also looks at facts that no question asks about, as
[the two sensors on one door](https://eyereasoner.github.io/eyemind/examples/deck/fuse-md) show.
Beside alternatives it does something gentler: it rules out the cases that cannot be ([9.1](#91-either-way)).

### 7.2 A proof you can read

![Two cards lie side by side. The rule says discount for a person whose age is under 18. The proof step says discount for Alice, 16 being under 18. Quill says: that is my rule. Checker says: with the values filled in.](assets/book/logic-markdown/03-same-shape.svg)

<p aria-hidden="true"><em>Two cards lie side by side. The rule says discount for a person whose age is under 18. The proof step says discount for Alice, 16 being under 18. Quill says: that is my rule. Checker says: with the values filled in.</em></p>

`eyemind --explain fare.md` tells which age comparison succeeded and on
which line the rule stands. The proof itself can be Logic Markdown too:

```sh
eyemind --proof --to md fare.md > fare-proof.md
eyemind --check-proof fare-proof.md --to md fare.md
```

Each step in it looks like the rule it uses, with the values filled in:

```markdown
### discount(Alice)

Clause 3, line 12:

?person = Alice, ?age = 16

- passenger(Alice, 16)
- ?age must be a number or a date
- 16 \< 18
```

Someone who can read the rules can read the proof, and Checker reads that
same document. It compares each step with the rule at that line, so changing
`18` to `21` in the proof makes the check fail. The check report is Logic
Markdown as well. A proof with alternatives or unknown amounts also shows
the bookkeeping of the cases, which is much longer and harder to follow. For
those, `--explain` gives the short version.

A missing answer can be explained too. Bob gets no discount, and wants to know why:

```sh
eyemind --why-not "discount(Bob)" examples/discount-md.md
```

```markdown
## Why not discount(Bob)

- discount(Bob) does not follow from the rule (examples/discount-md.md, line 19): passenger(Bob, 42, true) holds, but 42 \< 18 does not.
- discount(Bob) does not follow from the rule (examples/discount-md.md, line 24): passenger(Bob, 42, true) holds, but 42 \>= 65 does not.
```

Bob is too old for one rule and too young for the other. eyemind tries every rule
that could give the answer and names the first condition that fails, after those
that hold. When that condition has rules of its own, it explains them in the same way. When a fact is missing,
it shows the facts that come closest, so a spelling mistake is easy to see. For a
`certain` answer it describes a case in which the statement does not hold.
`--explain` adds the same reasons for each question of the page that has no answer.

#### Answers that travel

An answer that leaves its page soon loses its reasons. Someone copies "take the 17:12 train" into a message, and nobody can tell why, or
whether it was changed on the way. So the reasons can travel along:

```sh
eyemind --qa examples/pickup-md.md > pickup-answers.md
eyemind --check-proof pickup-answers.md --to md examples/pickup-md.md
```

The first command writes the questions of the page, all their answers, an explanation of each answer and the proof in one
Logic Markdown file. It reads from top to bottom:

```markdown
### Why can't I take the 17:20 train?

Question: whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

#### whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)

[answerExplanation]

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735) follows from train(1720, 1730, 1736) and bus(Express, 1735, 1750) and 1736 \> 1735 (pickup-md.md, line 39).
- train(1720, 1730, 1736) is a given fact.
- bus(Express, 1735, 1750) is a given fact.
```

A program can ask `whyNot(1720, ?bus, ...)`, but people ask something else. Write their question above the bullet, with a
question mark at the end, and the file has it as a heading:

```markdown
## Questions

Why can't I take the 17:20 train?

- whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)
```

eyemind does not read that sentence, so whether it asks the same as the bullet is up to the writer.

The second command needs the page and the file. Checker first checks the proof. Then the file is written once more from the
page and the proof, and must come out the same. Change one answer, one word of an explanation or one fact of the page, and the check fails.

Websites and datasets often describe questions with the words of [Schema.org](https://schema.org/Question): a `Question` has an
`acceptedAnswer`, and an `Answer` has an [`answerExplanation`](https://schema.org/answerExplanation). That is the link above each explanation in the
Logic Markdown file. `eyemind --qa --to json-ld` writes the
same content that way, and `--check-proof` checks it as strictly. A collection of such files is a set of questions with answers and explanations that nobody has to take on trust: whoever has the pages can check it all. The facts are another matter. If the bus
leaves earlier than the page says, the proof still checks, and you still miss the bus.

The file holds the facts behind its answers, so don't publish it for a page with private facts. A page that
contradicts itself has no answers to publish and ends with exit status 65. Use the same version of eyemind for writing and checking, as the wording of an explanation can change.

### 7.3 Dates and sums

A value such as `2026-12-24` is a date, and `?due < 2026-12-24` finds what
comes before that day. Comparing a date with a number, or ordering text,
stops the run, because no answer would look like a real no. A code such as
`"0475"` needs quotes to keep its zero.

Dates count days. `?days = ?today - ?from` gives the days between two dates,
and `?due = ?from + 14` the day two weeks later, across months and leap years.
Weeks are seven days, but a month has no fixed length, so there is no way to add
one. The checker repeats the count, with the same calendar rules that
Logical English uses.

A rule can calculate. The condition `?total = ?coach + ?ticket * ?children`
gives `?total` a value from the numbers before it. In
[Which school trip can we afford?](https://eyereasoner.github.io/eyemind/examples/deck/school-trip-md)
the outing with the cheapest coach turns out to be the most expensive.
Put spaces around the operators `+`, `-`, `*`, `/` and `^`. A calculation
cannot feed its own relation, because counting upwards would never stop.

Whole numbers and decimals are exact, however long, so prices add up to the
cent. A quotient such as 1 / 3 never ends and is rounded after 34 digits.
Roots, logarithms and angles are floats, rounded to about sixteen digits. Their
answers end in an exponent, as in `3.0e0`, so a rounded number is easy to
recognize. The checker repeats every decimal step, which takes time: a page
with a thousand prices can take several seconds to prove. The functions include
`sqrt`, `exp`, `ln`, `log`, `sin`, `atan2`, `min` and `round`, and `pi` and `e`
are known. In [Which number squares to minus one?](https://eyereasoner.github.io/eyemind/examples/deck/complex-md)
they raise i to the power i. A logarithm of zero has no value, so it ends the
run with the line of the rule. A condition such as `?x > 0` before it prevents that.

A rule can also speak about all facts that match. `count(loan(?member, ?tool))`
is the number of loans of a member, and it is 0 for somebody without any.
`sum(?pieces * ?price for sale(?receipt, ?day, ?product, ?pieces), price(?product, ?price))`
adds up a day's sales, and `min` and `max` with `for` find the smallest and the
largest number or date. A variable known from an earlier condition says what
the total is for: one per member, one per day. The other variables stand for
everything that matches, and mean nothing outside the parentheses.
An average is a sum divided by a count. The examples are
[Who may borrow another tool?](https://eyereasoner.github.io/eyemind/examples/deck/loan-limit-md),
[What did the stall take?](https://eyereasoner.github.io/eyemind/examples/deck/market-day-md) and
[When did the first swallow come?](https://eyereasoner.github.io/eyemind/examples/deck/first-swallow-md).

A fact counts once, however often it is written. Two equal sales need something that
tells them apart, such as a receipt number. A total is about the facts
this page has, so a loan that nobody wrote down is not in it. It also waits until its facts
are complete, so it cannot take part in its own result. In a proof it lists every value, and the checker
finds them all again. A sum of a thousand prices takes a few megabytes of proof.

### 7.4 Names on this page and on others

![Two black umbrellas that look the same hang side by side, with the name tags #umbrella-1 and #umbrella-2. Quill says: they look the same. Mind says: their names keep them apart.](assets/book/logic-markdown/04-umbrellas.svg)

<p aria-hidden="true"><em>Two black umbrellas that look the same hang side by side, with the name tags #umbrella-1 and #umbrella-2. Quill says: they look the same. Mind says: their names keep them apart.</em></p>

A name can also be a link. Write `[Ada](https://example.org/ada)` in a fact
and the address says who is meant, while the label says what to show. If
another author writes `[A. Lovelace](https://example.org/ada)`, the two facts
are about one person. eyemind compares the addresses and never opens them.

A list full of addresses is hard to read. Write only `[Ada]` in the fact and give the address
once, on a line of its own such as `[Ada]: https://example.org/ada`, after an empty line. These
reference links are ordinary Markdown, so other viewers show the names as links and hide the list of addresses.
eyemind writes its answers, explanations and proofs the same way, with the addresses at the end.
A name in brackets that has no address stops the run. A typing mistake then cannot turn a person into a piece of text.

[Is Socrates mortal?](https://eyereasoner.github.io/eyemind/examples/deck/socrates-md) is the smallest page written this way.
A relation can have an address too. That page says `[type]([Socrates], [Human])`, where `[type]` is the property that RDF uses for
class membership.
[What rests on this work?](https://eyereasoner.github.io/eyemind/examples/deck/open-web-md)
uses links to follow Markdown and RDF to what others built on them.
Every fact cites a page and every answer is a list of links.

Most things have no web address. A link such as `[scarf](#scarf)` names a
thing on this page alone, and the `#scarf` in another file is another scarf.
RDF calls this a blank node. In
[Whose umbrella is this?](https://eyereasoner.github.io/eyemind/examples/deck/lost-umbrellas-md)
two black umbrellas would be hard to tell apart on paper, and their
local names keep them separate.

### 7.5 Saying less than everything

Sometimes we know that something exists and nothing more. An existential
rule says so. Its condition `some ?parent` gives each person a parent
without saying who it is.

```markdown
### hasParent(?child, ?parent) if

- person(?child)
- some ?parent
```

The answer shows `*parent 1*` for Ann and `*parent 2*` for Bob. The number is
only a label in that answer. Underneath is a Skolem term built from the
rule and the child, so the same child always gets the same parent.
[Somebody's parent, somebody's invoice](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules-md)
does the same for orders and meetings. A new thing cannot feed its own
relation. If every parent were a person and every person had a parent, the
family tree would never end.

A heading can also leave a question open. `### green(?car) or blue(?car) if` says that
one of the two holds, and `### never rusty(?car)` that something is false. The
questions `certain beautiful(?car)` and `open green(?car)` then ask about every
case together. [Section 9.1](#91-either-way) shows how.

### 7.6 Published facts and messages

The bookings at the start of this chapter came from an RDF file. A library may
publish its loans in the same way, and the page then only has to say what to call them:

```markdown
## Data

- due(?loan, ?date) is [due on]
- loan(?loan) is a [Loan]

[due on]: https://example.org/library#dueOn
[Loan]: https://example.org/library#Loan
```

The first item reads every triple of that property as a fact of `due`, and the
second lists the members of a class. A page can also do without these items and write the
property itself in a rule, as in `[due on](?loan, ?date)`. It then reads the same triples. Give the data next to the page:

```sh
eyemind library-loans-md.md data/library-loans-md.ttl
```

From there on a published fact is like any other. In
[Reminders for overdue loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-md)
the loans come from the library and the fee from the page. Numbers, dates and
links keep their meaning, and other values become text. `--explain` says which file each
published fact comes from.

Data can also arrive as RDF Messages. With `--stream-messages` the page answers each message
separately, under a heading with its number, as in
[Who may open the door](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-md).
Without it the page reads the whole log, and can prove what it says. A relation then takes one
more place, which holds the message, so that the sensor of one message is never paired with the temperature of
another. [An alert belongs to one observation](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-md)
works that way. [Chapter 13](#13-messages-that-keep-coming) explains the two readings of a log.

A message can hold named graphs too, like a letter with enclosures. A relation with two more places,
`temperature(?reading, ?degrees, ?graph, ?message)`, says in which enclosure a statement stood, and
in which letter. For what stands in the letter itself, the place of the graph says `default graph`. The message is the same
for all of them, so a signature on the letter counts for the enclosures as well.

Who sends those messages? A page that answers a stream believes them, and that is a risk. Suppose
one says that finance is the same department as HR. With OWL reasoning on, everybody whom HR admits can walk into finance.
[Whatever a message says](https://eyereasoner.github.io/eyemind/examples/deck/quoted-badges-md)
closes that door. Its page gives a place for the message to the facts it accepts from outside, and takes
the policy only from its own data. What a message says is then a quotation, like a remark in the
minutes of a meeting. The reasoner knows it was said and does not act on it.

[Who may say so](https://eyereasoner.github.io/eyemind/examples/deck/signed-badges-md)
goes one step further. The messages are signed, and an ordinary list on the page says
which party may state what. HR may state clearances. Only the security office may
declare two departments the same. eyemind checks the signatures before it reasons, and the page
decides what each of them is worth.

Sometimes the page cannot check a signature itself.
[Who has checked it](https://eyereasoner.github.io/eyemind/examples/deck/checked-badges-md)
keeps everything known about a message in one place: who signed it, what the sender allows
it to be used for, and what others have checked about it. What eyemind finds out itself is like a stamp behind the counter.
A visitor can draw one on a letter, but the page sees at once that it is part of the letter. A colleague
with the right to check may still send a signed report, "I checked the letter with this
digest". The digest is a fingerprint of the message, so the report cannot be used for another one.

[What a message says about itself](https://eyereasoner.github.io/eyemind/examples/deck/packages-md)
puts all of this together without giving any message a name. A message speaks about itself with one fixed class, as a letter says
"this letter". One of them says "this message was checked", signed with a key that only its own word supports. That is
a circle. eyemind needs a first reason to start from, finds none, and stops.

How a message says such things is an agreement between those who send and those who read. RDF Messages calls it
a profile. In [Where a name comes from](https://eyereasoner.github.io/eyemind/examples/deck/message-profiles-md)
each profile is a page of its own, like a reading guide beside the letters. The page with the question stays the same,
whichever guides you put next to it. A guide can also say which letters it is for, and then stays silent about any others.

A signature belongs to a whole message, like the one under a letter. Cut the letter into sentences and
mix them with others in a quad store, and nobody can check it any more. So keep the messages, or let
the store check each of them on arrival and sign what it found.

The signatures follow a W3C standard, but
eyemind's own cryptography is unaudited, and a signed message can be sent twice.

Published data often promises more than it says. A thesaurus that puts whales under biology,
and biology under science, never states that whales belong to science. Add a profile of
[Chapter 12](#12-vocabularies-that-promise-more), and the page reads what follows as well:

```sh
eyemind --skos --shacl reading-list-md.md data/reading-list-md.ttl
```

[Science books for the reading list](https://eyereasoner.github.io/eyemind/examples/deck/reading-list-md)
finds the book on whales that way. It also reads the SHACL report as one more
relation, so a book with an incomplete record has to wait. All five profiles work, alone or together,
and the proof covers their rules along with those of the page.

### 7.7 Pages to try

[Can I get there before the doors close?](https://eyereasoner.github.io/eyemind/examples/deck/pickup-md)
follows a parent from work to after-school care. The train reaches the
station before the bus leaves. Is there time to walk to the stop?
Choose `--explain` to see which connection slips away by one minute. Try
[three generations](https://eyereasoner.github.io/eyemind/examples/deck/family-md)
for recursion, [a day of track repairs](https://eyereasoner.github.io/eyemind/examples/deck/routes-md)
for negation or [two mornings in the garden](https://eyereasoner.github.io/eyemind/examples/deck/bird-count-md)
to match two sightings by garden and species.

In the [playground](https://eyereasoner.github.io/eyemind/playground/#example=bird-count-md)
the input opens as a page. Choose **Edit source** to change a count, then
**Preview** to read the revised page. Answers, explanations, proofs and check
reports open as pages too, and **View source** shows the Markdown behind them.
The source has line numbers, so the line that an error or explanation names is easy to find.
The preview treats HTML as text. Documents over 200,000 characters open in
source view, without colors and numbers, so you can choose when to render them. Data files that come with the page
are listed below it, where **Edit** opens each one.

A page can also sign facts, or prove something about signed facts without showing them, as
[Proofs that keep secrets](#37-proofs-that-keep-secrets) describes.

The [Logic Markdown specification](https://eyereasoner.github.io/eyemind/MD-SPEC)
defines the exact headings, values, blank nodes, calculations, existential rules, alternatives, recursion and negation.
Give this mode `.md` files and RDF data, with any of the RDF profiles, such as `--owl2rl`.
Use the Questions section to ask a different question. The command rejects
`--goal` here because it would bypass the expectations and checks.

### 7.8 Historical background

In 1984 Donald Knuth asked programmers to change their attitude. "Instead of
imagining that our main task is to instruct a computer what to do, let us
concentrate rather on explaining to human beings what we want a computer to
do." Knuth called this *literate programming*, and hoped that programs would
be read as works of literature. In Knuth's WEB system the explanation and
the code stood in one document, and tools took them apart. On a Logic
Markdown page there is less to take apart, since the list that explains the
case is also the data.
[Knuth, *Literate Programming*](https://doi.org/10.1093/comjnl/27.2.97)

Tables have served as tests before. In 2002 Ward Cunningham invented Fit,
the *Framework for Integrated Test*. Customers wrote examples of what their
software should do as tables in an ordinary document, and Fit coloured the
cells green or red. Programmers still had to connect each table to the
software. The checkboxes of this chapter need no such connection, because
the rules stand on the same page.
[Framework for integrated test](https://en.wikipedia.org/wiki/Framework_for_integrated_test)

In the same year Aaron Swartz grew tired of "annoying pointy brackets" and
published atx, a text format close to what people already typed in email. A
title started with `#`, a section with `##` and a subhead with `###`. John
Gruber's Markdown followed in 2004. Its readers should be able to enjoy a
document even if nobody ever turned it into HTML. In the acknowledgements
Gruber credits Swartz with ideas, feedback and testing, and calls Markdown
much better for them. Swartz also wrote `html2text`, which takes the return
trip from HTML to Markdown.
[Swartz, *atx*](https://web.archive.org/web/20210225005357/http://www.aaronsw.com/2002/atx/intro) ·
[Gruber, *Markdown*](https://daringfireball.net/projects/markdown/)

Swartz worked on both halves of this chapter. As a member of the W3C's
[RDF Core Working Group](https://www.w3.org/2001/sw/RDFCore/members.html)
and the author of the [media type for RDF/XML](https://www.rfc-editor.org/rfc/rfc3870),
Swartz helped give data on the Web a common form, in which addresses name
things. In Logic Markdown a link in a fact does the same. The page stays
readable as text, and its names mean the same thing on another page.

# Part III — Puzzles and models

A boat can carry only one passenger. A bridge can be crossed only once.
In both puzzles the trick is deciding what to remember after each move.
We'll use that choice to explore routes, costs and probabilities.

## 8. Crossings, plans and routes

![Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.](assets/book/river-crossing/01-bank.svg)

<p aria-hidden="true"><em>Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.</em></p>

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds the farmer and one passenger. Left alone, the wolf eats the goat
and the goat eats the cabbage. In the [river
crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)
example, a state is a list giving the bank of the farmer, the wolf, the goat
and the cabbage. A variable repeated in a pattern means that two of them are
on the same bank: the farmer can take the wolf only from a state
`[F, F, G, C]`, where both are on bank `F`. A state is safe when the farmer
is with the goat, or when the goat is away from both the wolf and the
cabbage:

```text
a state is safe
    if the state = [F, W, G, C]
    and F = G
        or W is different from G
            and G is different from C.
```

Delete the safety condition from the planning rule, and the first plans
start with the farmer rowing off alone, leaving the wolf with the goat.
The safety rule is what makes the puzzle a puzzle.

![Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.](assets/book/river-crossing/03-plans.svg)

<p aria-hidden="true"><em>Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.</em></p>

Ask for plans of at most seven crossings, and there are two:

```text
[goat, nothing, wolf, goat, cabbage, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
[goat, nothing, cabbage, goat, wolf, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

The puzzle becomes small once you see it as a map. Four travellers can
each be on one of two banks, which makes sixteen situations, and in only
ten of them everybody survives. Every crossing leads from one situation
to another. A plan is then nothing but a walk through ten rooms, from
the room where all stand on the right to the room where all stand on the
left. The first door is forced, since only the goat can go. So is the
last. In the middle the corridor splits, one way for the wolf and one
for the cabbage, and that is why there are two plans.

The farmer could of course row back and forth for ever. The bound
prevents that: every crossing uses up one of the seven, and when none is
left the plan must be ready.

With at most six crossings there are no plans at all, so seven is the
minimum. How can a proof show that something *cannot* be done? Not by
trying a thousand times and giving up. The proof works backward from a
simple remark: there is no plan of six crossings from here if, whatever
the first crossing is, there is no plan of five from where it leads.
Each such statement rests on smaller ones, until no crossings are left
and the farmer is visibly on the wrong bank. Many ways of rowing lead
through the same situation with the same number of crossings to go, and
that situation needs to be settled only once. For seven crossings there
are 86 safe ways to row, but the proof needs only 25 tables. The proof
establishes this for exactly the question asked.

### 8.1 Give each step a price

![Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.](assets/book/river-crossing/04-road-times.svg)

<p aria-hidden="true"><em>Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.</em></p>

Now let a state be a place, and a step a road with a travel time. The
[shortest
paths](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)
example lists the routes that use at most four roads, adds up their minutes,
and keeps those that tie for the shortest time. The direct road takes 15
minutes, while the routes through the library and the garden take 10 minutes
each. Allow only one road, and the direct route wins by default: its travel
time hasn't changed, but the question has.

The word *shortest* hides another "not". A route takes ten minutes, and
*no other route takes less*. You can say that only after seeing them
all. So the rules first collect every route within the bound and then
take the lowest total, and Checker can confirm both that the route
exists and that nothing beats it. There are cleverer ways for a large
map, which discard most routes early. The rules here state what a
shortest route *is* and leave it at that. This makes them easy to
believe, at the price of some extra work.

The same way of thinking serves in a workshop. A [bill of
materials](https://eyereasoner.github.io/eyemind/examples/deck/bill-of-materials) adds up the parts within the parts of a
product, and a [project schedule](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-schedule) finds the chain
of tasks that decides when the work is done.

### 8.2 Historical background

In 781 Charlemagne invited Alcuin of York to join his court, where
Alcuin ran the palace school and taught the king's sons. To Alcuin is
attributed a collection of puzzles, the *Propositiones ad acuendos
juvenes*, problems to sharpen the young. In a letter of 800 to
Charlemagne Alcuin mentions "certain subtle figures of arithmetic, for
pleasure". The first puzzle is about a snail invited to lunch a league
away. Problem 18 asks how to ferry the wolf, the goat and the cabbage
across a river. The solution brings the goat back after the wolf
crosses. That return trip makes the final crossings safe.
[Alcuin of York](https://mathshistory.st-andrews.ac.uk/Biographies/Alcuin/) ·
[Alcuin's book of puzzles](https://mathshistory.st-andrews.ac.uk/HistTopics/Alcuin_book/) ·
[Problem XVIII in Latin](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos#XVIII._PROPOSITIO_DE_HOMINE_ET_CAPRA_ET_LUPO.)

In 1971 Richard Fikes and Nils Nilsson described STRIPS, which plans with
actions specified by their preconditions and effects. David H. D. Warren's
1974 WARPLAN used early Prolog to plan in a world of blocks. To stack
them in the required order, it might first have to undo part of the
starting arrangement. A plan is a path through states, just as a route
is a path through places.
[Fikes and Nilsson, *STRIPS*](https://ijcai.org/proceedings/1971/63) ·
[Warren, *WARPLAN*](https://softwarepreservation.computerhistory.org/prolog/edinburgh/doc/Warren-WARPLAN_A_System_for_Generating_Plans-1974_06.pdf)

One morning in 1956 Edsger Dijkstra was shopping in Amsterdam with his
fiancée. They sat down on a café terrace for a cup of coffee, and in
about twenty minutes, without pencil or paper, he designed the algorithm
for the shortest path that now bears his name. He needed something to
show what the new ARMAC computer could do, and a map of 64 Dutch cities
served the purpose. The paper appeared three years later. The algorithm
settles the nearest remaining place at each step. The town example
enumerates routes within a bound and proves the minimum over those
routes. The bound is part of the question the proof answers.
[Dijkstra on his algorithm](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm) ·
[Dijkstra, *A Note on Two Problems in Connexion with Graphs*](https://doi.org/10.1007/BF01386390)

Settling each situation once and reusing the result is what Richard
Bellman called *dynamic programming* in the 1950s. He later said that he
had picked the name to hide from a Secretary of Defense that he was
doing mathematics, and that "dynamic" simply sounded impressive. Others
have pointed out that the dates do not quite fit. It remains a good
story about a good idea.
[Dynamic programming](https://en.wikipedia.org/wiki/Dynamic_programming)

## 9. Bridges, cases and chains

![Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?](assets/book/eulerian-circuits/01-bridges.svg)

<p aria-hidden="true"><em>Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?</em></p>

Can you walk across every bridge of a city exactly once and come home?
Trying every possible walk soon gets out of hand. A little thought does
better.

Whenever your walk passes through a place, you arrive over one bridge
and leave over another. Bridges are used up in pairs, so every place
must have an even number of them. And of course the places must hang
together, or you could never reach them all. Those two conditions are
clearly necessary. The surprise is that they are also enough. Start
walking anywhere and keep going over bridges you have not used. You can
get stuck only at home, since everywhere else an even number of bridges
guarantees that there is one left to leave by. If some bridges remain,
one of them touches the route you took. Make a round trip from there,
insert it in your walk, and repeat until no bridge is left.

The [Eulerian
circuit](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)
example uses this insight. It does not walk at all. It counts the bridges at
each place, follows the connections, and gives its verdict with a negation,
which waits until both are complete. Its proof shows that the city meets the
two conditions. That these conditions are the right ones is Euler's theorem,
and it remains your responsibility to have written it down correctly. A
proof is never better than its rules.

![Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.](assets/book/eulerian-circuits/03-one-more.svg)

<p aria-hidden="true"><em>Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.</em></p>

Add one more bridge, and two places now touch an odd number of bridges:
the verdict changes from *circuit exists* to *odd degree*.

### 9.1 Either way

![Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.](assets/book/proof-by-cases/01-fork.svg)

<p aria-hidden="true"><em>Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.</em></p>

The Beetle is a car, and every car is green or blue, but nobody says
which. If green makes it beautiful and blue does too, it is beautiful
either way. People reason like this without noticing. For a program that
deals in facts it is less obvious, because "green or blue" is neither
the fact that the Beetle is green nor the fact that it is blue.

In [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-md) you write it as you would say it.

```markdown
## Rules

### green(?car) or blue(?car) if

- car(?car)

### beautiful(?car) if

- green(?car)

### beautiful(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- open green(?car)

## Checks

### car(?car) only if

- certain beautiful(?car)
- not certain green(?car)
- not certain blue(?car)
```

A heading with `or` says that at least one of several things holds. Both may.
The question `certain` asks what holds whichever way the choice turns out, and
the Beetle is certainly beautiful. The question `open` asks for the opposite,
a case in which something does not hold. Its answer describes a beautiful blue
car that is not green. The check says that every car is beautiful while neither
colour is certain, so the answer needs both cases. Something that is certainly false is open too, since
every case leaves it out. Remove one of the two rules about beauty, and beauty
is open as well.

The same program in [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general)
concludes `or(green(X), blue(X))` and asks `certain(beautiful(X))` and
`open_case(green(X), Case)`. In [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-n3)
the predicates `log:or`, `log:never`, `log:certain` and `log:openCase` say the same
about formulas ([Section 10.1](#101-notation3)), and Logical English has sentences for
them ([Section 4.10](#410-when-nobody-says-which)). The Beetle examples exist in Logic
Markdown, Notation3 and Logical English, and most of them in Logic Script.

#### Two ways to say no

You look in the letterbox and find no letter. That is `not`: nothing here says that there is one.
The postman tells you that there was no letter for you today. That is `never`: somebody states that it is false.
The first is about what the page knows, the second about the world.

| | `not A` | `never A` |
| --- | --- | --- |
| It says | the page cannot derive A | A is false |
| It rests on | a complete search that finds nothing | a statement or a rule that says so |
| Where it stands | in a condition | in a heading or a condition |
| When A turns up after all | the conclusion is withdrawn | the page contradicts itself and answers nothing |

The difference matters as soon as something is unknown. We cannot
derive that the Beetle is green, and yet it may well be. So once an `or` or a `never` is
about a colour, eyemind refuses `not green(?car)` in a condition and asks you to choose. Write `not certain green(?car)`
when it is enough that nobody can be sure, and `never green(?car)` when the car must really
not be green. For shop hours or a list of loans, which are complete, `not` is the right word.

The headings with `never` belong together. `### never green(?car) if` with the condition `wet(?car)` rules out the same as
the fuse `### never if` with both `green(?car)` and `wet(?car)` as conditions ([7.1](#71-boxes-that-test-the-policy)).
Both tell you what went wrong when a wet car is green after all.

A statement with `never` works like any other. In
[explicit exclusions](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-md)
blue and pretty would each make the car beautiful, and the page says
`never beautiful(beetle)`. So the car is not blue, which makes it green. A
green car is nice or pretty, and it is not pretty, so it is nice. One denial
has settled two choices, travelling backwards through the rules. Take the
denial away and nothing is settled. The mere lack of a proof of beauty
rules out nothing.

If the statements leave no case at all, they contradict each other. The run
then halts, instead of calling everything certain, and names the statements that clash, with their lines:

```text
These cannot all be true: comes(Eli) (line 23) and never comes(Eli) (line 29).
```

Here [a guest](https://eyereasoner.github.io/eyemind/examples/deck/clash-md) accepts an invitation for a day abroad. One rule
says that who accepts comes, and another that who is abroad never does. Each rule makes sense, and only together do they go wrong.

#### The car that escapes

Now suppose the Beetle is green or blue, and matte or glossy. Three of the four
combinations require an inspection. Must we inspect it? In
[the missing corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-md)
`certain inspect(?car)` has no answer, and `open inspect(?car)` tells us why.
Its case is a blue and glossy car, just the one that no rule mentions. Add that
rule, as in [all four corners](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md),
and the inspection is certain although we still know neither the colour nor
the finish.

An open case is often the more useful answer. It is a question to ask the owner, or a
gap in the rules that nobody had noticed.

#### Following a choice further

A choice can lead to another choice. In
[nested alternatives](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-md)
green opens a tree with eight ends, and all of them lead to beauty. In
[two finishes](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-md)
each colour brings its own finish. Neither finish is certain, but the car is
certainly varnished, because both finishes are varnish. To ask about "one or the
other", give the two a common name in this way. A [loop](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-md)
can pass a property on but cannot serve as its own evidence.

[Conditional choices](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-md)
puts a van and a truck beside the Beetle. The van needs a paint test in two of its
four combinations and a coating test in the other two. No test is certain, but the
inspection that both call for is. The truck needs two checks together, and
each finish has its own pair. Swap one check between the finishes, and both
finishes still call for two checks, but no longer for a complete pair. The
inspection of the truck is then open.

#### How it is decided

One could draw up every possible world and see what holds in all of them.
Even if we give each car exactly one colour, twenty independent cars
already allow more than a million combinations.

eyemind works as we would with a pencil. To show that the inspection is certain,
suppose that it is not needed, follow every statement that leaves only one
possibility, and split into two cases when none does. If all of them fail,
the supposition was wrong. A case that survives is the open one. Only
statements that can contradict the supposition, or something that follows
from it, take part, so 256 cars are 256 small puzzles and not one large one.
The case that is shown leaves out what has no bearing on the question.

We can count that in the saved proofs of a [fleet of 64 cars](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent).

| Fleet program | Inspection claims | Steps per car | Total steps |
| --- | ---: | ---: | ---: |
| [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent) | 64 | 10 | 640 |
| [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-md) | 64 | 17 | 1,088 |
| [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-n3) | 64 | 18 | 1,152 |

The steps grow in proportion to the cars because each car repeats the same
argument. Logic Markdown and Notation3 take more of them to write their answers. The
count measures neither elapsed time nor the size of the proof in bytes.

The option `--explain` lists the statements that each certainty rests on. The
[proof checker has no rules of its own for
cases](https://eyereasoner.github.io/eyemind/LS-SPEC#65-alternatives-and-cases). The alternatives are
translated to ordinary rules, and it replays those.

#### Amounts nobody told us

Sometimes the unknown is a number. A grant has an income limit of €49,482.95
for the two parents together. We have not seen their tax papers, but we do know that
neither earns more than €24,000. In Logic Markdown you state just that.

```markdown
### income(?parent) >= 0 if

- parent(?parent)

### income(?parent) <= 24000 if

- parent(?parent)

### within(student) if

- income(Ann) + income(Bob) <= 49482.95
```

The question `certain within(student)` has an answer, because twice 24,000 stays below
the limit. Lower the limit to 45,000 and `open within(student)` comes up with two
incomes that together exceed it. Nobody has to fill in a figure that makes
no difference.

Behind this is an old trick with inequalities. When several of them cannot
all be true, you can always multiply some of them by suitable positive
numbers and add them up to something absurd, such as "zero is at least one". This is known as
[Farkas' lemma](https://en.wikipedia.org/wiki/Farkas%27_lemma). eyemind looks for that sum with
exact integers, in rules that the checker replays like any others.

Adding up can also replace trying. In
[five pigeons and four holes](https://eyereasoner.github.io/eyemind/examples/deck/pigeonhole-md)
the shares of five pigeons add up to five, and four holes hold at most four.
No arrangement needs to be tried.

Amounts can be added, subtracted and multiplied by known numbers, but not by each
other. They can be fractions, so a rule cannot say that an amount is
a whole number. This notation belongs to Logic Markdown.

#### What it cannot do

Alternatives are about things with names. A rule cannot
conclude that a car has *some* unknown owner or another. A relation that a case
decides can be used in facts, forward rules and contradictions, and
elsewhere only through `certain` and `open`. A condition with `certain` cannot
in turn decide a case. An atom that no rule can reach gets no answer.

Each split can double the work, so a
puzzle with many entangled choices can reach the bound on inferences. eyemind
then reports an error and no answer. A proof can also grow too large to
certify, and then only the proof is refused.
Placing five pigeons in four holes already takes a proof of 12 MB. A proof for 256 cars
takes 6 MB. Among the input languages, Logic Script, Logic Markdown,
Notation3 and Logical English have a notation for alternatives in
conclusions. Credential programs refuse them.

### 9.2 Probabilities without rounding

![Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.](assets/book/markov-chains/01-jars.svg)

<p aria-hidden="true"><em>Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.</em></p>

A [Markov
chain](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)
moves marbles between three jars with fixed percentages. Instead of
floating-point numbers, the example keeps integer weights over a growing
total:

```text
at step 0 the probabilities have weights [60, 30, 10] out of 100.
at step 1 the probabilities have weights [5350, 3250, 1400] out of 10000.
at step 2 the probabilities have weights [495500, 342750, 161750] out of 1000000.
```

![Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.](assets/book/markov-chains/02-exact.svg)

<p aria-hidden="true"><em>Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.</em></p>

To find the new share of the first jar, take 80 percent of its own 60,
10 percent of the second jar's 30 and 25 percent of the third jar's 10.
In whole numbers that is 4,800 and 300 and 250, together 5,350 out of
10,000. The other jars go the same way. Whatever leaves one jar arrives
in another, so the three numbers always add up to the total, and that is
something the proof can show.

Nothing is ever rounded, however many steps you ask for. The numbers do
grow, by two digits a step. After a thousand steps the total has some
two thousand digits. A pocket calculator would have given up long
before, but eyemind's whole numbers may be as long as they need to be.
Ordinary computer fractions stay short because they round a little each
time, and after many steps the shares may no longer add up to one. A row
of percentages that adds up to 99 is rejected as invalid before it can
do any harm.

### 9.3 Beams, molecules and qubits

A formula from a physics book is a rule too. It says what follows from a few
measured numbers, and a proof can show each step of the calculation. The
examples therefore include a good deal of science and engineering.

![A beam rests on two supports and bends a little under a crate in the middle. Mind says: 11,250 kilopascals, within the limit. Quill asks: and who weighed the crate?](assets/book/beams/01-beam.svg)

<p aria-hidden="true"><em>A beam rests on two supports and bends a little under a crate in the middle. Mind says: 11,250 kilopascals, within the limit. Quill asks: and who weighed the crate?</em></p>

A [beam](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le) rests on two supports with a load in the
middle. How much stress can it take? The floor in the example has a stress of
11,250 kilopascals. Double the load, and the stress doubles to 22,500, which
is over its limit. Make the beam half as high again instead, and it drops to
5,000. The formulas say so, because the height counts twice. The verdict
compares whole numbers with each other, so rounding cannot tip a beam that is
exactly at its limit.

In the [molar mass](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le) example, glucose weighs 180.156 grams
per mole. That is a sum over the atoms in its formula, and the proof lists
all three contributions, from carbon, hydrogen and oxygen. A
[control system](https://eyereasoner.github.io/eyemind/examples/deck/control-system) computes how hard to drive two actuators, such
as a valve and a motor, from sensor readings, with every intermediate value on
record.

A printer is jammed and offline. What is wrong with it? In the
[diagnosis](https://eyereasoner.github.io/eyemind/examples/deck/bayes-diagnosis) example each fault gets a weight: how common it
is, times how well it explains each symptom. Divided by their sum, the weights
become chances. With the invented figures of the example, a real paper jam
comes out at about 48 percent, a lost network connection at 38 and a power failure
at 13. None of them is certain, and the answer does not pretend otherwise.

Some models are small enough to try every case. In
[quantum teleportation](https://eyereasoner.github.io/eyemind/examples/deck/teleportation) Alice passes the state of a quantum
bit on to Bob by sending two ordinary bits. The example uses a simplified
quantum theory with three states and four possible outcomes of Alice's
measurement. That makes twelve cases, and in each of them Bob ends up with
what Alice had.

What does such a proof tell you about the real beam? Only as much as the
model does. The calculation is right, and so is every step in it. Whether the
load was measured well, and whether the formula suits this beam, is still up
to an engineer.
[More science and measurements](https://eyereasoner.github.io/eyemind/examples/#science-and-measurements) ·
[Mathematics and computing](https://eyereasoner.github.io/eyemind/examples/#mathematics-and-computing)

### 9.4 Historical background

On 26 August 1735 Leonhard Euler presented a paper to the Academy in St.
Petersburg about a riddle from Königsberg. Could one take a walk through
the town and cross each of its seven bridges once? His paper, published
in 1741, reduced the map to land masses and crossings. A walk that uses
each bridge once pairs arrivals and departures everywhere except its
possible endpoints. Königsberg had four land masses with odd numbers of
bridges, which ruled out such a walk. Carl Hierholzer's posthumously
published paper of 1873 showed how to build a closed walk using each
edge once in a connected graph of even degrees.
[Euler's paper, E53](https://scholarlycommons.pacific.edu/euler-works/53/) ·
[Durnová, *A History of Discrete Mathematics*](https://dml.cz/bitstream/handle/10338.dmlcz/401175/DejinyMat_25-2004-1_7.pdf#page=16)

History later changed the puzzle. Königsberg is now Kaliningrad. Bombs
in the Second World War destroyed two of the seven bridges, and later
building works changed others, so that there are five bridges today at
the old sites. Of the four land masses, two now have an even number of
bridges, and a walk over all five exists, though it does not end where
it began.
[Seven Bridges of Königsberg](https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg)

Stanisław Jaśkowski and Gerhard Gentzen independently published systems
of natural deduction in the 1930s. In modern notation their tradition
gives us *disjunction elimination*. If one of two cases must hold, and
each case establishes the same conclusion, that conclusion holds. In
1961 Martin Davis, George Logemann and Donald Loveland had a machine
follow forced choices first and split into cases only when it must, as
`certain` does. Charles Sanders Peirce preferred to draw logic. In the
existential graphs Peirce developed from 1896 on, whatever stands on the
sheet is asserted, and a closed curve around it denies it. Pat Hayes
took the idea to the Web of data in the 2009 lecture *BLOGIC*, and RDF
Surfaces works it out in Notation3.
[Natural deduction, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/) ·
[DPLL algorithm](https://en.wikipedia.org/wiki/DPLL_algorithm) ·
[Existential graph](https://en.wikipedia.org/wiki/Existential_graph) ·
[RDF Surfaces](https://w3c-cg.github.io/rdfsurfaces/)

The question of the beam example is old. In 1638 Galileo Galilei
published his last book, *Two New Sciences*. One of the two was the
strength of materials: when does a beam break? The Inquisition had
forbidden the publication of anything he wrote, and attempts to have the
book printed in France, Germany and Poland failed. It finally appeared
in Leiden, where the Inquisition had little to say.
[Two New Sciences](https://en.wikipedia.org/wiki/Two_New_Sciences)

The weighing of causes in the printer example goes back to Thomas Bayes. His
essay came out in 1763, after his death. His family had given his papers to
his friend Richard Price, who spent two years editing it. The question was
how to reason from what is seen back to the chance of what caused it.
[Bayes' theorem](https://en.wikipedia.org/wiki/Bayes%27_theorem)

Markov chains began as a quarrel. In 1902 Pavel Nekrasov, a
mathematician in Moscow with a background in theology, argued that crime
statistics settle down to stable averages, that only independent events
do so, and that human acts must therefore be independent and free.
Andrey Markov, a man who asked the church to expel him after it had
excommunicated Tolstoy, called this an abuse of mathematics. In 1906 he
showed that averages can settle down for dependent events as well.

In January 1913 he told the Academy of Sciences what he had found in
Pushkin's *Eugene Onegin*. He had taken its first 20,000 letters and
counted by hand 8,638 vowels. If letters were independent, some 3,700
vowels should be followed by another vowel. He found 1,104. The next
letter clearly depends on the one before. That year, when the tsar
celebrated three hundred years of Romanov rule, Markov organized a
symposium for two hundred years of the law of large numbers. The jars in
this chapter use the same idea of a next state whose probability depends
on the current state, with exact arithmetic.
[Hayes, *First Links in the Markov Chain*](https://alexander-teplyaev.media.uconn.edu/wp-content/uploads/sites/1703/2024/01/Markov.pdf) ·
[Markov's 1913 study in English](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf)

# Part IV — Reasoning on the Web

Start with a fact that two people can name the same way. How do you
query it, combine it with a vocabulary or act on it as it arrives?
The next five chapters follow RDF data from a single statement to a
decision about who may use it.

## 10. Data with names

![Mind juggles nine balls in an even arc. Logic Script is at the top. On the left are Logical English, Prolog, Datalog and Logic Markdown. On the right are N3, SPARQL RL, SPARQL and SHACL. The cards below list the RDF formats eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.](assets/book/standards/01-formats.svg)

<p aria-hidden="true"><em>Mind juggles nine balls in an even arc. Logic Script is at the top. On the left are Logical English, Prolog, Datalog and Logic Markdown. On the right are N3, SPARQL RL, SPARQL and SHACL. The cards below list the RDF formats eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.</em></p>

On the Web of data, things are named with web addresses, such as
`https://example.org/bob`, and facts are *triples*: a subject, a property
and an object. eyemind reads RDF in all of its formats (Turtle, TriG,
N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and the binary Jelly)
as plain `rdf(S, P, O, G)` facts, where `G` names the graph, and writes its
conclusions back in any of them. Data is only ever read, never run.
[Linked data examples](https://eyereasoner.github.io/eyemind/examples/#linked-data-and-evidence)

Why go to the trouble of web addresses? A name such as "Bob" means
something only within one office. An address means the same everywhere,
so two organizations that have never spoken can still say something
about the same thing, and their statements can be put side by side
without a meeting about column headings. Each statement is small, and
together they form a web of points and arrows.

A rule that looks for a pattern in this web follows the arrows. "If
somebody belongs to a class, and that class is part of a larger one"
describes two arrows that meet, and eyemind walks from one to the next
through the point they share. It also keeps apart what only looks alike.
The text `"5"` is not the number 5, and an address is not the same as a
text with the same characters.

### 10.1 Notation3

![Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.](assets/book/notation3/01-rule.svg)

<p aria-hidden="true"><em>Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.</em></p>

[Notation3](https://w3c-cg.github.io/N3/spec/) (N3) extends Turtle with
rules. A graph between braces is a *formula*, and `=>` says that the
second formula follows from the first:

```text
@prefix : <https://example.org/> .
:socrates a :Human .
{ ?x a :Human } => { ?x a :Mortal } .
```

A formula used inside a statement is a *graph term*: it can be the subject
of a statement without being asserted itself, which is how N3 records who
said what. `log:notIncludes` asks what a formula does not contain, and
waits until the formula is complete.
[Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) ·
[Scoped negation](https://eyereasoner.github.io/eyemind/examples/deck/scoped-negation-n3)

![Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.](assets/book/notation3/03-witness.svg)

<p aria-hidden="true"><em>Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.</em></p>

Sometimes we know that something exists without having a name for it.
Every child has a father, even if nobody wrote down who he is. In RDF
such a nameless thing is a *blank node*. Where it stands makes all the
difference. In a premise it asks a question, "is there anybody who …",
and any candidate will do. In a conclusion it makes a promise: there is
somebody.

eyemind keeps that promise by introducing a new individual, an
*existential witness*, and giving it a stable name built from the rule
and the person concerned. Ann's father gets one name and Bea's father
another, and running the rule again leads to the same names and not to a
crowd of extra fathers. In the father example, a rule first checks
whether a `:knownFather` link was supplied, and only if not does it use
`log:skolem` to name Ann's father. Jo already has a supplied link to
Bob, so Jo gets no new father. The proof records both the absence check
and the generated name.
[Restricted chase](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3)

A rule can also conclude that at least one of several things holds, or that
something is false, as [Section 9.1](#91-either-way) explains. Four predicates
of eyemind's own, on formulas, express it. Other N3 reasoners read them as
ordinary triples.

```text
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Blue } => { ?car a :Beautiful } .
{ :beetle a :Beautiful } log:never true .

{ { ?car a :Green } log:certain true } log:query { ?car a :Green } .
{ { ?car a :Nice } log:openCase ?case } log:query { { ?car a :Nice } log:openCase ?case } .
```

| Predicate | Where | What it says |
| --- | --- | --- |
| `{ A } log:or { B }` | a statement or a forward conclusion | A or B holds, or both |
| `{ A } log:never true` | the same, and a premise | A is false |
| `{ A } log:certain true` | a premise | A holds in every case |
| `{ A } log:openCase ?case` | a premise | `?case` is a case without A, as a formula |

A third alternative goes in a formula of its own, as in
`{ A } log:or { { B } log:or { C } }`. The formula A can also be
`{ A } log:never true`, so `{ { A } log:never true } log:certain true`
asks what is certainly false. Several triples in one alternative hold together, and several
under `log:never` cannot all hold. A formula takes ordinary triples
without built-ins, variable properties or blank nodes of its own, and its variables
occur in the premise when a rule concludes it. A triple that a case decides cannot be the
premise of `log:query`, a backward rule or `log:notIncludes`; ask
`log:certain` there. A document with these predicates cannot conclude rules.
[Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-n3) ·
[The missing corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3) ·
[Explicit exclusions](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-n3)

More of N3 works too. `<=` writes a backward rule, and `{ ... } => false`
a contradiction. `[] log:table :path` remembers the answers for the
backward rules of `:path`, so a path can be made of two paths and the
search still ends. `log:query` asks a question, and `log:semantics` reads
the documents a rule names before the program is compiled, from a file or
a URL alike; a relative name resolves against the document that uses it,
so a program read from the Web finds its neighbours there. A built-in such
as `math:sum` may be written before the triples that give its inputs
values; it waits for them. A stored rule can be applied to a quoted
formula with `log:conjunction` and `log:conclusion`. Named graphs from
TriG join N3 as `graph:content` formulas, so N3 rules can read who said
what in which graph. eyemind passes every case of the Notation3 test
suite. The [Notation3 specification](https://eyereasoner.github.io/eyemind/N3-SPEC)
says what eyemind supports of the Community Group's language, what it adds,
and where the two differ.
[Family](https://eyereasoner.github.io/eyemind/examples/deck/family-n3) ·
[A TriG named graph](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3) ·
[Notation3 test suite](https://codeberg.org/phochste/notation3tests)

### 10.2 Logic Script in JSON-LD

![Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.](assets/book/jsonld-rules/01-socrates.svg)

<p aria-hidden="true"><em>Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.</em></p>

A rule in a Logic Script file can match an RDF graph. Its patterns use the
same JSON-LD structure as the data, with variables in place of names.

#### The facts and the rule

The facts, in `examples/data/socrates.jsonld`:

```json
{
  "@context": {
    "ex": "http://example.org/socrates#",
    "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
    "subClassOf": { "@id": "rdfs:subClassOf", "@type": "@id" }
  },
  "@graph": [
    { "@id": "ex:Socrates", "@type": "ex:Human" },
    { "@id": "ex:Human", "subClassOf": "ex:Mortal" }
  ]
}
```

The rule, in `examples/socrates.jsonld`:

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

`eyemind examples/socrates.jsonld examples/data/socrates.jsonld` writes the
conclusion as JSON-LD:

```json
[
  {
    "@id": "http://example.org/socrates#Socrates",
    "@type": [
      "http://example.org/socrates#Mortal"
    ]
  }
]
```

Patterns can use everything JSON-LD offers for data. Nested node objects
join triples, `@reverse` follows a triple backwards, `@list` matches an
RDF list, and a variable can even stand in a key. A node object without
`@id` in a rule's `then` creates a new node for each combination of the
rule's bindings, and the `graph` field puts a pattern in a named graph. A
`Query` returns what it finds without adding it to the facts. A graph
term, written with `quote`, records what a source says without asserting
it, and `unquote` makes such a claim hold. Ordered goals in an `and` list
call logical relations for negation, collection, arithmetic and recursion,
and a relation declared `Tabled` can follow cycles. A program can require
a shared policy with `ls:requires`, and `--explain` then traces how a
decision came about.
[Reported claims](https://eyereasoner.github.io/eyemind/examples/deck/reported-claims) ·
[One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders) ·
[Train network](https://eyereasoner.github.io/eyemind/examples/deck/train-network) ·
[Trusted reports](https://eyereasoner.github.io/eyemind/examples/deck/trusted-reports)

`--program --to ls-jsonld` writes the compiled Logic Script program as
JSON-LD when the notation can express its clauses. `--proof --to ls-jsonld`
writes a proof as JSON-LD. The Logic Script conformance suite, which also
runs in the browser, covers this notation.
[JSON-LD notation in the Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC#15-json-ld-notation)

### 10.3 One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](assets/book/standards/03-canonical.svg)

<p aria-hidden="true"><em>Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.</em></p>

Two datasets that differ only in the names of their blank nodes contain
the same data. How do you see that they do? Imagine two photographs of
the same party on which the guests carry numbered badges, with different
numbers on each. The numbers do not help, so you look at who stands next
to whom.

RDF Dataset Canonicalization does the same. It describes each nameless
node by what is said about it: this one is called Ann and knows
somebody, that one lives in Ghent. If the descriptions differ, they can
be put in a fixed order and the nodes numbered accordingly, whatever
labels they had before. If two nodes look the same, the algorithm looks
at their neighbours, and then at the neighbours of the neighbours. Both
datasets end up with the same canonical form, and so with the same hash,
which can be signed or compared.

Real data nearly always has names and dates that tell things apart. A
room full of guests who all look alike is another story, since every
arrangement has to be tried. Somebody could send such data on purpose,
and eyemind stops the computation at a work limit.

eyemind's library can also decide whether one graph entails another,
under simple, RDF or RDFS entailment: it closes the first graph under
the entailment rules, as a Logic Script program, and turns the blank
nodes of the second graph into the variables of a single rule.
[Format and profile APIs](#17-format-and-profile-apis)

### 10.4 Historical background

In March 1989 Tim Berners-Lee wrote a proposal for CERN, where people
came and went and information was constantly being lost. It suggested a
web of notes with links between them, drawn as circles and arrows. The
arrows had labels, so that a link could say what kind of link it was.
That detail got less attention than the rest, but it is where the Web of
data begins.

In 1997 Ramanathan V. Guha and Tim Bray's XML-based Meta
Content Framework proposed a way to exchange structured metadata. It was
one precursor to RDF. W3C published the first RDF Model and Syntax
Recommendation in 1999, revised the specifications in 2004 and published
RDF 1.1 in 2014. The RDF 1.2 data model reached Candidate Recommendation
Snapshot in April 2026.
[Berners-Lee, *Information Management: A Proposal*](https://www.w3.org/History/1989/proposal.html) ·
[Guha and Bray, *Meta Content Framework Using XML*](https://www.w3.org/TR/NOTE-MCF-XML/) ·
[RDF Model and Syntax](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/) ·
[RDF Primer](https://www.w3.org/TR/2004/REC-rdf-primer-20040210/) ·
[RDF 1.1 Concepts](https://www.w3.org/TR/rdf11-concepts/) ·
[RDF 1.2 Concepts publication history](https://www.w3.org/standards/history/rdf12-concepts/)

In 2001 Berners-Lee, James Hendler and Ora Lassila described the
Semantic Web in *Scientific American*. The 2008 Notation3 Team
Submission by Berners-Lee and Dan Connolly included formulas and
implication alongside RDF data. JSON-LD became a W3C Recommendation
in 2014, giving JSON a way to express linked data. A Logic Script file
uses the same notation for its rules, with variables in the patterns.
[W3C on the 2001 Semantic Web article](https://www.w3.org/news/2001/semantic-web-featured-in-scientific-american/) ·
[Notation3 Team Submission](https://www.w3.org/TeamSubmission/n3/) ·
[JSON-LD 1.0](https://www.w3.org/TR/2014/REC-json-ld-20140116/)

Rules for this Web soon had programs to run them. From 2000 on Tim
Berners-Lee and Dan Connolly wrote cwm in Python, a forward reasoner that
read Notation3 and could be used on data as `sed` and `awk` are used on
text. EYE, by the author of this book, reasons both forward and backward
with Notation3 rules. Its name stands for *Euler yet another proof engine*.
To keep out of loops it follows Leonhard Euler's paths, or roughly: do not
step in your own steps. eyemind is a later step on the same road.
[cwm](https://www.w3.org/2000/10/swap/doc/cwm.html) ·
[cwm, Wikipedia](https://en.wikipedia.org/wiki/Cwm_(software)) ·
[EYE](https://github.com/eyereasoner/eye)

In May 2024 W3C published RDF Dataset Canonicalization as a
Recommendation. The algorithm assigns canonical blank node labels so
that isomorphic datasets produce the same serialization. That gives
eyemind a common form to compare or hash.
[RDF Dataset Canonicalization](https://www.w3.org/TR/2024/REC-rdf-canon-20240521/)

Behind it is one of the famous open questions of computer science: how
hard is it to tell whether two graphs are the same apart from their
labels? In November 2015 László Babai announced a method that is far
faster than anything known before. On 4 January 2017 he withdrew the
claim, because Harald Helfgott had found a flaw in the proof. Five days
later he had repaired it, and Helfgott confirmed the repair. It is a
fine example of a proof that became stronger by being checked.
[Graph isomorphism problem](https://en.wikipedia.org/wiki/Graph_isomorphism_problem)

## 11. Asking the data: SPARQL

![Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.](assets/book/sparql/01-select.svg)

<p aria-hidden="true"><em>Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.</em></p>

SPARQL is the query language for RDF. eyemind compiles a SPARQL query to
Logic Script, so the table of answers comes with a checked proof. The
[staffing](https://eyereasoner.github.io/eyemind/examples/deck/staffing-rq)
example asks who knows Rust at level 2 or higher, adds their manager where
one is recorded, leaves out anyone on leave, and assigns a team:

```text
PREFIX : <https://example.org/staff#>
SELECT ?person ?level ?manager ?team WHERE {
  ?person :knows :rust ; :level ?level .
  FILTER(?level >= 2)
  OPTIONAL { ?person :reportsTo ?manager }
  MINUS { ?person :onLeave true }
  BIND(IF(?level >= 3, :platform, :tools) AS ?team)
}
```

```sh
eyemind -c query.rq data.ttl                             # the answer, with a checked proof
eyemind --owl2rl query.rq ontology.ttl data.ttl          # on the OWL 2 RL entailments
```

What happens to such a query? A query is a pattern with blanks, and
every way of filling in the blanks is an answer. The lines between the
braces are therefore very much like the premises of a rule, and that is
how eyemind treats them. The person who knows Rust and the person with
that level must be the same. `FILTER` puts a condition on the level.
`MINUS` is a "not": leave out whoever is on leave. `OPTIONAL` is the
friendly one. It adds a manager when there is one, and otherwise leaves
the place empty instead of dropping the person. Because the last two
depend on something being absent, they wait until the facts are
complete, as in [chapter 2](#2-what-is-not-there).

Data is not always neat. If somebody's level is recorded as the word
"high", the question whether it is at least 2 has no sensible answer.
SPARQL does not stop at such an error, and neither does the compiled
query. The test simply does not succeed, and the others get their rows.

There is one real difference between a query and a rule. For a rule a
thing is true or it is not, and finding it twice changes nothing. A
query counts. Ask for the city of every employee, and Ghent should
appear as often as there are employees in Ghent, or your average would
be wrong. eyemind therefore gathers all solutions in one list, with the
duplicates, and sorts, groups and counts that list at the end. Since the
list has to be complete, the proof shows two things about the table you
get: every row belongs there, and no row is missing.

A property path such as `:reportsTo+`, for a boss, the boss's boss and
so on, is our old friend the map of roads from [chapter
1](#1-a-program-is-a-little-theory). It ends for the same reason, even
if an organization chart contains a circle.

What the proof cannot tell is whether the translation from SPARQL itself
is right. For that eyemind relies on the W3C test suites, and with
`--program` you can read the translation.

Queries can use OPTIONAL, UNION, MINUS, GRAPH, VALUES, BIND, EXISTS,
property paths, aggregates, ORDER BY and subqueries. SELECT and ASK
results are written as SPARQL JSON or XML, and SELECT results also as CSV
or TSV; CONSTRUCT and DESCRIBE write RDF. FROM and FROM NAMED read the
documents they name, and SERVICE sends part of a query to a remote
endpoint using the SPARQL protocol. `NOW()`, `UUID()` and `RAND()` use a
clock and a random seed that the saved proof keeps, so the proof can still
be checked later.
[Org chart](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-rq) ·
[Public catalog](https://eyereasoner.github.io/eyemind/examples/deck/public-catalog-rq) ·
[Scheduled airports](https://eyereasoner.github.io/eyemind/examples/deck/scheduled-airports-rq)

### 11.1 Lists and maps

The SPARQL CDTs proposal lets queries and rules use lists and maps written
as literals, such as `"[1, 'two', null]"^^cdt:List` and `"{'max':
18}"^^cdt:Map`, with functions such as `cdt:get`, `cdt:size` and
`cdt:merge`. `FOLD` builds a list or a map from a group of results, and
`UNFOLD` takes one apart. eyemind compiles them to Logic Script rules over
the literals, so their proofs check like any other.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

### 11.2 Changing the data

![Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.](assets/book/sparql/02-update.svg)

<p aria-hidden="true"><em>Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.</em></p>

A `.ru` file holds a SPARQL Update request. It changes the dataset given
with it, one operation after another, and writes the result as TriG, which
keeps even empty named graphs. `LOAD` and `USING` read local documents
supplied with `--load-document`. An update has no proof, because it
changes data rather than drawing conclusions.
[Correcting a published reading](https://eyereasoner.github.io/eyemind/examples/deck/correct-reading-ru)

### 11.3 Rules in SPARQL syntax

Anyone who can write a SPARQL query can also write a rule. SPARQL RL, a draft
of the W3C group that also looks after SHACL, uses the same patterns. What
the `WHERE` part finds, the `RULE` part adds to the data, and other rules can
build on it. A `.srl` file holds such rules, and may bring data of its own.
Here a warehouse adds up its stock per product:

```text
PREFIX : <http://example.org/inventory#>

DATA {
  :bolt a :Product . :nut a :Product . :gear a :Product .
  :s1 :product :bolt ; :location :ghent ; :quantity 120 .
  :s2 :product :bolt ; :location :lyon ; :quantity 80 .
  :s3 :product :nut ; :location :ghent ; :quantity 500 .
}

RULE { ?p :locations ?n ; :total ?sum ; :smallest ?min ; :largest ?max }
WHERE {
  ?p a :Product
  GROUP BY ?p { ?s :product ?p ; :location ?l ; :quantity ?q }
    [ ?n := COUNT(DISTINCT ?l), ?sum := SUM(?q), ?min := MIN(?q), ?max := MAX(?q) ]
}
```

There are 200 bolts in two places, and 500 nuts in one. For the gear there
are no stock records, and so the rule says nothing about it: no total, not
even zero. An empty field is not a no here either.

Rules may use `NOT` and aggregates. As in every other language of this book,
eyemind first completes what they look at. Decimals are exact, and `WHERE
GROUND` looks only at the original data, not at what other rules have added.
The output holds the inferred triples and those of the `DATA` blocks, but
does not repeat the data files you supplied, and it comes with a checked
proof on request. `--program --to rq` translates each rule into a SPARQL
`CONSTRUCT` query, following the Working Group's note on translating SPARQL RL
to SPARQL. eyemind passes the W3C tests for SPARQL RL.
[Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) ·
[Socrates in SPARQL rules](https://eyereasoner.github.io/eyemind/examples/deck/socrates-srl)

### 11.4 Historical background

The idea that you should say what you want to know, and not how to find
it, came to databases in 1970. E. F. Codd, a researcher at IBM,
described data as plain tables that could be combined with the
operations of mathematics. IBM was slow to follow, because it was
earning good money with an older kind of database. Codd showed the idea
to IBM's customers, and they put pressure on the company. Donald
Chamberlin and Raymond Boyce made a query language for such tables that
read almost like English. They called it SEQUEL, for *Structured English
Query Language*. An aircraft company turned out to own that name, so it
became SQL. SPARQL took over more than a few letters: a query still
begins with `SELECT`.
[Codd](https://en.wikipedia.org/wiki/Edgar_F._Codd) ·
[Codd, *A Relational Model of Data for Large Shared Data Banks*](https://doi.org/10.1145/362384.362685) ·
[SQL](https://en.wikipedia.org/wiki/SQL)

Before SPARQL there were several RDF query languages. Andy Seaborne's
RDQL, based on SquishQL, became a W3C Member Submission in January 2004.
The RDF Data Access Working Group published the first SPARQL Query
Recommendation in January 2008. SPARQL 1.1 followed in March 2013 with
updates, aggregates and property paths.
[RDQL Member Submission](https://www.w3.org/submissions/RDQL/) ·
[SPARQL Query Language for RDF](https://www.w3.org/TR/rdf-sparql-query/) ·
[SPARQL 1.1 Overview](https://www.w3.org/TR/sparql11-overview/)

eyemind follows the SPARQL 1.2 Query and RL Working Drafts. It also
implements SPARQL CDTs. Olaf Hartig, Gregory Todd Williams and their
colleagues presented the approach in 2024, giving RDF lists and maps
literal forms and defining SPARQL operations to build and read them.
[SPARQL 1.2 Query publication history](https://www.w3.org/standards/history/sparql12-query/) ·
[SPARQL 1.2 RL publication history](https://www.w3.org/standards/history/sparql12-rl/) ·
[Hartig et al., *Datatypes for Lists and Maps in RDF Literals*](https://2024.eswc-conferences.org/wp-content/uploads/2024/05/77770226.pdf) ·
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## 12. Vocabularies that promise more

![Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.](assets/book/rdf-profiles/01-switches.svg)

<p aria-hidden="true"><em>Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.</em></p>

RDF data often comes with a vocabulary that promises more than the data
states. An ontology says that every researcher is an employee. A thesaurus
says that cycling is a narrower topic than active travel. A unit catalog
says that 36 km/h is 10 m/s. A shapes graph says what a valid record looks
like. eyemind's *profiles* draw these conclusions. Each profile is
switched on by a command-line option, never by the vocabulary in the data,
and inference always runs before validation.

A profile is simply a set of rules that eyemind already has on the
shelf. What makes such a small set enough for every vocabulary is that
the vocabulary is data too. There is no separate rule for researchers
and employees. There is one rule that says: if something belongs to a
class, and the data calls that class a part of a larger class, then it
belongs to the larger one as well. Give eyemind another ontology, and
the same rule goes to work on other names. One option is enough to put a
profile to work, and several can be combined:

```sh
eyemind --owl2rl examples/people-owl2rl.ttl              # the new triples, as Turtle
eyemind --qudt --shacl examples/measurement-shacl.ttl    # profiles combine
```

**OWL 2 RL** draws conclusions about classes and properties, including
those of RDFS. It follows the profile's datatype rules, so it recognizes
equal values written in different ways and spots literals that are not
valid for their type. A contradiction, such as one individual in two
disjoint classes, concludes `'false'` and halts reasoning. eyemind passes
the MobiBench OWL 2 RL test suite.
[People](https://eyereasoner.github.io/eyemind/examples/deck/people-owl2rl)

OWL takes some getting used to, because it never assumes that it has
been told everything. Suppose an ontology says that a person has only
one mother, and the data gives Ann two: `mary` and `m_jones`. You might
expect a complaint. OWL draws a conclusion instead: these must be two
names for the same woman. Unless something says that they are different
people, that is the only way in which all the statements can be true. In
the same spirit, if every person has a mother and none is recorded for
Bob, then nothing is wrong. We just do not know her yet.

Some things that OWL can express are out of reach of rules like these,
because they would have to reason about people nobody has named or go
through many cases. OWL 2 RL is the part that rules can handle well.
`--owl2rl` warns when an ontology uses a term that no rule reads, so
that you know what is not being used.

**SKOS** is for thesauri. The profile follows broader and narrower links
in both directions and transitively, along with exact and close matches
and ordered collections.
[Thesaurus](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos)

![Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.](assets/book/rdf-profiles/02-units.svg)

<p aria-hidden="true"><em>Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.</em></p>

**QUDT** converts quantities to SI units using an offline catalog; a unit
with no usable conversion is reported, never guessed. Data can also define
its own units: the quantities example defines a cubit as half a metre, and
a unit declared equal to a QUDT unit, with `owl:sameAs` or
`skos:exactMatch`, uses that unit's conversion.
[Quantities](https://eyereasoner.github.io/eyemind/examples/deck/quantities-qudt)

Behind each unit are two numbers, one to add and one to multiply by. For
most units the first is zero: 36 km/h is 36 times 1/3.6, or 10 m/s.
Fahrenheit needs both. Add 459.67 to 68 °F, take five ninths, and you
have 293.15 kelvin. The catalog also records what each unit measures, in
lengths, masses, times and so on. Two units can be converted only if
that agrees, and so no speed will ever turn into a weight.

![Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.](assets/book/rdf-profiles/03-report.svg)

<p aria-hidden="true"><em>Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.</em></p>

**SHACL** checks the result against *shapes* and writes a standard
validation report. In the people example one entry has no name and another
person is under age, and the report names both. eyemind implements SHACL
Core, node expressions, SHACL-SPARQL, inference rules and UI ordering, and
passes every case of the W3C SHACL 1.2 test suite.
[People with SHACL](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl)

SHACL looks at the world from the other side. OWL asks: what may I
conclude? SHACL asks: is this record in order? For SHACL a missing
mother *is* a problem if the shape requires one, and two are one too
many. Neither view is wrong. A detective and a clerk handle the same
file differently, and an organization needs both.

It does matter who goes first. The clerk should not send a form back for
a missing entry that the detective is about to fill in. In eyemind the
inference rules and the checks form one program, and since checks are
full of "not" and "how many", the layers of [chapter
2](#2-what-is-not-there) put them last by themselves.

### 12.1 Contracts and combinations

An *output contract* says which new triples you want, either as a Logic
Script file of `query(rdf(S, P, O))` statements or as SHACL output shapes
given with `--shacl-out`; the output then contains only those triples. The
profiles combine with each other. A SPARQL query can ask the graph they
entail, a Logic Markdown page can reason over it, and a batch ODRL evaluation can use it. The RDF profiles can also
process streams of RDF Messages.
[RDF profiles in detail](#19-rdf-profiles-in-detail)

### 12.2 Historical background

DAML+OIL combined work on the US DAML and European OIL ontology
languages. Its March 2001 specification was a precursor to OWL, which
became a W3C Recommendation in 2004. OWL 2 followed in 2009. Its RL
profile was designed to support rule-based reasoning, and the second
edition of the profiles specification appeared in 2012. The OWL 2 RL
rules are the ones eyemind runs with `--owl2rl`.
[DAML+OIL](https://www.w3.org/TR/daml%2Boil-reference/) ·
[OWL Reference](https://www.w3.org/TR/owl-ref/) ·
[OWL 2 Profiles, first edition](https://www.w3.org/TR/2009/REC-owl2-profiles-20091027/) ·
[OWL 2 Profiles, second edition](https://www.w3.org/TR/owl2-profiles/)

SKOS brought thesauri and classification schemes to RDF and became a
W3C Recommendation in 2009. QUDT grew out of work on quantities and
units for NASA's Constellation program and is maintained by QUDT.org.
SHACL became a W3C Recommendation in 2017. A companion note described
node expressions and rules, which the SHACL 1.2 drafts develop further.
These vocabularies let the same RDF graph carry both data and instructions
for deriving facts or checking records.
[SKOS Reference](https://www.w3.org/TR/skos-reference/) ·
[About QUDT](https://www.qudt.org/pages/AboutQUDTpage.html) ·
[SHACL](https://www.w3.org/TR/shacl/) ·
[W3C Data Shapes publications](https://www.w3.org/groups/wg/data-shapes/publications/)

Why a unit deserves to be part of the data became painfully clear on 23
September 1999. NASA's Mars Climate Orbiter arrived at Mars after a
journey of nine months, went behind the planet and was never heard from
again. One piece of software had produced its results in pound-force
seconds, and another had read them as newton-seconds, a factor of 4.45
apart. The numbers were passed on correctly. What they meant was not.
[Mars Climate Orbiter](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)

## 13. Messages that keep coming

![Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.](assets/book/rdf-messages/01-stream.svg)

<p aria-hidden="true"><em>Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.</em></p>

Sensors, logs and services rarely send one graph and stop. They send
messages: a reading, then another, then a heartbeat with nothing in it. An
RDF Message log is ordinary RDF with boundaries between messages. Each
message is a scope of its own, so the same blank node label in three
messages names three different readings.

The boundary does more than keep names apart. In [chapter
2](#2-what-is-not-there) we saw that "there is none" is safe to say only
when nothing more can come. In a stream something more can always come,
so strictly speaking one could never say it. A message, however, is
finished when it is finished. Within its boundary, "this reading has no
location" is a question with an answer.

![On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.](assets/book/message-languages/03-replay-or-stream.svg)

<p aria-hidden="true"><em>On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.</em></p>

eyemind can read such a log in two ways. **Replayed**, the whole log
becomes one graph of ordered envelopes, each describing the triples of its
message, so rules can compare and count messages, with a checked proof;
every rule language reads the replay in the same way. The names of the envelopes serve only inside that run, and
other data that use one are refused, so nobody can slip a line into somebody else's envelope. **Streamed**, with
`--stream-messages`, each message is answered on its own as soon as it is
complete, so the cool third reading does not inherit the alarm raised by
the hot second one:

```sh
eyemind --stream-messages alerts.n3 readings.nt                     # one answer per message
tail -f readings.nt | eyemind --stream-messages alerts.n3 -         # from standard input
```

[Message alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3) ·
[The same alerts on a page](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-md)

![Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.](assets/book/rdf-messages/03-contract.svg)

<p aria-hidden="true"><em>Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.</em></p>

Each message is small, but the knowledge needed to understand it may be
large. A reading says that something is a temperature reading, and an
ontology of thousands of statements knows that a temperature reading is
a reading and a reading is an observation. Looking that up anew for
every message would be like consulting the whole encyclopedia for each
postcard.

eyemind therefore prepares itself. It processes the background just
once. When a message of a new kind comes in, it fills in everything it
already knows and is left with a few short rules made to measure: a
temperature reading is a reading, a temperature reading is an
observation. The next thousand messages of that kind go straight through
those rules, and only their values differ. `--stats` reports which
program each message used.

Such preparation is allowed only if a message cannot change what was
worked out beforehand. If the background concluded that all is well
*because* no alarm was known, a message with an alarm must be able to
undo that. eyemind recognizes rules of this sort and runs them in full
for each message. The answers are the same either way. Only the speed
differs.

An *output contract* trims the rules further, to those that can produce
the triples the consumer asked for or establish a contradiction. SHACL
input shapes, given with `--shacl-in`, describe the messages in advance,
so the rules are ready before the first message arrives. Logs can come
from files, from standard input or over HTTP(S), in Turtle, TriG,
N-Triples, N-Quads, RDF/XML, NDJSON-LD, Jelly or YAML-LD. eyemind
passes all RDF Messages test cases.
[Sensor observations](https://eyereasoner.github.io/eyemind/examples/deck/observations-owl2rl) ·
[Shape planning](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) ·
[Readings with SKOS and QUDT](https://eyereasoner.github.io/eyemind/examples/deck/readings-skos-qudt)

![Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.](assets/book/message-windows/01-tie.svg)

<p aria-hidden="true"><em>Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.</em></p>

Streams can also contradict themselves. In the [sliding-window
repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)
example, readings enter and leave a window of three messages, and when the
strongest readings tie, the verdict is *unresolved* rather than a winner
picked at random.

### 13.1 Historical background

Around 2000, projects such as NiagaraCQ began running queries whose
answers could be updated as new data arrived. A *continuous query*
stays registered and can report changes over time. eyemind's
`--stream-messages` shares the idea of keeping the rules ready as data
arrives. Each run sees one message together with its background inputs.
The sliding-window example represents its window inside the data it
queries.
[NiagaraCQ publications](https://research.cs.wisc.edu/niagara/Publications.html) ·
[Babcock et al., *Models and Issues in Data Stream Systems*](https://www.cs.emory.edu/~cheung/Courses/584/Syllabus/papers/2002-Babcock-Models-and-Issues.pdf)

Preparing a program for the part of its input that never changes is
older. Yoshihiko Futamura described it in Japanese in 1971, and in
English in 1983. He saw something remarkable. Take a program that runs
other programs, and prepare it for one of them: the result is that
program, compiled. Prepare the preparer in the same way, and you have a
compiler. Do it once more, and you have something that makes compilers.
eyemind stops at the first and most modest step, rules prepared for one
kind of message.
[Partial evaluation](https://en.wikipedia.org/wiki/Partial_evaluation)

The W3C RDF Stream Processing Community Group began in 2013. Its RDF
Messages living document, edited by Pieter Colpaert and Piotr Sowiński,
describes streams of discrete messages and ways to mark their
boundaries in a log. Those boundaries give each message its own blank
node scope, whether eyemind processes the messages as they arrive or
replays the log later.
[RDF Stream Processing Community Group](https://www.w3.org/community/rsp/) ·
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

## 14. Policies, evidence and decisions

![Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.](assets/book/odrl/01-decisions.svg)

<p aria-hidden="true"><em>Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.</em></p>

The Open Digital Rights Language (ODRL) states who may do what with which
asset: permissions, prohibitions, and the duties that come with them. With
`--odrl`, eyemind evaluates a set of policies against requests and writes a
decision for each request: `Allowed`, `Prohibited`, `NotApplicable` or
`Undetermined`. In the [handicap
card](https://eyereasoner.github.io/eyemind/examples/deck/handicap-card)
example, Alice's request is allowed. Bob also has an administrative hold, so
his request meets a permission and a prohibition at once. In this evaluation
prohibitions take precedence, and the report names the conflict and the
rules behind it.

![Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.](assets/book/odrl/02-duties.svg)

<p aria-hidden="true"><em>Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.</em></p>

A permission can carry a duty, such as crediting the source. A request
whose duty is fulfilled is allowed, while one that still lacks the
evidence is *undetermined*, which is not the same as refused. Constraints
compare the state of the world with values or categories, and can be
combined with `odrl:and`, `odrl:or` and `odrl:xone`. Categories come from
the Data Privacy Vocabulary, so a request for academic research using a
work email address matches a policy written for research that uses contact
data. With `--stream-messages`, each request is evaluated on its own,
together with the background inputs. In a batch evaluation, RDF profiles
can infer more facts about the state of the requests.
[Research requests](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl) ·
[Research snapshot](https://eyereasoner.github.io/eyemind/examples/deck/research-snapshot-odrl) ·
[Package holiday](https://eyereasoner.github.io/eyemind/examples/deck/package-holiday-odrl) ·
[ODRL in detail](#20-odrl-in-detail)

The fourth outcome, *undetermined*, deserves some attention. Real files
have gaps, and a gap is not a no. eyemind therefore lets each condition
be met, not met or unknown, and then asks whether the unknown part still
matters. If a permission requires that you are a member *or* a guest,
and you are known to be a member, nobody needs to find out whether you
are also a guest. If it requires both, that second question decides
everything, and until it is answered the request stays undetermined. One
condition that is certainly not met settles the matter at once, however
much else is unknown.

Sometimes we know a little more: the purpose is one of two. eyemind then
decides the request once for each purpose. If the policy treats both alike, the
request is decided without knowing which it is. Otherwise it is
undetermined, and the report shows the decision in each case, so it is clear
what to ask the applicant.
[An unclear purpose](https://eyereasoner.github.io/eyemind/examples/deck/unclear-purpose-odrl)

*Not applicable* is different again. All is known, and the policies
simply have nothing to say about this request. Whether that amounts to a
yes or a no is for the application to decide.

Two rules may also disagree, as they did for Bob. ODRL lets the author
choose beforehand who wins, the permission or the prohibition, or
declare that such a conflict makes the policy void. In each case the
report mentions the conflict. A decision that hides its doubts would be
easier to read, but harder to trust.

### 14.1 Decisions that can be revisited

![Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.](assets/book/checked-decisions/01-review.svg)

<p aria-hidden="true"><em>Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.</em></p>

In a fictional review of reflective roofs, one study reports a cooling
effect, and a replication is at first unclear. Later, a corrected
replication reports cooling too. The [research
evidence](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)
example gives an assessment as of each review date, and names the exact
report used for each study. Keep the inputs, the question and the proof
together, and a colleague can check the decision without redoing your
reasoning.

![Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.](assets/book/quoted-claims/02-boundary.svg)

<p aria-hidden="true"><em>Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.</em></p>

Keep what a report *says* separate from what the register *records*. In the
[quoted
report](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)
example, each report is a quoted graph. A question about what a report
claims looks inside the quotation, while a question about the recorded score
never does.

### 14.2 Repairs that restore a service

When checkout is down, which repairs bring it back? The [outage
recovery](https://eyereasoner.github.io/eyemind/examples/deck/service-outage-recovery)
example models what each service needs; checkout, for instance, needs
the catalog and payments. Four machines are broken, which leaves sixteen
possible sets of repairs, from none to all four. For each of them the
rules work out what would run again. The cheapest set that restores the
shop costs 3 units, and to be sure that it is the cheapest the rules
look at all the others. "Best" hides a "not", like "shortest" and
"total" before it, and so the proof shows that no cheaper plan works.

Take away one more service and a loop appears: payment waits for a risk
check, which would need a signal from payment. Each would run if the
other did. One could imagine them both running, each keeping the other
alive, and no rule would be broken. But who started it? The rules begin
with the machines that really run and add only what has a reason.
Neither of the two ever gets one, so a loop without independent support
restores nothing. This needs no special test for loops. It is the least
model of [chapter 1](#1-a-program-is-a-little-theory), quietly doing its
work.

### 14.3 Historical background

ODRL began as a language for digital rights management. Renato
Iannella's version 1.1 was published as a W3C Note in 2002, and the
Open Mobile Alliance adopted ODRL for mobile media. The initiative
became a W3C Community Group in 2011. The ODRL Information Model 2.2
became a W3C Recommendation in 2018, defining permissions,
prohibitions and duties. The research examples pair ODRL with the
separate Data Privacy Vocabulary for categories such as research
purposes and contact data. The W3C community group that develops DPV
grew out of work in the SPECIAL research project.
[W3C history of ODRL](https://www.w3.org/blog/2018/odrl-a-path-well-travelled/) ·
[ODRL 1.1 Note](https://www.w3.org/TR/2002/NOTE-odrl-20020919/) ·
[ODRL Information Model 2.2](https://www.w3.org/TR/odrl-model/) ·
[SPECIAL and W3C standardization](https://specialprivacy.ercim.eu/dpvcg/176-special-activity-in-w3c-standardisation)

The third answer besides yes and no has a respectable past as well. Jan
Łukasiewicz published the first explicit three-valued logic in 1920,
with the third value for what is merely possible. In 1938 the American
logician Stephen Kleene needed it for computations that never finish. Is
a statement about their outcome true or false? Neither, so he added a
third value, *undefined*, and worked out how it behaves with "and" and
"or". An "or" with one true side is true, whatever the other side turns
out to be. That is exactly how an ODRL request can be allowed while part
of its file is still empty.
[Many-valued logic, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/logic-manyvalued/)

In 2005 John Ioannidis used a statistical model to examine when a
published finding is likely to be true. In 2015 the Open Science
Collaboration reported 100 replications of psychology studies. The
original results were statistically significant in 97% of cases,
compared with 36% of the replications. Statistical significance was one
of several measures the study reported. In the fictional roofs example,
a dated record of the evidence lets a reader see which report supported
an assessment and how a correction changed it.
[Ioannidis, *Why Most Published Research Findings Are False*](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.0020124) ·
[Open Science Collaboration, *Estimating the Reproducibility of Psychological Science*](https://pubmed.ncbi.nlm.nih.gov/26315443/)

# Part V — Reference

![Quill pipes a program into eyemind. Mind hands Checker the saved proof and Checker reports checked.](assets/book/command-line/01-command.svg)

<p aria-hidden="true"><em>Quill pipes a program into eyemind. Mind hands Checker the saved proof and Checker reports checked.</em></p>

This part is for looking things up. It describes every option of the
command, the JavaScript library and its format APIs, the RDF formats and
profiles in detail, what to do when a program stops with an error, and how
eyemind itself is tested, released and developed.

## 15. Command line

To install the command, run `npm install --global eyemind` with Node.js 24
or later. In a clone of the repository, use `node bin/eyemind.js` wherever
this book writes `eyemind`.

```text
eyemind [OPTION ...] [FILE-OR-URL ...]
```

With no files, eyemind reads standard input. Multiple inputs form one
program. By default, eyemind prints the conclusions. Put each option's
value immediately after it.

[Input formats](#151-input-formats) · [Proofs and checks](#152-proofs-and-checks) ·
[Questions and explanations](#153-questions-and-explanations) ·
[Statistics and limits](#154-statistics-and-limits) ·
[Output and conversion](#155-output-and-conversion) ·
[RDF profiles](#156-rdf-profiles) ·
[Message streams](#157-rdf-input-and-message-streams) ·
[Exit codes](#159-exit-codes)

### 15.1 Input formats

The file extension selects the reader. For a URL without an extension,
eyemind uses the media type. A JSON-LD document of type `Program` supplies
Logic Script statements, including when read from standard input.

| Extension | Input |
| --- | --- |
| `.jsonld` | Logic Script or RDF data. |
| `.yamlld` | YAML-LD representing Logic Script or RDF. Several documents form a message log. |
| `.cborld`, `.cbor` | CBOR-LD representing Logic Script or RDF. |
| `.ttl`, `.trig`, `.nt`, `.nq` | Turtle, TriG, N-Triples and N-Quads. |
| `.rdf`, `.jelly` | RDF/XML and Jelly. |
| `.ndjson` | An NDJSON-LD message log. |
| `.html` | RDF from embedded JSON-LD and YAML-LD scripts. |
| `.n3`, `.srl` | Notation3 and SPARQL RL. |
| `.rq` | A SPARQL query. |
| `.ru` | A SPARQL Update request. The command prints the updated dataset. |
| `.md` | Logic Markdown facts, rules, questions, checks and expectations. |
| `.dl` | Typed Datalog facts, rules and output requests. |
| `.le`, `.pl` | Logical English in the declared language, and Prolog. |
| `.json` | Supply credentials, keys, earlier presentations and revocation lists alongside an LS program with [`Present`](#37-proofs-that-keep-secrets). |

An `http:` or `https:` URL is read once, before reasoning starts, within
ten seconds and 16 MiB, like a document that `log:semantics` reads. The
URL it is finally served from, after any redirect, is the base IRI of its
relative IRIs. With `--stream-messages`, a URL that holds
a message log is read as its messages arrive, and any other URL is read
whole as background. A Logic Script file read from a URL is loaded and run like
a local file, so give only URLs you trust.

### 15.2 Proofs and checks

| Option | Meaning |
| --- | --- |
| `-p`, `--proof` | Print a proof of the conclusions. |
| `-c`, `--prove-and-check` | Generate a proof, check it and print the answers and check report. |
| `--check-proof FILE` | Check a saved text, JSON-LD or CBOR-LD proof, or a document of `--qa`, against the program. Use `-` to read the proof from standard input. |
| `--json` | Print a [JSON check report](#1511-json-check-reports) with either checking mode. |

Choose only one of `--proof`, `--prove-and-check`, `--check-proof` and
`--unused`. When checking a proof of explicit goals, repeat the same
`--goal` options. With an LS verifier program, `--check-proof`
checks an LS presentation. A failed check exits with code 2.

With `--prove-and-check`, the reasoning limits and `--stats` apply to
making the proof, and when the proof checks, the command exits with the
run's own exit code. If you pass a proof document as a program by mistake,
a line starting with `step(` or `called(` makes the command stop with an
error that explains how to check a proof instead.

### 15.3 Questions and explanations

| Option | Meaning |
| --- | --- |
| `--goal GOAL` | Ask a backward question after forward reasoning. Repeat for more questions. An array of goals means a conjunction. |
| `--why-not GOAL` | Show where a goal fails or give its first answer. For Logic Markdown the goal is written as a question of the page, and [the reasons](#72-a-proof-you-can-read) name its rules. |
| `--what-must-change GOAL` | Find [the fewest fact changes](#what-must-change) that give an answer among the candidates tried. |
| `--add-fact FACT` | Allow a ground fact to be added for this question. |
| `--remove-fact FACT` | Allow a stated ground fact to be removed for this question. |
| `--unused` | List [unused clauses](#1513-unused-clauses) that make no difference to the conclusions. |
| `--explain` | Use a checked proof to explain Logical English answers in the document's language, trace Logic Script answers to their source statements and premises or show the rules and facts behind Logic Markdown answers, and what fails for its questions without an answer. |
| `--qa` | Write the questions of Logic Markdown inputs with their answers, explanations and proof [in one document](#answers-that-travel), or with `--to json-ld` as Schema.org data. Check the document with `--check-proof` and the same inputs and profiles. |
| `--test-checks` | [Make mistakes](#testing-the-checks) in the rules of Logic Markdown inputs, and list those that no check or expectation notices. |
| `--review-le` | [Review Logical English rules](#1510-reviewing-logical-english-rules) without running them. Warnings on standard error include file and line numbers. |
| `--tabling` | Table recursive backward calls in Logical English, like `tabled(Name, Arity)` in Logic Script. A repeated call waits for the first call's answers. |

Why can't we establish that Sam is over 80? Ask one question in the same
notation as `--goal`.

```sh
eyemind --why-not "age_above('sam', years(80))" examples/age.jsonld
```

```text
No answer for age_above('sam', years(80)).
Trying age_above('sam', years(80)) by clause 3
  Holds: as_of(date(2026, 10, 1))
Trying age_above('sam', years(80), date(2026, 10, 1)) by clause 4
  Holds: is_int(80)
  Holds: ge(80, 0)
  No match: birth_date('sam', Birth)
```

The program has a reference date and accepts the threshold. It lacks
Sam's birth date. Try `'pat_h'` in place of `'sam'` to see a successful
answer, then raise the threshold to 90 to see a comparison fail.

`--why-not` stops at the first answer. If search finishes without one,
it shows up to ten distinct failed paths, the shallowest of that sample
first. A path describes one attempt. A condition that fails there may
succeed on another path. A failed negation means its inner goal succeeded.
Tables and collections appear as single calls. For a missing match, up to
three ordinary forward rules with matching heads show body patterns to
investigate. The command never runs those rules backward. This diagnostic
is separate from proof checking. A reasoning limit still raises an error.

For a Logic Markdown page, `--why-not` takes a question as the page would write it, also with `certain` or `open`,
and with the names in square brackets that the page gives an address. The [answer](#72-a-proof-you-can-read) shows at most three matches for each rule
and about twenty reasons. A rule stops at its first failing condition, so a later condition can fail as well. Conditions about unknown amounts are left
out of the reasons, but a case shows values for the amounts. A page that signs, presents or checks private facts has no such explanation.

#### Testing the checks

`--test-checks` runs a Logic Markdown page again for each mistake it can make on one line under `## Rules`:

- leave out a condition, or a whole rule;
- write `<` for `<=` or the other way round, turn a comparison around, or exchange `=` and `!=`, also in a head about unknown amounts;
- exchange `+` and `-`, `*` and `/`, `floor` and `ceiling`, or `min` and `max`;
- let the first two variables of a relation change places.

It never saves the changed page. A change that leaves no page eyemind can read, such as a variable without a value, is skipped.
The report has up to four lists:

| List | The mistake |
| --- | --- |
| Not noticed | changes an answer, and no check or expectation objects. The line gives the first answer that is added or lost. |
| Noticed | makes a check fail, or else an expectation, a contradiction or an error. |
| No other answer | leaves every answer to the questions the same on these facts. Another fact may show the difference. The case after an answer to `open` is an example, so another case is the same answer. |
| Not finished | needs over 50 times the work of the page and over 200,000 goals, or exceeds a limit you set. |

The page itself must run without a failed check. RDF inputs and profiles apply as in an ordinary run, but messages
cannot be streamed. The exit status is 0, also when mistakes go unnoticed. The option tries only these mistakes and does not change
facts, so a page that notices all of them can still be wrong. Time grows with the number of lines:
most of our examples take about a second, and one with 14 mistakes about unknown colours takes 40.

#### What must change?

Eve meets the income limit for a grant. Why doesn't she qualify? The
[grant policy](https://eyereasoner.github.io/eyemind/examples/grant-policy.jsonld) also checks whether she has
already received one. Ask what would make the rule succeed.

```sh
eyemind --what-must-change "grant('eve')" examples/grant-policy.jsonld
```

```text
Minimum: 1 of 1 candidate edit.
Option 1:
  Remove already_received('eve')
  Goal holds: grant('eve')
```

This tells us which record matters. It gives no reason to believe the
record is wrong. The input files stay untouched.

For Sam, the missing date could take many values. Supply the possibilities
you want to test. Each option below is a candidate addition.

```sh
eyemind --what-must-change "age_above('sam', years(80))" \
  --add-fact "birth_date('sam', date(1944, 8, 21))" \
  --add-fact "birth_date('sam', date(1960, 8, 21))" examples/age.jsonld
```

Only the 1944 date works on its own. eyemind tries single edits first,
then pairs, and so on. It reruns the rules for each combination, discards
runs that halt on a contradiction and shows every successful combination
of the smallest size, with its first answer. An answer in the original
program needs no edits. A reasoning limit stops the search with an error.
`--stats` counts trials separately and totals inferences across runs.

**Choosing candidates.** Supply up to eight distinct edits with
`--add-fact` and `--remove-fact` to define the entire search. Use Logic
Script terms without variables. Removal drops every identical stated fact
from the compiled program. Adding a value leaves any earlier value in
place. To require a replacement, include the absence of the old value
in the goal alongside the desired result.

Without explicit edits, eyemind follows ordinary rule heads to missing
ground premises. For a negated goal it traces the facts supporting the
unwanted conclusion. Several independent ways of deriving it can require
several removals. A known fact can supply values for another premise.
This search considers up to eight edits and reports when it cuts the
search short. It can miss possibilities, especially with arithmetic,
unbound variables or generated rules. The minimum applies only to the
candidates considered. The result is a diagnostic and carries no proof
certificate.

### 15.4 Statistics and limits

| Option | Meaning |
| --- | --- |
| `--stats` | Print reasoning statistics as JSON on standard error. |
| `--max-depth N` | Limit the depth of backward search. |
| `--max-iterations N` | Limit forward rounds per stratum. |
| `--max-inferences N` | Limit the number of goals started. |

See [Resource limits](#1512-resource-limits) for defaults and allowed values.

`--stats` reports three counts.

- `inferences` counts goals started.
- `rounds` counts forward rounds across all strata.
- `derived` counts facts added during reasoning, excluding source facts,
  query answers and `'false'`.

If a run exceeds a reasoning limit, it writes no conclusions to standard
output, even if it already found some answers.

### 15.5 Output and conversion

| Option | Meaning |
| --- | --- |
| `--to FORMAT` | Choose an [output format](#output-formats). |
| `--all` | Include input data alongside conclusions in RDF or N3 output. |
| `--basic-encode` | Convert RDF 1.2 Full to Basic RDF by replacing triple terms with proposition forms. |
| `--basic-decode` | Restore triple terms in a Basic-encoded dataset. |
| `--program` | Print the compiled program in the JavaScript library's notation. |

Both Basic RDF conversions default to `trig`. Choose another RDF
serialization with `--to`.

Use `--program --to ls-jsonld` or `--program --to cbor-ld` to export the
supported clauses as a runnable Logic Script file. For a `.srl` rule set,
`--program --to rq` produces one SPARQL `CONSTRUCT` query per rule.
The exported clauses of a Logic Markdown page do not say that its expectations run last. When
such a page contradicts itself and also has an unmet expectation, the exported file reports the expectation.

To migrate a trusted JavaScript program from 0.10, use that version's
`--program` option with the JSON-LD export format listed by its `--help`.
Save the export as `program.jsonld` and run
`eyemind --prove-and-check program.jsonld` with 1.0. The new proof cites the
clauses of the exported program.

#### Output formats

| Result | Values for `--to` |
| --- | --- |
| RDF | `turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld`, `yaml-ld`, `cbor-ld`, `jelly` |
| Logic Script terms | `eyemind` |
| Answers in the input language | `n3`, `le`, `pl`, `dl`, each for the matching input. Logical English keeps the document's language. |
| SELECT and ASK | `sparql-json`, `sparql-xml`. SELECT also accepts `csv` and `tsv`. |
| Proofs and check reports | `ls-jsonld` for the Logic Script JSON-LD vocabulary or `cbor-ld` for its binary serialization. For Logic Markdown inputs also `md`. |

#### Default output

| Input or operation | Default format |
| --- | --- |
| Logic Script | `json-ld` |
| Logical English, Prolog, Datalog, Logic Markdown, Notation3 | `le`, `pl`, `dl`, `md`, `n3` respectively |
| SELECT and ASK | `sparql-json` |
| SPARQL Update | `trig` |
| SPARQL RL, ODRL, RDF profiles, CONSTRUCT and DESCRIBE | `turtle` |
| Other conclusions and explicit `--goal` answers | `eyemind` |

### 15.6 RDF profiles

| Option | Meaning |
| --- | --- |
| `--odrl` | Validate and evaluate ODRL policies over the RDF inputs. [Chapter 20](#20-odrl-in-detail) explains how it combines with the other profiles. |
| `--owl2rl` | Apply OWL 2 RL rules, including RDFS, and halt on contradictions. |
| `--qudt` | Convert supported QUDT and CDT quantities to SI units and record each value's source. |
| `--skos` | Add positive SKOS Core entailments. |
| `--shacl` | Run SHACL validation and write a standard report. Core, node expressions, SHACL-SPARQL and inference rules compile to Logic Script. |

### 15.7 RDF input and message streams

| Option | Meaning |
| --- | --- |
| `--base IRI` | Resolve relative IRIs against `IRI` in place of each file's location. |
| `--load-document FILE` | Supply a local RDF document under its file IRI for SPARQL Update `LOAD` or `USING`. Repeat for more documents. |
| `--stream-messages` | Run rules, a SPARQL query or a SPARQL Update separately for each RDF message. |
| `--shacl-in FILE` | With a profile and `--stream-messages`, specialize rules before the first message arrives. A closed shape drops triples with unlisted properties. |
| `--shacl-out FILE` | With a profile, keep rules that can produce triples described by the shapes and the rules they depend on. Write only matching triples. |

Node reads logs incrementally from files, standard input or HTTP(S).
With an RDF profile, eyemind processes the background graph once and
specializes the rules for each kind of message, so the work per message
hardly depends on the size of the background. This holds for the profiles
together too; SHACL constraints that count or exclude values look at the
background and the message as a whole. Some messages run all rules over the
background instead: those whose new facts could have any property, such as
one that says two resources are `owl:sameAs`, those that need units the
background lacks, and those checked by shapes that name rules with
`sh:entailment` or read the clock. The answers are the
same; `--stats` shows `specialized` for each message. eyemind trusts the
input shapes supplied with `--shacl-in`. Logical English, Logic Markdown and ODRL read each
message together with the other inputs.

### 15.8 General

| Option | Meaning |
| --- | --- |
| `-v`, `--version` | Print the version. |
| `-h`, `--help` | Print the usage summary. |

The command starts faster from its second run on, because Node.js keeps the
compiled modules of eyemind in a cache in the temporary folder of the
system. The cache holds none of your inputs or answers. Set
`NODE_COMPILE_CACHE` to a folder to keep it elsewhere, or
`NODE_DISABLE_COMPILE_CACHE=1` to do without.

### 15.9 Exit codes

| Exit code | Meaning |
| --- | --- |
| 0 | Success, including a proof that checks. |
| 1 | An error, printed on standard error as `eyemind: message`. |
| 2 | A proof that does not check. Standard output holds the check report. |
| 65 | The run concluded `'false'`, for instance through a `contradiction`, and stopped. |

A completed SHACL validation exits 0, including a report with
`sh:conforms false`. An OWL 2 RL contradiction concludes `'false'` and
exits 65.

### 15.10 Reviewing Logical English rules

Run `eyemind --review-le program.le` to review the rules before you
evaluate them. The review looks for these patterns in English rules:

| Wording or rule structure | What to check |
| --- | --- |
| `a method` and `another method`, `an other method`, `a different method`, `a distinct method` or `a second method` | Both variables can take the same value. If they must differ, add an explicit inequality after both have been introduced. An inequality directly in the rule's main conjunction silences the warning. |
| A conclusion variable absent from every condition | Check that the conclusion uses the intended variable. If the rule should determine the variable's value, mention it in a condition. |
| A conclusion variable absent from a branch of `or` | Check whether each alternative should constrain that variable. A condition shared by all branches can supply the missing reference. |
| A repeated introduction such as `a person` followed by `a person` | Both phrases refer to the same variable. Write `the person` if you mean the same value, or give the second variable a different name. |
| A phrase such as `the custmoer` close to the spelling of an earlier variable | A phrase that does not refer to a variable is read as a name. The review suggests a correction when it finds exactly one close match. |
| `and` and `or` mixed at the same indentation | The connectives at that level combine from left to right. Use indentation or an explicit group to show which conditions belong together. |
| The same variable occurs only in separate negated conditions | Each negation looks for any matching value on its own. To test one shared value, introduce the variable in a positive condition. |

These warnings look only at the rule as written. Other conditions may
already make two variables distinct, and a variable that appears in a
condition is not necessarily determined by it. The review checks these
patterns; it cannot judge what the author intended.

The command exits successfully whenever the program compiles, even if it
prints warnings. It does not evaluate queries or write answers.

### 15.11 JSON check reports

With `--json`, the checking modes write a JSON object with these fields:
`valid`, a boolean; `claims` and `steps`, how many of each were read;
`answers`, the canonical texts of the claims, including unverified claims
when `valid` is false; `halted`, whether the claims contain `'false'`; and
`failures`, a list of `{detail, subject?}` objects, where `subject` is the
canonical text of the term concerned. When the program can derive a
contradiction and a valid proof contains none, a `note` says that the check
does not show whether there is one: only a run of the program does. Variables keep the names that the
proof document gives them. With `--to ls-jsonld` instead, the same fields form a
JSON-LD check report of type `CheckReport`, with its EARL `outcome`.

### 15.12 Resource limits

| Limit | Logic Script | Compiled inputs, including Logical English |
| --- | --- | --- |
| Backward depth (`--max-depth`) | 1,000,000 | 1,000,000 |
| Forward rounds per stratum (`--max-iterations`) | 1,000 | 100,000 |
| Goals started (`--max-inferences`) | 1,000,000 | 1,000,000,000 |

To override a default, give the option a positive integer no greater than
9,007,199,254,740,991.

Arithmetic also limits how large integers can grow. `pow(A, B)`, with an
integer `B > 0` and `abs(A) > 1`, raises an error when `B` times the bit
length of `A` exceeds 2^26, and the left shift `shl(A, B)` raises an error
when `B` exceeds 2^26. These limits keep the process from allocating huge
amounts of memory.

Brackets, lists and other parts of an input can nest thousands of levels
deep. When the reasoner gives variables fresh names or substitutes their
values in a long list, it keeps track of its place on an explicit stack.
Other stages can still reach the stack limit of Node.js or the browser.
An input that exceeds that limit is refused with an error that names it.
YAML-LD collections nest at most 1,000 deep.

Building a proof's call tables is limited too. For each question, it may
use at most the smaller of the run's inference limit and 500,000 calls
plus answers, and at most 8,388,608 UTF-16 code units of answer text.
Completing a tabled call that the run itself did not finish may cost as
many extra inferences as the run used, at least 10,000 and at most that
limit. If the certificate needs more evidence than these limits allow,
`--proof` reports an error; a plain run can still give the answers.

### 15.13 Unused clauses

A clause is unused when no recorded derivation cites it. For clauses that
a negation or collection can reach, eyemind leaves out each one in turn
and checks that the run still succeeds with the same conclusions and the
same exit code. Leaving a clause out keeps the numbering of the other
clauses, and therefore also their Skolem witnesses.

The report lists each unused clause, in source order, as
`unused(line(L), Display)`. In a Logic Script file, `L` is the number of the
statement that states the clause, or of the rule that generated it, counted
from 1. A program that has both RDF patterns and a `FactsFrom` statement
numbers its compiled clauses instead. In a program stated in JavaScript it
is the line of that statement. `Display` shows the clause as it appears in a
proof. The command exits with code 0 even when the program concludes
`'false'`.

The report describes one run and the derivations it recorded. If a
conclusion has two derivations, removing either one may do no harm, while
removing both can change the answer.
[Try it with a proof](#35-checking-the-translation) ·
[Clause displays](https://eyereasoner.github.io/eyemind/LS-SPEC#102-steps)

![Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.](assets/book/javascript/01-library.svg)

<p aria-hidden="true"><em>Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.</em></p>

## 16. JavaScript library

Install the package with `npm install eyemind`. This example asks who is
mortal. The first two calls to `console.log` show the answers and the
values of the variables. The last prints `true` if the proof checks.

```js
import { checkProof, loadText, run } from 'eyemind';

const socrates = loadText(`
fact(human('socrates'))
implies(human(X), mortal(X))
`);
const goals = ['mortal(X)'];
const result = run(socrates, { goals, proof: true });
console.log(result.answers);
console.log(result.bindings);
console.log(checkProof(socrates, result.proof, { goals }).valid);
```

### 16.1 Reading a result

Pass `goal` for one question or `goals` for several to `run(program, options)`.
Set `proof: true` to request a proof. The options `maxDepth`,
`maxIterations` and `maxInferences` set [resource limits](#1512-resource-limits).
Exceeding a limit throws an `EyemindError`.

| What you need | Fields on the result |
| --- | --- |
| Answer terms | `conclusions` |
| Answers and variable values as text | `answers`, `bindings` |
| Facts derived during reasoning | `inferred` |
| Output as the command would print it | `stdout` |
| Proof and check report | `proof`, `proofReport` |
| Statistics and exit status | `stats`, `haltCode` |

### 16.2 Loading a program

Use `loadInputs` from `eyemind/formats` for Logic Script files. For trusted
JavaScript sources, use `loadSources([[text, filename], ...], io)`. Pass
`nodeIO` from `eyemind/node` to let `facts_from(path)` read files.

Use `readTerm` for one term, `readTerms` for several and `write` to turn a
term back into canonical text.

To try several batches of facts against the same rules, call
`program.withFacts(facts)` on the original program for each batch.
It returns a program with the new facts in the order supplied. Each
fact must be a term without variables. The programs share their rules,
and each batch gets its own copy of the clause list for each relation
it extends. For example, the second run below starts with Socrates alone.

```js
import { loadText, readTerm, run } from 'eyemind';

const base = loadText("fact(human('socrates')); implies(human(X), mortal(X))");
const extended = base.withFacts([readTerm("human('plato')")]);
console.log(run(extended).answers); // ["mortal('socrates')", "mortal('plato')"]
console.log(run(base).answers);     // ["mortal('socrates')"]
```

For [selective disclosure](#37-proofs-that-keep-secrets), `loadInputs` returns
the LS program and its compiled request. Use `loaded.request.output()` for
`Issue` or `Present` and `loaded.request.verify(presentationText)` for
`Verify`. The latter returns `{ valid, text }`. For a program built in
JavaScript, `credentialRequest(program, fields, credentials)` from
`eyemind` supplies the same operations. Pass the statement's `@type` and
options in `fields`. Supply the goal as a single `query` in the program
and any credentials as `[text, filename]` pairs.

### 16.3 Checking and exchanging proofs

| Task | Function |
| --- | --- |
| Check a proof against the original questions | `checkProof(program, document, { goals })` |
| Format the check report | `checkReport(report)` |
| Write a proof as JSON-LD | `proofToLsJson(document, prefixes)` |
| Recognize a JSON-LD proof | `isLsJsonProof(text)` |
| Write a Logic Markdown proof as Logic Markdown | `proofToMd(loaded, proof)` |
| Read that proof back for `checkProof` | `mdToProof(loaded, text)` |
| Write questions, answers and a checked proof as Logic Markdown | `writeQa(loaded, proof, inputs)`, with the inputs as `[text, name]` pairs; `{ format: 'json-ld' }` as last argument gives Schema.org data |
| Read the LS proof from either form | `qaToProof(loaded, readQa(text))` |
| Recover proof text from JSON-LD | `lsJsonToProof(text)` |
| Write the check report as JSON-LD | `reportToLsJson(report, prefixes)` |

### 16.4 Logical English, Prolog, Datalog and Logic Markdown

These compilers return a Logic Script `program` and its standalone
JavaScript `text`. Run the program and pass the result and the compiled
document to the matching writer.

| Language | Compile | Write answers |
| --- | --- | --- |
| Logical English | `compileLe([[text, filename], ...], io)` | `writeLe(result, loaded)` |
| Logic Markdown | `compileMd([[text, filename], ...], data)` | `writeMd(result, loaded)` |
| Datalog | `compileDl([[text, filename], ...])` | `writeDl(result, loaded)` |
| Prolog | `compilePl([[text, filename], ...])` | `writePl(result, loaded)` |

For Logical English, `explainLe(loaded, proof)` checks the proof and
explains the answers in the document's language. For Logic Markdown,
`explainMd(loaded, proof)` returns Markdown with the answers and their evidence, and the reasons for questions without an answer. For a page compiled with a goal, as in `compileMd(inputs, [], null, 'discount(Bob)')`, `whyNotMd(loaded).stdout` returns the reasons why that goal does not hold.
Its optional `data` lists RDF inputs as `{ name, quads }`, with quads as `parseRdf` returns them.
`loadInputs` reads the files of a page and its data in one call.

### 16.5 Updating a dataset

`sparqlUpdate(request, { quads, namedGraphs, load })` applies a SPARQL
Update request to a dataset. It calls `load` to resolve documents named
by the request.

## 17. Format and profile APIs

Further entry points of the package give access to the formats and
profiles:

| Import | Gives |
| --- | --- |
| `eyemind/rdf` | `parseRdf(text, { format, base })` and `writeRdf(quads, { format, prefixes })`, RDF to and from eyemind terms; `basicEncode(quads)` and `basicDecode(quads)`, RDF 1.2 Full and Basic interoperability; `jsonLdExpand`, `jsonLdCompact`, `jsonLdFlatten` and `jsonLdFrame`, the forms of a JSON-LD document; `encodeCborLd(document, options)` and `decodeCborLd(bytes, options)` convert between JSON-LD and CBOR-LD |
| `eyemind/messages` | `parseRdfMessages(text)`, `RdfMessageReader` and `writeRdfMessages(messages)`, for RDF Message logs |
| `eyemind/formats` | `loadInputs(inputs, io, options)` and `loadMessageReasoner(inputs, io, options)`, the command line's loading of `[text, name]` inputs with the options of the RDF profiles, such as `{ qudt: true, shaclIn, shaclOut }` |
| `eyemind/cli` | `main(argv, io)`, the command line itself, with `io` as in `eyemind/node` |
| `eyemind/qudt` | `unitConversion(from, to)` and `quantityKinds(unit)`, from the QUDT catalog of `--qudt` |
| `eyemind/shacl` | `shaclRules(quads, shapes)`, the triples SHACL inference rules infer, and `shaclOrder(shapes, { context, nodeShape, propertyShape, role })`, a SHACL UI ordering: `'presentation'`, `'role'` or `'columns'` |
| `eyemind/entailment` | `rdfEntails(premise, conclusion, { regime, datatypes })`, whether one graph entails another under `'simple'`, `'RDF'` or `'RDFS'` entailment with the recognized datatypes, as `{ entailed, inconsistent }` |
| `eyemind/rdfc` | `canonicalize(quads, { hash })`, RDF Dataset Canonicalization (RDFC-1.0) with SHA-256 or SHA-384: the canonical N-Quads and the identifiers issued |
| `eyemind/sparql` | `loadSparql(text, { data, base, load })`, a SPARQL query compiled over RDF quads with its `nativeProgram`; `sparqlResult(loaded.query, run(loaded.nativeProgram))` gives its rows, boolean or triples, and `writeSparql(loaded.query, result, { format })` its results |

To run Logic Script, pass the `.jsonld` sources and their RDF data to
`loadInputs`, run `loaded.program`, and serialize the resulting dataset
with `writeConclusions(loaded, result, { format: 'json-ld' })` from
`eyemind/formats`. `loaded.text` holds the generated Logic Script.
[Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#15-json-ld-notation)

`unitConversion` takes two QUDT unit IRIs and returns `{ scale, offset,
dimensionVector, sharedQuantityKinds }`: a value in the second unit equals
the value in the first unit times `scale`, plus `offset`. It returns
`null` when either unit is unknown or the dimensions differ. An empty
`sharedQuantityKinds` marks a conversion between different quantity kinds,
such as from irradiance to radiance, which a caller may want to refuse.

## 18. RDF formats

Each RDF quad becomes an `rdf(Subject, Predicate, Object, Graph)` fact.
Choose the input by its extension and the output with `--to`.

| RDF syntax | File extension | Output format |
| --- | --- | --- |
| Turtle | `.ttl` | `turtle` |
| TriG | `.trig` | `trig` |
| N-Triples | `.nt` | `n-triples` |
| N-Quads | `.nq` | `n-quads` |
| RDF/XML | `.rdf` | `rdf-xml` |
| [JSON-LD](#182-json-ld) | `.jsonld` | `json-ld` |
| [YAML-LD](#185-yaml-ld) | `.yamlld` | `yaml-ld` |
| [CBOR-LD](#186-cbor-ld) | `.cborld`, `.cbor` | `cbor-ld` |
| [Jelly](#181-jelly) | `.jelly` | `jelly` |

**Named graphs** need a dataset format such as TriG or N-Quads.
Turtle, N-Triples and RDF/XML reject them. For **triple terms** in
JSON-LD, use [Basic encoding](#183-rdf-12-full-and-basic) first.

### 18.1 Jelly

[Jelly](https://w3id.org/jelly/) is a binary format based on Protocol
Buffers, which eyemind reads and writes without any library. It reads
Jelly-RDF 1.2, which uses a column layout, as well as Jelly-RDF 1.0 and
1.1, which use a row layout, and it writes Jelly-RDF 1.2.

### 18.2 JSON-LD

JSON-LD follows the JSON-LD 1.2 draft of the Processing Algorithms and
API, in the processing mode `json-ld-1.2`. The `parseRdf` function of
`eyemind/rdf` can also use the modes `json-ld-1.1` and `json-ld-1.0`, and
accepts the options `expandContext`, `rdfDirection` and
`produceGeneralizedRdf`. A JSON-LD context that is not in the document
itself is read from its file, or fetched in the same way as Notation3
documents. In anticipation of [JSON-LD 1.2's native direction mapping](https://github.com/w3c/json-ld-syntax/issues/488),
the 1.2 mode maps `@language` and `@direction` directly to an RDF 1.2
directional language string (`rdf:dirLangString`). A direction without a
language uses the tag `und` (undetermined language) in eyemind. The 1.1 mode
discards the direction by default. The `rdfDirection` option
can select `rdf-1.2`, `i18n-datatype`, `compound-literal` or `null` explicitly.
`writeRdf` writes expanded JSON-LD, including `@direction` for native
directional language strings, and accepts the options `useNativeTypes`,
`useRdfType` and `rdfDirection`.

The library also gives a JSON-LD document's other forms:
`jsonLdExpand(input, options)`, `jsonLdCompact(input, context, options)`,
`jsonLdFlatten(input, context, options)` and
`jsonLdFrame(input, frame, options)`, which follow the JSON-LD 1.1 API and
[JSON-LD 1.1 Framing](https://www.w3.org/TR/json-ld11-framing/). Every
`npm test` runs the W3C JSON-LD API and framing tests against them, and a
wrong result fails it.

### 18.3 RDF 1.2 Full and Basic

Triple terms can travel through JSON-LD, YAML-LD and CBOR-LD using the
reversible transformation of the [RDF 1.2 Interoperability draft](https://www.w3.org/TR/rdf12-interop/).
`--basic-encode` converts each graph of a dataset to Basic RDF. Each distinct
triple term receives a fresh blank node of type `rdf:PropositionForm`, with
its subject, predicate and object given by `rdf:propositionFormSubject`,
`rdf:propositionFormPredicate` and `rdf:propositionFormObject`. Nested triple
terms are encoded too. `--basic-decode` restores them, including the
distinction between an asserted triple and a triple term.

```sh
eyemind --basic-encode --to json-ld graph.trig > graph.jsonld
eyemind --basic-decode --to trig graph.jsonld > restored.trig
```

Use `yaml-ld` or `cbor-ld` in the same way, with `.yamlld` or `.cborld`
files. Both operations convert the entire RDF dataset, with TriG on
standard input, and can write any of the RDF output formats that represent
the result. The library functions `basicEncode(quads)` and `basicDecode(quads)`
perform the same transformations over quads. The encoding is reversible
and idempotent. Entailment over the encoded dataset can differ from entailment
over its original Full form, so decode it before reasoning with triple terms.
eyemind rejects ambiguous or cyclic proposition forms and graphs mixing
native triple terms with blank nodes of type `rdf:PropositionForm`.

### 18.4 RDF terms in Logic Script

Inside eyemind, RDF terms look like this:

| RDF | eyemind term |
| --- | --- |
| IRI | `iri('https://example.org/bob')` |
| Blank node | `bnode(Scope, Label)`, where the scope names the file |
| `xsd:integer` with a canonical lexical form | an integer, `42`, exact at any size |
| Other literal | `literal('1.50', datatype(Iri))` or `literal('chat', lang('fr'))`, optionally with a base direction |
| Triple term | `triple(S, P, O)` |
| Default graph, named graph | `'default_graph'`, `iri(Name)` |

### 18.5 YAML-LD

eyemind reads `.yamlld` files, served as `application/ld+yaml` from a URL,
following the [YAML-LD 1.0 Working
Draft](https://www.w3.org/TR/yaml-ld-10/). Each UTF-8 YAML 1.2 document
becomes the JSON-LD document it represents, so a `.yamlld` file is RDF data
or, with type `Program`, a Logic Script file, and it can carry `#` comments.
Plain scalars take the types of the YAML Core Schema, and integers keep all
their digits. The reader rejects a tag outside the Core Schema, an infinite
or NaN number, a mapping key that is not a string, an alias that would make
a cycle, or aliases that expand past a million nodes per document.

A stream of several documents is read as an RDF Message Log, one message per
document, as the RDF Messages Community Group's [YAML-LD
serialization](https://w3c-cg.github.io/rsp/spec/serializations/yaml-ld)
defines it, also served as `application/rdfm+yaml`. YAML-LD 1.0 itself
refuses such a stream, and the two drafts have yet to agree. `--to yaml-ld`
writes the JSON-LD that `--to json-ld` writes as one YAML document, opened
by `---`, and with `--stream-messages` one document per message, which
together form such a log.

An `.html` page, or a URL served as `text/html`, is RDF data too: the
JSON-LD and YAML-LD of all its `<script>` elements of type
`application/ld+json` or `application/ld+yaml`, each read as written,
whitespace included, against the base its `<base>` element sets, as JSON-LD
1.1 and YAML-LD 1.0 embed them; a fragment selects the script with that id.

A full `npm test` scores YAML-LD against the W3C suite. The
[test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) gives the result for the recorded run.

### 18.6 CBOR-LD

CBOR-LD is the binary serialization of JSON-LD defined by the
[CBOR-LD 1.0 Working Draft of 27 July 2026](https://www.w3.org/TR/2026/WD-cbor-ld-10-20260727/).
eyemind reads `.cborld` and `.cbor` files and URLs served as `application/cbor`
with CBOR tag 51997, and writes them with `--to cbor-ld`. It supports registry
entries 0 (uncompressed) and 1 (the default semantic compression), including
context term IDs and the URL, date, datetime and multibase codecs.

The writer uses entry 1. The library's
`encodeCborLd(document, { registryEntryId: 0 })` selects entry 0.
`decodeCborLd(bytes, { loadDocument })` reads either entry; external
contexts use a caller-supplied loader, as JSON-LD does. Other registry
entries require their own compression tables.

CBOR-LD encodes both RDF data and Logic Script files. A compiled program,
proof or check report can also be written with `--to cbor-ld` in the
corresponding command mode. For example,
`eyemind --program --to cbor-ld examples/socrates.jsonld > socrates.cborld`
writes a program as CBOR-LD. `npm test` checks the binary codec, interchange
vectors from the reference implementation and the reasoning and proof
workflows.

### 18.7 RDF message logs

RDF Message logs can be written in Turtle, TriG, N-Triples, N-Quads,
RDF/XML, NDJSON-LD, Jelly or YAML-LD. With `--stream-messages`, eyemind
reasons over each message as it arrives, together with the background graph.
Notation3 rules run over the same data. [RDF Messages and
streaming](#13-messages-that-keep-coming) · [Notation3 rules](#101-notation3)

## 19. RDF profiles in detail

[OWL 2 RL](#191-owl-2-rl-and-contradictions) · [QUDT](#192-qudt-unit-conversion) ·
[SKOS](#193-skos-entailment) · [SHACL](#194-shacl-validation) · [ODRL](#20-odrl-in-detail)

### 19.1 OWL 2 RL and contradictions

`--owl2rl` adds the RDFS and [OWL 2
RL](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs)
rules, including the datatype map of the profile's table 8. That covers
equality and difference of values, membership across lexical forms, and
ill-typed literals, for the XSD numeric, string, temporal and binary types
as well as `rdf:PlainLiteral` and `rdf:XMLLiteral`. XML literals are checked
for well-formed content and namespaces, and compared by their lexical forms.

Each OWL 2 RL rule with a false conclusion is a Logic Script contradiction.
A firing of one halts the run with exit 65 and a diagnostic on standard
error. There is no completed RDF result or SPARQL answer for a halted run.
`--to eyemind` writes its derived facts ending in `'false'`, and `--proof`
writes their proof. In a message stream a contradiction stops processing at
that message. Output contracts retain the rules needed to detect
contradictions.

The profile leaves out some OWL terms, so no rule reads them. When the
data uses one, a warning on standard error names it, and the run goes on
without its meaning:

- `owl:cardinality`, `owl:minCardinality`, `owl:qualifiedCardinality` and
  `owl:minQualifiedCardinality`;
- `owl:maxCardinality` and `owl:maxQualifiedCardinality` with a value other
  than 0 or 1;
- `owl:hasSelf`, `owl:disjointUnionOf`, `owl:onProperties`,
  `owl:onDatatype`, `owl:withRestrictions` and `owl:datatypeComplementOf`;
- `owl:bottomObjectProperty` and `owl:bottomDataProperty`.

To check such constraints on the data as given, state them in SHACL.
`owl:imports` loads nothing: give the imported ontologies as inputs too.

eyemind passes all 273 cases of the
[MobiBench](https://github.com/william-vw/mobibench) OWL 2 RL suite.

### 19.2 QUDT unit conversion

`--qudt` converts QUDT quantity values and CDT literals to SI units,
using an offline catalog adapted from [QUDT.org](https://qudt.org/) (CC
BY 4.0): `"36 km/h"^^cdt:speed` becomes `"10.0 m/s"^^cdt:speed`.

You can define a local unit in four ways.

| Method | Properties |
| --- | --- |
| Give the conversion directly | `qudt:conversionMultiplier` and `qudt:hasDimensionVector` |
| Combine QUDT units | `qudt:hasFactorUnit` and an optional `qudt:factorUnitScalar` |
| Apply a prefix | `qudt:prefix` and `qudt:scalingOf` |
| Identify a matching QUDT unit | `owl:sameAs` or `skos:exactMatch` in either direction, or `qconv:alignedQudtUnit` from the local unit to the QUDT unit |

A local `qudt:symbol` or `qudt:ucumCode` then names the unit in a CDT literal.
All other QUDT units with a fixed conversion, such as `unit:W-PER-M2`,
come from the offline catalog, which `tools/qudt-catalog.js` generates
from a QUDT release; a CDT literal can also name them by their UCUM
code.

A unit whose dimension has no CDT datatype is normalized, as a
`cdt:ucum` literal, to a coherent SI unit from the catalog. That unit is
chosen from the unit alone, so separate runs agree: first a unit that
shares a quantity kind with it (QUDT's own, or one the input states with
`qudt:hasQuantityKind`), then one made of SI base units, then the one
with the fewest UCUM factors. So kW/m² always becomes W/m², and a
radiance stays W/(m²·sr).

A property can choose a different target with `qconv:normalizationProfile`,
whose profile supplies `qconv:targetUnit`, `qconv:targetUcumCode` and
`qconv:datatype`. `qconv:unresolvedUnit` reports quantity values whose units
have no usable conversion, including composed units whose multipliers are
zero or overflow binary64 floating point.

### 19.3 SKOS entailment

`--skos` adds the positive [SKOS
Core](https://www.w3.org/TR/skos-reference/) entailments. It does not check
the SKOS integrity conditions and does not support SKOS-XL.

### 19.4 SHACL validation

`--shacl` compiles shapes to Logic Script and writes a standard
`sh:ValidationReport`. A shapes graph can use three kinds of checks.

- **SHACL Core** includes list, reifier and targeting constraints and
  `sh:condition`.
- **Node expressions** can use `sparql:` functions and custom functions.
- **SHACL-SPARQL** supports `sh:sparql` constraints, constraint components
  with ASK and SELECT validators, select and SPARQL expressions, and
  calls from SPARQL to functions declared in the shapes graph.

The SPARQL compiler turns each query into goals over the working graph. A
pre-bound variable such as `$this` is replaced by its value in every group
of the query, subqueries included. A query that uses `MINUS`, uses `VALUES`
or `AS` for a pre-bound variable, or uses `SERVICE` is rejected, and a
solution that binds `?failure` to true concludes `'false'` and stops
validation without a report, with exit code 65 and a diagnostic on standard
error.

When the shapes graph names `sh:RulesEntailment` or a rule set as its
`sh:entailment`, the SHACL inference rules run first, and the data
together with the inferred triples is validated. The rules are SPARQL
rules, SPARQL rule templates and triple rules, applied by layer, order
and run-once rule, with expected predicates, temporary triples, and the
base graph available as the named graph `urn:graph:base`. Each group of
rules with the same order is one Logic Script run over the graph as it
stands when the group starts.

All 609 cases of the W3C SHACL 1.2 suite pass: Core, node expressions,
SHACL-SPARQL, inference rules and UI ordering. Recursive shapes are not
supported.

## 20. ODRL in detail

`--odrl` evaluates a snapshot of ODRL policies, candidate requests and the
state of the world they are made in. An `eval:Evaluation` resource selects
them, from one Turtle file or from the union of several RDF inputs.

The report lists conflicts between permissions and prohibitions. Each
request gets one decision — `Allowed`, `Prohibited`, `NotApplicable` or
`Undetermined`.

Each rule has one assignee, one action and one target. Constraints compare
properties of the state with plain values or with DPV categories, and can be
combined with `odrl:and`, `odrl:or` or `odrl:xone`. A permission can require
duties, and each request carries the evidence that its duties are fulfilled.

A category constraint uses `odrl:isA` or `eval:withinCategory`, on
`odrl:purpose`, `dpv:hasPurpose`, `dpv:hasData` or `dpv:hasPersonalData`.

A state can leave a value open, as in
`odrl:purpose [ eval:oneOf ( dpv:AcademicResearch dpv:CommercialResearch ) ]`.
The property then has exactly one of these values, and the request is decided
once for every combination of the open values that a constraint reads.
A decision, applicable rule or conflict is reported for the request when it
holds in every case. When the decisions differ, the request is `Undetermined`,
and each `eval:openCase` gives the values of one case with its decision and
rules. A request can have at most 64 cases. A conflict that makes a policy void in
one case leaves every request of the snapshot undetermined.
[An unclear purpose](https://eyereasoner.github.io/eyemind/examples/deck/unclear-purpose-odrl) shows both outcomes.

With `--stream-messages`, each RDF Message of a log, such as a Jelly stream,
is combined with the other inputs into a snapshot of its own and gets its
own report. The policies can then live in a background file, and each
message can hold one request with its evaluation and state of the world, as
in the [research
requests](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl)
deck.

`--odrl` combines with `--owl2rl`, `--skos`, `--qudt` and `--shacl`, but
then not with `--stream-messages`, `--shacl-in` or `--shacl-out`. The
snapshot then reads the given triples together with what the profiles
entail about each request's state, such as an observation derived through
a property chain, and the SKOS links they entail between categories, such
as a `skos:broadMatch` to DPV. Other entailments, such as an
`rdfs:Resource` type for every node, stay out of the snapshot, because its
validation would reject them. The output is the ODRL report followed by
the profiles' own reports, such as a SHACL validation report.

## 21. Troubleshooting

If a run succeeds but an answer is missing, try
[`--why-not`](#153-questions-and-explanations) with the goal you expected to
hold. If the run stops with an error, look for its wording below.

| What you see | What to do |
| --- | --- |
| `operators do not apply to terms` | Write `add(X, 1)` or `gt(X, 1)` instead of `X + 1` or `X > 1`, and an array `[g1, g2]` for a conjunction. |
| `true is not a term` | JavaScript evaluated `1 < 2` itself before eyemind saw it. Write `lt(1, 2)` instead. |
| `fcat(...) on its own states nothing` | A misspelt statement states nothing. Wrap the term in `fact(...)`, or fix the spelling. |
| `negation requires a goal whose variables are bound` | No goal in the rule's body gives the negated variable a value. Bind it in another goal, or write `_` for any value. |
| `unstratified negation or collection dependency` | A negation or collection depends on its own conclusion. [Chapter 2](#2-what-is-not-there) explains why a negation must wait until what it inspects is complete. |
| `exceeded max_depth` or another bound | A backward rule that calls itself first can exhaust the depth limit. Use a forward rule, `tabled(Name, Arity)` in Logic Script, `--tabling` for Logical English or `:- table name/arity.` in Prolog. A run that would otherwise finish may simply need a higher limit. |
| `the called variable p must be bound` | In goal text, a bare name is read as a variable. Write `p()` or `'p'` instead. |
| `this is a proof document, not a program` | A proof was given as a program. Check it with `--check-proof PROOF PROGRAM` instead. |

## 22. Testing and releasing

![Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.](assets/book/development/01-tests.svg)

<p aria-hidden="true"><em>Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.</em></p>

### 22.1 Run the tests

`npm test` runs the unit, example, conformance, command-line and
playground tests, together with the upstream test suites. The browser
tests need Chrome; set `CHROME` to its executable if it is not found. On a
machine with little memory, cap the full run:

```sh
systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test
```

The unit tests and examples are divided over two processes, and the
playground tests run in a small third one, while the other suites run. Set `EYEMIND_TEST_PROCESSES=1` to
use one process and less memory.

| Command | What runs |
| --- | --- |
| `npm test` | All project sections and upstream suites |
| `npm test -- playground` | Only the playground tests in Chrome |
| `npm test -- unit playground` | Only unit and playground tests |
| `npm test -- -k skolem` | Project tests whose labels contain `skolem` |
| `npm test -- w3c` | Only the upstream suites |
| `npm test -- playground w3c` | Playground tests and the upstream suites |

Combine section names to select more than one. The `-k` filter applies
to project tests. An explicit `w3c` always runs the upstream suites in
full, even with a filter. Unit tests and MobiBench use cached inputs
even when the upstream suites are omitted.

`EYEMIND_PROPERTY_SCALE=20 npm test -- -k properties` generates more
cases for the property tests. To try forged versions of
every eligible saved proof, run `EYEMIND_PROOF_FORGERIES_ALL=1 npm test --
unit -k 'a forged proof of examples'`. `node test/browser.mjs` also runs
the extended browser workflows, and a `-k` filter can select one of them
through `npm test`.

The example tests compare each example's saved conclusions and proof, and
check every saved proof. Bundled proofs and check reports are saved as
JSON-LD documents, and as Logic Markdown for the Logic Markdown examples.
After an intentional change to an example, regenerate its files with
`node tools/update-examples.js [NAME ...]` and review the differences.

### 22.2 Upstream suites and benchmarks

`npm run sync` refreshes the upstream test suites in `.cache/`, the QUDT
catalog and the benchmark inputs, and records their revisions in
`test/upstream.json`. GitHub Actions keeps the `.cache/` suites between
runs, keyed on that file, so CI fetches them again only after a sync has
changed it, at the revisions it records. Only a full run writes
`REPORT.md`. A full run or a run that names `w3c` refreshes the W3C EARL
reports. The SPARQL RL runner checks syntax, well-formedness and
stratification at the stage named by each test. It runs evaluation
through the command-line entry point and compares RDF graphs up to
blank-node renaming. CI runs `npm test` on the latest stable Node.js
release and the one before it. With `EYEMIND_CLI_ALL=1` on the latest
release, every command-line case runs in a separate process. The Logic
Script specification suite uses the library's JavaScript program reader.
`npm run bench` runs the RDF reasoning and Jelly codec benchmarks.
[Upstream test
inputs](https://github.com/eyereasoner/eyemind/blob/main/test/UPSTREAM.md)
· [Test
report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Benchmarks](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md)

Each language's conformance suite accepts `--command`, so it can test
another implementation as well.
[Logic Script](https://eyereasoner.github.io/eyemind/ls-conformance/) ·
[Logical English](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Prolog](https://eyereasoner.github.io/eyemind/pl-conformance/) ·
[Datalog](https://eyereasoner.github.io/eyemind/dl-conformance/) ·
[Logic Markdown](https://eyereasoner.github.io/eyemind/md-conformance/) ·
[Notation3](https://eyereasoner.github.io/eyemind/n3-conformance/)

### 22.3 Publish a release

From a clean checkout, run `./release patch "Describe the changes"`. The
script switches to `main` and updates it, runs the tests, checks their
time, bumps the version, refreshes the reports for the release, and pushes the release
commit together with its annotated tag. GitHub workflows then publish the
site, the GitHub release and the npm package. Before publishing, the npm
workflow installs the packed package and runs an example from it, because
the release script and CI test the commit rather than the package. Use
`node tools/submit-reports.js --dry-run` to inspect the EARL submissions
before opening the pull requests at the W3C.

A release stops when its tests take over 25% longer than the median of the
last five releases. Since a busy machine also slows them, the script first
runs them once more. After adding many tests, `EYEMIND_RELEASE_SECONDS=400`
sets the seconds allowed.
[EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md)

Branch protection on `main` requires the CI checks `Node.js latest` and
`Node.js previous`, for the latest stable Node.js release and the one
before it, to pass on a pull request that is up to date with `main` before
it can merge. It also blocks force pushes to `main` and deleting it.
The rules do not bind repository administrators, so the maintainer's
release script still pushes the release commit and tag directly.

To publish an existing tag, run the **Publish to npm** workflow manually
with that tag, and select **Verify the package without publishing** for a
dry run.
[npm publishing workflow](https://github.com/eyereasoner/eyemind/blob/main/.github/workflows/publish-npm.yml)

## 23. How eyemind is developed

![A small robot holds out a change with a few edited lines and says: this should work. Checker says: show me the tests. Quill, at the end of the row, says: and I decide.](assets/book/development/02-propose.svg)

<p aria-hidden="true"><em>A small robot holds out a change with a few edited lines and says: this should work. Checker says: show me the tests. Quill, at the end of the row, says: and I decide.</em></p>

eyemind has one maintainer, who works with agentic coding tools. Such a tool
reads files and logs, edits code, runs the tests and looks at the results,
in a loop inside the repository. Without an agent doing much of the reading,
writing and checking, the languages, the reasoner, the proof checker and the
playground would have been far beyond one person's time.

An agent can state a guess in the same tone as a fact. It also tends to fix
one problem after another without asking whether the setup itself is the
problem. So the work is divided as it is between Mind and Checker: one side
proposes, and something else checks.

- **The specification comes first.** The conformance suites are written from
  it, never from eyemind's own output. The W3C and other upstream test suites
  decide what is correct for RDF, SPARQL and SHACL, and the published Logical
  English examples decide it for Logical English.
- **The proof checker never calls the engine.** A forged proof fails, as
  [chapter 3](#3-proofs-you-can-check) explains, whoever wrote the code that
  produced it.
- **Every change is compared.** Saved example outputs are regenerated and
  reviewed, and each release runs the full test suite first, as described
  under [Testing and releasing](#22-testing-and-releasing).
- **The maintainer decides.** The agent reports what it found and proposes a
  change. Publishing, and anything else that is hard to undo, waits for
  approval. Which languages to read and what is worth its upkeep are choices
  about the direction of the project, and they stay with a person.

An agent knows only what it can read. The file
[AGENTS.md](https://github.com/eyereasoner/eyemind/blob/main/AGENTS.md)
therefore records the conventions, the constraints and the reasons behind
earlier decisions. It helps every new contributor in the same way.
