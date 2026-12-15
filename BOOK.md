# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> The Art of eyemind

```text
Title:      The Art of eyemind: Rules, Answers and Proofs Anyone Can Check
Version:    eyemind 0.10.10
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

![Quill, Mind and Checker stand side by side. Quill says: I write the rules. Mind says: I find the answers. Checker says: and I check every one.](assets/book/cast/01-cast.svg)

<p aria-hidden="true"><em>Quill, Mind and Checker stand side by side. Quill says: I write the rules. Mind says: I find the answers. Checker says: and I check every one.</em></p>

eyemind can give you an answer with a proof. The proof is a document
someone else can check against the same rules and input, independently
of the machine that found the answer.

Three characters follow a question from rules to answers. **Quill**
writes the facts, rules and questions for a policy, puzzle, law or family
tree. **Mind** searches the rules for answers. **Checker** uses the proof
to confirm both the answers and the steps that support them.

The rules can be written in several languages. Logic Script (LS) looks
like JavaScript. Logical English reads like a careful memo, in ten European
languages. eyemind also reads a pure subset of Prolog, Notation3,
SPARQL queries and rules, SHACL and JSON-LD Rules. They share Logic
Script as a language for reasoning and a proof format. Chapter 3
describes the limits of what a proof can establish.

Each chapter ends by tracing the ideas behind its examples. Euler's
bridges, Alcuin's goat, Markov's vowels and Kowalski's work on statutes
all turn up. The title is a nod to Sterling
and Shapiro's *The Art of Prolog*, which taught a generation to read a rule
first as a statement and only then as a computation.

## Getting started

Nothing to install: the [playground](https://eyereasoner.github.io/eyemind/playground/)
runs eyemind in your browser, with every example of the
[catalog](https://eyereasoner.github.io/eyemind/examples/) a click away. On
the command line, with Node.js 22 or later:

```sh
npx --yes eyemind examples/socrates.js                  # run once, no install
npm install --global eyemind                            # or keep the command
eyemind -c examples/socrates.js                         # answers, with a checked proof
```

In the playground, pick an example or write your own, then look at its
conclusions, its proof, the check report or the clauses no conclusion
needs. Paste a saved proof to check it, or run a log of RDF Messages one
message at a time. The four conformance suites, for Logic Script, Logical
English, Prolog and JSON-LD Rules, run there too, case by case.
[Browser conformance](https://eyereasoner.github.io/eyemind/playground/conformance)

The examples live in the repository; clone it to run them as written. Part V
is the reference: the command line, the JavaScript library and how eyemind
itself is tested and released.

## Contents

- [Part I — Reasoning you can check](#part-i--reasoning-you-can-check)
  - [1. A program is a little theory](#1-a-program-is-a-little-theory)
  - [2. What is not there](#2-what-is-not-there)
  - [3. Proofs you can check](#3-proofs-you-can-check)
- [Part II — Rules in human words](#part-ii--rules-in-human-words)
  - [4. Logical English](#4-logical-english)
  - [5. The law as a program](#5-the-law-as-a-program)
  - [6. Prolog, with sets](#6-prolog-with-sets)
- [Part III — Puzzles and models](#part-iii--puzzles-and-models)
  - [7. Crossings, plans and routes](#7-crossings-plans-and-routes)
  - [8. Bridges, cases and chains](#8-bridges-cases-and-chains)
- [Part IV — Reasoning on the Web](#part-iv--reasoning-on-the-web)
  - [9. Data with names](#9-data-with-names)
  - [10. Asking the data: SPARQL](#10-asking-the-data-sparql)
  - [11. Vocabularies that promise more](#11-vocabularies-that-promise-more)
  - [12. Messages that keep coming](#12-messages-that-keep-coming)
  - [13. Policies, evidence and decisions](#13-policies-evidence-and-decisions)
- [Part V — Reference](#part-v--reference)
  - [Command line](#command-line)
  - [JavaScript library](#javascript-library)
  - [Format and profile APIs](#format-and-profile-apis)
  - [RDF formats](#rdf-formats)
  - [RDF profiles in detail](#rdf-profiles-in-detail)
  - [ODRL in detail](#odrl-in-detail)
  - [Troubleshooting](#troubleshooting)
  - [Testing and releasing](#testing-and-releasing)

# Part I — Reasoning you can check

## 1. A program is a little theory

A program in eyemind is a little theory about the world. It says what
holds, gives a rule for what follows and asks a question. Here is the
familiar syllogism about Socrates in Logic Script.

```js
fact(type('socrates', 'human'))
fact(subclass_of('human', 'mortal'))
implies([type(S, A), subclass_of(A, B)], type(S, B))
query(type(X, Y))
```

Run it with `eyemind examples/socrates.js` and Mind answers
`type('socrates', 'mortal')` and `type('socrates', 'human')`. Nothing was
declared. A name that starts with a capital is a variable, any other name is
a predicate, and an array is "and". The file is ordinary JavaScript, so a
loop can write a hundred rules. Once a rule is stated, though, it is just a
term. Reasoning never calls your code.
[Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates) ·
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC)

| Statement | Meaning |
| --- | --- |
| `fact(...)` | This holds. |
| `implies(Premise, Conclusion)` | A forward rule: whenever the premise holds, so does the conclusion. |
| `implied_by(Conclusion, Premise)` | A backward rule, decided when a question asks. |
| `query(...)` | Report every instance that holds. |
| `restricted(Premise, Conclusion)` | A forward rule that makes a new value only where no known one does the job. |
| `contradiction(...)` | Stop when this holds: an integrity constraint. |
| `facts_from(path)` | Read a document's expressions as facts, without running it. |
| `tabled(Name, Arity)` | Keep a table of a relation's calls and their answers for reuse during search. |

### Forward and backward

![Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.](assets/book/logic-script/01-directions.svg)

<p aria-hidden="true"><em>Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.</em></p>

Each rule says which way it runs. A **forward** rule fires from the facts,
round after round, until a round adds nothing new. For example, a rule
that follows routes through a finite graph can handle cycles because
each new reachable pair is added once. A **backward** rule
waits for a question and works from it, depth first, in the order the rules
are written. That suits computations driven by their inputs, such as
arithmetic or taking a list apart. The two mix freely. A forward premise
may call a backward definition, and a backward goal sees what the forward
rules derived.

A forward rule can also say that *something exists*:
`implies(person(X), has_parent(X, P))` gives Ann a parent named by a
Skolem term, `skolem(2, 'P', ['ann'])`, a stable name that means "the
parent this firing promised".

`restricted` is the careful version: `restricted(human(X), [father(X, F),
man(F)])` invents a father only for a human who has no known father who is
a man. eyemind checks again at the end of reasoning and raises an error
if later facts made the witness unnecessary. A run that depends on a
guarded restricted firing can return conclusions in plain mode, and
proof mode reports that it cannot certify them.

### Numbers that keep their word

![Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.](assets/book/logic-script/07-numbers.svg)

<p aria-hidden="true"><em>Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.</em></p>

Operators never build terms. You write `is(Y, add(X, 1))` and `gt(X, 1)`,
and `X + 1` stops the program with a message saying what to write
instead. In return, integers are exact at any size, `float(N)` is a float
only when you ask for one, and the two are never mixed up behind your back.
Logical English and SPARQL decimals add 0.1 and 0.2 to exactly 0.3.

### Words, text and data

Terms are JavaScript values: a string is an atom, `'socrates'`; an array
is a list, with `[H, ...T]` for head and tail; a call is a compound term.
`struct('hello world', X)` builds one whose name is not an identifier, and
`const range = preds('range')` declares a predicate whose name would clash
with JavaScript. Integers beyond 2^53 are written as BigInts,
`9007199254740993n`.

Text has its own toolkit: `atom_chars`, `atom_concat`, `atom_length`,
`atom_lower` and `atom_upper`, regular expressions with `regex_match`,
`regex_find` and `regex_replace`, hashes with `digest('sha256', A, Hex)`,
and `term_text` for a term's canonical text. `findall_sorted` collects in
the standard order of terms, and `once` keeps a first answer.

Data you do not trust stays data. `facts_from` reads a document of terms
as facts and never runs it, so one run can even reason over another run's
proof.
[Audited grants](https://eyereasoner.github.io/eyemind/examples/deck/audited-grants) ·
[Goals and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### Rules that make rules

A conclusion may itself be a rule. Here, a fact switches on two rules for
the name it carries:

```js
fact(enabled('demo'), p('a'), q('a'))
implies(enabled(Name), [
  implies([p(X), q(X)], [r(Name, X), s(Name, X)]),
  implied_by([known(Name, X), available(Name, X)], r(Name, X)),
])
query([known('demo', X), available('demo', X)])
```

This reports `and(known('demo', 'a'), available('demo', 'a'))`. `Name`
comes from the rule that generated them, and `X` is fresh each time a
derived rule is applied.
[Derived rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule)

### Rules that read rules

In a premise, the same calls match the program's own rules, as data:

```js
fact(a('b'))
implies(a(X), c(X))
implies(implies(X, Y), test(X, Y))
query(test(X, Y))
```

The answer is `test(a(A), c(A))`, with the shared variable kept.
[Rule inspection](https://eyereasoner.github.io/eyemind/examples/deck/rule-inspection)

What Logic Script leaves out matters as much: no cut, no mutable database,
no file or network access in the middle of a rule. Without them a
derivation depends only on the program and its input, and that is what
gives a proof its meaning.

### Historical background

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

In Marseille, Alain Colmerauer and Philippe Roussel were building a
system that could answer questions in French. Their collaboration with
Robert Kowalski helped shape early Prolog, which ran in 1972. Kowalski's
1974 paper explains how a clause can serve as a procedure. To establish
its conclusion, establish its premises. In 1976 Maarten van Emden and
Kowalski gave definite programs a semantics in which repeatedly applying
the consequence operator yields the least model. That is the idea behind
the forward rounds for positive, function-free rules.
[Colmerauer and Roussel, *The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf) ·
[Kowalski, *Predicate Logic as Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/IFIP74.pdf) ·
[Van Emden and Kowalski, *The Semantics of Predicate Logic as a Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/kowalski-van_emden.pdf)

In 1979 Kowalski put the distinction in the title *Algorithm = Logic +
Control*. The same rule can guide different searches. In Logic Script
the author makes one of those choices explicit by stating a rule with
`implies` or `implied_by`.
[Kowalski, *Algorithm = Logic + Control*](https://www.doc.ic.ac.uk/~rak/papers/algorithm%20%3D%20logic%20%2B%20control.pdf)

## 2. What is not there

Most rules talk about what is present. The interesting ones also talk about
what is absent: ship the order *unless* there is a hold, grant citizenship
*unless* the contrary is shown. In Logic Script that is `not(G)`, and
gathering everything present is `findall(T, G, L)`.

![Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.](assets/book/logic-script/02-negation.svg)

<p aria-hidden="true"><em>Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.</em></p>

Absence has a catch. Something absent now may be derived later, so "no
hold" is only true once every hold is known. eyemind therefore ranks the
rules so that whatever a negation or collection inspects is finished first.
A program that cannot be ranked, such as `implies(not(q), p)` together with
`implies(p, q)`, is turned away instead of being answered by luck. A
negation also asks about something definite: its variables must be bound,
and `not(q(X, _))` says "no value at all".

When a goal cannot run yet, because its arithmetic has an unbound input or
its negation an unbound variable, it **waits** instead of failing. The rule
goes on, and the goal runs as soon as a later goal binds what it needs. So
`implied_by(total(T), [is(T, add(P, 1)), price(P)])` works as written.
`when_ground([X], G)` asks the same of any goal: `G` waits until `X` is
bound.

Some programs negate along a cycle and still mean one thing. A rule with a
variable in every position, as in `implies([rdf(P, 'spo', Q), rdf(X, P,
Y)], rdf(X, Q, Y))`, reaches every relation, and no ranking separates
them. eyemind still accepts such a program when it is *chain-stratified*:
no chain of rule applications from a rule with a negation can make one of
its negated goals true without also satisfying a `contradiction`. Its rules
then run in ranks, and such a program has exactly one stable model.
[The Nixon diamond](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond) ·
[Chain stratification](https://eyereasoner.github.io/eyemind/LS-SPEC#64-chain-stratification)

### An empty field is not a no

![Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.](assets/book/incomplete-records/01-register.svg)

<p aria-hidden="true"><em>Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.</em></p>

Real records have gaps. In the [unknown facts](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le)
example, a register confirms that no decision has been made on an
application, records a partner code, and says nothing about the rents. The
rules keep the three cases apart. The decision is *absent*, because the
register says so. The partner code is *known*. The rents are *unknown*.
Treating an unknown rent as zero would be a quiet lie.

![Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.](assets/book/incomplete-records/02-known-test.svg)

<p aria-hidden="true"><em>Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.</em></p>

Some questions can be settled anyway: "rent is high *and* this test fails"
is false whatever the rent, and "rent is high *or* this test passes" is
true. Everything else waits, and the example lists exactly the missing
fields each calculation needs. Add the applicant's rent and one more answer
falls into place. The partner's rent is still needed for the comparison.

### Historical background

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

Ask for a proof and Mind writes down its answers and the evidence it used.
The proof cites clauses by number, so Checker needs the original program
to verify it.

```sh
eyemind --proof examples/socrates.js > proof.js                 # the proof
eyemind --check-proof proof.js examples/socrates.js             # its check
eyemind -c examples/socrates.js                                 # both at once
```

### What a proof holds

The proof of Socrates is a JavaScript document. Checker reads it as data,
so checking someone else's proof runs none of their code:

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

It has three parts. The **claims** are the answers. The **steps** record
each derived fact: the clause that justifies it, by number, its bindings
and the facts it used. The **certificate** lists every answer of each call
the question makes (`called`) and every fact the forward rules derived for
a relation the search consulted (`derived`).

Checker answers the question again, one level at a time, taking every inner
call from its table. It checks each table the same way, so a wrong table
shows up as a disagreement. It requires each listing to be closed under the
rules, so a missing fact shows up too, and it replays each recorded firing
from scratch. The report is a document too:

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

### A forged proof fails

![Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.](assets/book/proofs/02-forged.svg)

<p aria-hidden="true"><em>Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.</em></p>

Add one claim, `type('plato', 'mortal')`, and check again:

```js
failure('the question does not return this answer: type(\'plato\', \'mortal\')')
verdict(failed(1))
```

The check exits with code 2. Leaving out an answer fails the same way, and
so does a step that cites the wrong clause, or a step that no part of the
check uses. Checker never calls Mind to fill a gap. Every proof eyemind
returns has been checked before you see it. When the format cannot certify
a result, for instance an order that rests on derived facts, eyemind
refuses to give a proof rather than hand you an unchecked one.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

### Questions, halts and limits

A proof answers the questions the program asks. To check the answers to a
`--goal` question, pass the same goal when checking. A run that stops at a
`contradiction` still gives a proof that its claims follow, but not that
they are complete. A run that exceeds a bound on depth, rounds or
inferences stops with an error, never with half an answer.

The format refuses to certify what it cannot establish:

- a first answer or a collection whose order rests on derived facts with
  more than one answer, since a listing does not record the order in which
  facts were derived;
- a `restricted` firing with a guard, since its witness depends on which
  facts were known when it fired;
- `compare/3` on terms that are not ground;
- a call table beyond its bound.

When reasoning succeeds, plain mode can print the conclusions even if
proof mode cannot certify them. The check report is also available as
JSON with `--json`.
[JSON check reports](#json-check-reports) ·
[Resource limits](#resource-limits)

### Checking the translation

![Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.](assets/book/proofs/03-unused.svg)

<p aria-hidden="true"><em>Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.</em></p>

A checked proof shows that the answers follow from the program. It does
not show that the program says what the law or the textbook says. For that
gap, `--unused` points at the clauses no conclusion needs, which is where a
translation is most likely to be decorative, incomplete or untested:

```js
fact(p('a'))
fact(q('b'))
implied_by(s(X), q(X))
fact(z('c'))
implies([p('a'), not(s('a'))], ok)
```

```text
$ eyemind --unused program.js
unused(line(2), fact(q('b')))
unused(line(3), implied_by(s(X), q(X)))
unused(line(4), fact(z('c')))
```

A clause that only a negation consults, as `not(s('a'))` consults
`q('b')`, is listed only if leaving it out changes no conclusion.
[Unused clauses](#unused-clauses)

### Historical background

Nicolaas Govert de Bruijn began Automath in 1967 so mathematical texts
could be written in a language a computer could check. In Edinburgh LCF,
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

An eyemind proof carries evidence about an answer. Checker expands the
recorded calls one level at a time and replays the recorded firings
against the source program. That evidence lets it check the claims
without calling the reasoner to reconstruct the search.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

# Part II — Rules in human words

## 4. Logical English

![Quill shows ten slips that say Socrates is mortal. Mind checks the proofs.](assets/book/logical-english/01-languages.svg)

<p aria-hidden="true"><em>Quill shows ten slips that say Socrates is mortal. Mind checks the proofs.</em></p>

Logical English (LE) is Robert Kowalski's controlled natural language. You
write sentences, with a small fixed grammar around words you choose:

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

`eyemind examples/socrates-en.le` answers in sentences:
`Socrates is a type of Mortal.` and `Socrates is a type of Human.`

![A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.](assets/book/consumer-withdrawal/03-templates.svg)

<p aria-hidden="true"><em>A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.</em></p>

The **templates** declare the sentence shapes, with asterisks around the
places a sentence fills. In a rule, `a thing` introduces a variable and
`the thing` refers back to it. Conditions join with `and` and `or`, and
deeper indentation binds tighter. `it is not the case that` negates. `the
sum of each ... such that` adds things up, and dates, lists and arithmetic
come with phrases of their own. A **scenario** can state the answers it
expects, and eyemind points out any answer that differs.
[LE specification](https://eyereasoner.github.io/eyemind/LE-SPEC)

### One program, ten languages

A document's first sentence picks its language: `de doeltaal is: prolog.`
for Dutch, `die Zielsprache ist: prolog.` for German, and likewise for
Portuguese, Spanish, French, Italian, Swedish, Danish and Polish. In German
a condition puts its verb last, as German does (`wenn das Ding eine
Instanz von einer Klasse ist`), and still matches its template. Each
language reads its own numbers and dates, so `2,35` and `02.03.2026` mean
what a German reader expects. Socrates, the invoice total, the river
crossing and many more come in all ten.
[Run Socrates in German](https://eyereasoner.github.io/eyemind/playground/#example=socrates-de-le) ·
[The translated examples](https://eyereasoner.github.io/eyemind/examples/#logical-english-in-ten-languages)

### Answers that explain themselves

![Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.](assets/book/logical-english/02-explain.svg)

<p aria-hidden="true"><em>Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.</em></p>

`--explain` checks the proof first. It then fills the document's own
templates with the values the proof records, so the reasons read in the
language the rules were written in:

```text
% requête mortels
Socrate est mortel
    car Socrate est un être humain.
```

### A case in Dutch: mobiliteitsdossiers

The [mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
example assesses fictional dossiers for a reserved parking space and an EU
disability card. A dossier is *incomplete* when a required score is
unknown, *not eligible* when a known score falls short, and *eligible*
otherwise. Milan has no score yet for using transport. The rule that finds
a missing score is a negation, which holds only when no score at all is on
record. A score of 0 would be a known fact.

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier beoordeeld wordt
    en de voorziening voor het onderdeel minstens een grens punten vereist
    en het dossier niet voor het onderdeel een score van een score heeft.
```

So Milan is eligible for the parking space and, at the same time,
incomplete for the card. Asked why, eyemind answers in Dutch:

```text
dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig
    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer
        omdat dossier-Milan wordt beoordeeld
        en EU-handicaptenkaart vereist voor gebruik van vervoer minstens 2 punten
        en het is niet zo dat dossier-Milan heeft voor gebruik van vervoer een score van een score.
```

### Rules that recur

A recursive rule is written as it is said. In the
[Dutch train network](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le) the connections are
finite, so the rule runs forward: Amsterdam reaches Brussels, Paris, Lyon
and itself, and London stays out of reach because its only train runs the
other way. A rule that could produce answers without end, such as
[the reachable numbers](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le), stays backward,
and `--tabling` remembers its calls, so proving that 3 is reachable takes
just the steps from 0 to 3.

### Data from the Web

`the prefixes are:` declares prefixes, and `the RDF properties are:` binds a
template to an RDF property, so each triple becomes a sentence:

```text
the RDF properties are:
    *a loan* is due on *a date* is lib:dueOn.
```

A third place reads the graph name of a named graph. A quoted graph from a
`.n3` file can be asked which triples it contains, `G contains the triple
(S, P, O)`. With `--stream-messages`, the rules answer each RDF
Message of a log in turn. CDT lists and maps arrive as LE lists.
[Library loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le) ·
[Named graphs](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le) ·
[Badge requests](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le) ·
[Nitrogen dioxide](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-en-le)

### Quantities and equations

[Heron's formula](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le) compares two formulas
with exact integers before it takes a square root. A quantity model goes
further and makes units part of the declarations. In the
[pendulum](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le), a length in centimetres
becomes metres, `compute T : time = 2 * pi * sqrt(L / g)` declares a formula
and the dimension of its result, and two tolerances test the answer: one
passes and the tighter one fails. The proof follows each value from the
measurements to the checks.
[Quantity models](https://eyereasoner.github.io/eyemind/LE-SPEC#21-quantity-models)

### Reviewing and translating

`eyemind --review-le` reads rules before they run, and flags wording that
often hides a mistake: `another person` that may still be the same person,
a conclusion variable that no condition mentions, `and` and `or` mixed at
one indentation, or a misspelt `the custmoer` that quietly becomes a name.
To translate a document, translate the templates first, then name shared
variables with letters, as in `P`, `O` and `K`, so the rule keeps its shape
in every language. Then compare the compiled programs with `--program`: a
faithful translation compiles to the same program.
[Reviewing Logical English rules](#reviewing-logical-english-rules)

### Someone exists

In a fact, `a person likes cats.` says that *anyone* likes cats. `some
person likes cats.` says instead that someone does, and `Ann has some
parent as parent.` follows from a rule without naming the parent. Each
language has its word for it: `iemand`, `alguém`, `quelqu'un`, `jemand`.
Logical English 2 reads `some` in a fact as it reads `a`. eyemind departs
from it here, and a program that names its individuals gets the same
answers in both.
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)

### Logical English 2

eyemind also reads what Logical English 2 adds to the shared core:
constants and functions, included files and web addresses, Prolog
resources and embedded Prolog goals, rule labels, numbered and grouped
conditions, `only if` rules, the template additions `synonym` and
`opposite`, provenance with proofs scoped to their sources, abduction with
negation and integrity constraints, and flip queries. LPS, s(CASP),
decision tables and services are reported as unsupported. The Logical
English conformance suite runs in the browser as well.
[Logical English conformance](https://eyereasoner.github.io/eyemind/le-conformance/)

### Historical background

C. K. Ogden's *Basic English*, published in 1930, used a small vocabulary
to make English easier to learn. Attempto Controlled English, begun at
the University of Zurich in the 1990s, imposed restrictions for a
different purpose. Its grammar lets software translate a sentence into
a formal representation with a defined reading.
[Kuhn, *A Survey and Classification of Controlled Natural Languages*](https://aclanthology.org/J14-1005.pdf)

In a 2020 position paper Robert Kowalski described Logical English as a
way to write logic programs in sentences that people without programming
training could read. The language of law was one inspiration. Templates
give a rule its grammatical structure while leaving room for the
author's own vocabulary.
[Kowalski, *Logical English*](https://www.doc.ic.ac.uk/~rak/papers/LPOP.pdf)

eyemind reads the core that Logical English 1 and 2 share and supports
templates in ten European languages. The full test run includes the
Logical English 2 examples with stated expected answers.
[LE2 language reference](https://le2.logicalcontracts.com/docs/user/reference/language) ·
[Logical English specification](https://eyereasoner.github.io/eyemind/LE-SPEC)

## 5. The law as a program

![Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.](assets/book/statutes/01-subsections.svg)

<p aria-hidden="true"><em>Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.</em></p>

Legislation is already half a program. It has definitions, conditions and
exceptions, and it is careful about "unless". The
[British citizenship](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)
example writes section 1 of the British Nationality Act 1981 in Logical
English, one rule per subsection, so that a reader can lay each rule beside
the text it encodes. Section 1(2), the foundling rule, ends with a
*rebuttable presumption*:

```text
a person is a British citizen
    if the person is found as a new-born infant in the UK on a date
    and the date is after commencement
    and the contrary is not shown for the person.
```

The last line is a negation. The rule applies until a fact such as `the
contrary is shown for Finn.` is recorded, and stops applying once it is.

![Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.](assets/book/statutes/03-explain.svg)

<p aria-hidden="true"><em>Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.</em></p>

`--explain` turns the checked proof into reasons. Ben is a citizen because
his mother Anna qualifies, and Anna because her father was settled before
she was born. For Eve the explanation ends with `it is not the case that
the contrary is shown for Eve`: the presumption held because nothing
rebutted it.

### Deadlines and exceptions

![A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.](assets/book/consumer-withdrawal/05-days.svg)

<p aria-hidden="true"><em>A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.</em></p>

The [consumer withdrawal](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)
example follows selected articles of the EU Consumer Rights Directive in
a web shop. The jacket arrived on 4 March. `is 14 days after` finds 18
March as the last day, so Ben's withdrawal on 20 March is late. The
engraved ring is personalized, and an exception rule excludes it. A refund
adds up every charge, delivery included. The proof establishes two things
that are easy to get wrong by hand: that no exception applies, and that no
charge was left out of the sum.

### Test a change in the scenario

![Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.](assets/book/consumer-withdrawal/06-scenarios.svg)

<p aria-hidden="true"><em>Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.</em></p>

The `web shop` scenario states the answers it expects. Add this fact
inside it:

```text
the consumer sent back the goods of the coffee machine order on 2026-04-21.
```

The `withheld` query now has no answers, and eyemind reports that it is
not as expected, while the withdrawal itself stays valid. Scenarios are to
rules what tests are to code. When the law's outcome changes, they say so.

### Historical background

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
[Sergot et al., *The British Nationality Act as a Logic Program*](https://logic.stanford.edu/logicprogramming/readings/british_nationality.pdf) ·
[Imperial College London on the CodeX Prize](https://www.imperial.ac.uk/news/219293/doc-researchers-awarded-2021-inaugural-codex/)

The consumer example draws from Directive 2011/83/EU. It uses the
14-day withdrawal period, the exceptions in Article 16 and the
reimbursement rules in Article 13. The directive required Member States
to apply their implementing measures from 13 June 2014.
[Directive 2011/83/EU](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?from=EN&qid=1396270472570&uri=CELEX%3A32011L0083)

## 6. Prolog, with sets

![Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.](assets/book/prolog/01-prolog.svg)

<p aria-hidden="true"><em>Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.</em></p>

eyemind also reads a pure Prolog. A `.pl` file compiles to Logic Script,
the answers come back as a Prolog document, and the proof is checked like
any other.

### Requests and answers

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

This Prolog's relations are **sets**. Two derivations of the same answer
give one answer. Clause order can affect how answers are found and
whether a search finishes. The subset includes lists and records,
exact arithmetic, negation with `\+`,
`aggregate_all/3`, `findall/3`, grammar rules with `-->`, and a library
with `append/3`, `member/2`, `between/3` and friends.
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) ·
[Five queens](https://eyereasoner.github.io/eyemind/examples/deck/five-queens-pl) ·
[Job shop scheduling](https://eyereasoner.github.io/eyemind/examples/deck/job-shop-scheduling-pl)

### How it runs

A rule whose variables its body all binds runs forward. Other rules run
backward, on demand, and recursive ones run forward behind the demand that
asks for them, the technique known as magic sets. In a rule that runs on demand, arithmetic, a comparison or
`\+` written before the goal that binds its input waits for it, so `total(T)
:- T is P + 1, price(tea, P).` answers where ISO Prolog would raise an
error. `aggregate_all(list(T), Goal, L)` collects one item per distinct
answer, as befits sets, while `findall/3` collects every solution. Several
`.pl` files form one program, companion RDF data arrives as `rdf(S, P, O,
G)` facts, and a Logical English document can include a `.pl` file and
call its predicates. The Prolog conformance suite holds cases from the
reference and queries from ISO/IEC 13211-1.
[Binding modes](https://eyereasoner.github.io/eyemind/PL-SPEC#51-binding-modes) ·
[Prolog conformance](https://eyereasoner.github.io/eyemind/pl-conformance/)

### Reusing an answer

![Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.](assets/book/prolog/03-fibonacci.svg)

<p aria-hidden="true"><em>Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.</em></p>

F(300) needs F(299) and F(298), and F(299) needs F(298) again. Without
care, the work doubles at every level. With `:- table fibonacci/2.` each
answer is computed once and shared, and the proof records each table once,
so Checker follows the links instead of recomputing. Logic Script spells
the same thing `tabled(Name, Arity)`, and Logical English has `--tabling`.
[Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl)

### Words into trees

![Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.](assets/book/reading-logic-programs/01-attachments.svg)

<p aria-hidden="true"><em>Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.</em></p>

"Spotted the child with binoculars": who has the binoculars? A grammar
gives the sentence both readings, as two trees, and leaves the choice to
whatever comes next. That is how Prolog began: as a way to read French.
[Attachment grammar](https://eyereasoner.github.io/eyemind/examples/deck/attachment-grammar-pl)

### When the answer is wrong

![Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.](assets/book/tracing-rule-errors/01-wrong-answer.svg)

<p aria-hidden="true"><em>Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.</em></p>

A list rule meant to find the maximum returns 1 for `[1, 5, 3]`. Start with
the smallest call. `[3]` gives 3, which is right. `[5, 3]` gives 3, which
is wrong, so the fault is in the clause that handled that step, and not
anywhere deeper. A checked proof will happily confirm a wrong answer that
follows from wrong rules. Only the question of what the rule was meant to
do exposes the bug.
[Declarative fault localization](https://eyereasoner.github.io/eyemind/examples/deck/declarative-fault-localization-pl)

### Historical background

In 1972 an early Prolog program in Marseille read a short French text
about a psychiatrist named Jacques. It could locate him in Marseille.
When asked whether he was ill, it answered that it did not know. The
text established illness for the people he analysed.
[Colmerauer and Roussel, *The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf#page=6)

David H. D. Warren brought the Marseille system to Edinburgh and
developed a compiler for the DEC-10. In 1983 he described the instruction
set and memory model now called the Warren Abstract Machine. In 1980
Fernando Pereira and Warren published their account of *definite clause
grammars*. A grammar rule written with `-->` becomes a Prolog clause,
which is how the binoculars example relates a sentence to its parses.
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

# Part III — Puzzles and models

## 7. Crossings, plans and routes

![Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.](assets/book/river-crossing/01-bank.svg)

<p aria-hidden="true"><em>Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.</em></p>

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds the farmer and one passenger. Left alone, the wolf eats the
goat and the goat eats the cabbage. In the
[river crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)
example a state is a list of four banks, and a repeated variable says that
two of them stand together. The farmer can take the wolf only from a state
`[F, F, G, C]`:

```text
a state is safe
    if the state = [F, W, G, C]
    and F = G
        or W is different from G
            and G is different from C.
```

Delete the safety condition from the planning rule and the first plans
start with the farmer rowing off alone, leaving the wolf with the goat. The
safety rule is what makes the puzzle a puzzle.

![Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.](assets/book/river-crossing/03-plans.svg)

<p aria-hidden="true"><em>Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.</em></p>

Ask for plans of at most seven crossings and there are two:

```text
[goat, nothing, wolf, goat, cabbage, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
[goat, nothing, cabbage, goat, wolf, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

At a bound of six there are none, so seven is the least, and the proof
says so for exactly the question asked.

### Give each step a price

![Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.](assets/book/river-crossing/04-road-times.svg)

<p aria-hidden="true"><em>Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.</em></p>

Now let a state be a place and a step a road with a travel time. The
[shortest paths](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)
example lists the routes within four roads, adds up their minutes and keeps
those that tie for the least. The direct road takes 15 minutes, while the
routes through the library and the garden take 10 each. Allow only one road
and the direct route wins by default. Its time never changed, but the
question did.

### Historical background

Problem 18 of the medieval *Propositiones ad acuendos juvenes*, a
collection attributed to Alcuin of York, asks how to ferry the wolf, the
goat and the cabbage across a river. The solution brings the goat back
after the wolf crosses. That return trip makes the final crossings safe.
[Problem XVIII in Latin](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos#XVIII._PROPOSITIO_DE_HOMINE_ET_CAPRA_ET_LUPO.)

In 1971 Richard Fikes and Nils Nilsson described STRIPS, which plans with
actions specified by their preconditions and effects. David H. D. Warren's
1974 WARPLAN used early Prolog to plan in a world of blocks. To stack
them in the required order, it might first have to undo part of the
starting arrangement. A plan is a path through states, just as a route
is a path through places.
[Fikes and Nilsson, *STRIPS*](https://ijcai.org/proceedings/1971/63) ·
[Warren, *WARPLAN*](https://softwarepreservation.computerhistory.org/prolog/edinburgh/doc/Warren-WARPLAN_A_System_for_Generating_Plans-1974_06.pdf)

In 1959 Edsger Dijkstra published an algorithm that finds shortest
paths in a graph with positive edge lengths. It settles the nearest
remaining vertex at each step. The town example enumerates routes
within a bound and proves the minimum over those routes. The bound is
part of the question the proof answers.
[Dijkstra, *A Note on Two Problems in Connexion with Graphs*](https://doi.org/10.1007/BF01386390)

## 8. Bridges, cases and chains

![Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?](assets/book/eulerian-circuits/01-bridges.svg)

<p aria-hidden="true"><em>Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?</em></p>

Can you cross every bridge of a city exactly once and come home? Trying
every walk soon gets out of hand. Each place must touch an even number
of bridges, and all places with bridges must be connected. The
[Eulerian circuit](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)
example counts the degrees, follows reachability recursively, and gives a
verdict by negation, which waits until both are complete.

![Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.](assets/book/eulerian-circuits/03-one-more.svg)

<p aria-hidden="true"><em>Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.</em></p>

Add one bridge and two degrees turn odd, and the verdict changes from
*circuit exists* to *odd degree*.

### Either way

![Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.](assets/book/proof-by-cases/01-fork.svg)

<p aria-hidden="true"><em>Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.</em></p>

The Beetle is a car, and every car is green or blue. Nobody says which. If
green makes it beautiful and blue does too, it is beautiful either way. The
[Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)
examples keep the alternatives together in one sentence, rule one out when
it is impossible, and pass a guarantee up a tree of eight cases. Remove the
beauty of a single leaf and the rules can no longer conclude that the
Beetle is beautiful. One case is still open.

### Probabilities without rounding

![Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.](assets/book/markov-chains/01-jars.svg)

<p aria-hidden="true"><em>Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.</em></p>

A [Markov chain](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)
moves marbles between three jars with fixed percentages. Instead of
floats, the example keeps integer weights over a growing total:

```text
at step 0 the probabilities have weights [60, 30, 10] out of 100.
at step 1 the probabilities have weights [5350, 3250, 1400] out of 10000.
at step 2 the probabilities have weights [495500, 342750, 161750] out of 1000000.
```

![Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.](assets/book/markov-chains/02-exact.svg)

<p aria-hidden="true"><em>Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.</em></p>

Nothing is rounded, however many steps you ask for. A row that sums to 99
is caught as invalid before it can do any harm.

### Historical background

Leonhard Euler's paper on the seven bridges of Königsberg, written in
1735 and published in 1741, reduced the map to land masses and crossings.
A walk that uses each bridge once pairs arrivals and departures
everywhere except its possible endpoints. Königsberg had four land
masses with odd numbers of bridges, which ruled out such a walk.
Carl Hierholzer's posthumously published paper of 1873 showed how to
build a closed walk using each edge once in a connected graph of even
degrees.
[Euler's paper, E53](https://scholarlycommons.pacific.edu/euler-works/53/) ·
[Durnová, *A History of Discrete Mathematics*](https://dml.cz/bitstream/handle/10338.dmlcz/401175/DejinyMat_25-2004-1_7.pdf#page=16)

Stanisław Jaśkowski and Gerhard Gentzen independently published systems
of natural deduction in the 1930s. In modern notation their tradition
gives us *disjunction elimination*. If one of two cases must hold, and
each case establishes the same conclusion, that conclusion holds.
[Natural deduction, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/)

In 1906 Andrey Markov showed that the law of large numbers can hold for
certain dependent trials. In 1913 he analysed 20,000 letters from the
opening of Pushkin's *Eugene Onegin*, taking each letter as a vowel or a
consonant. The jars in this chapter use the same idea of a next state
whose probability depends on the current state, with exact arithmetic.
[Hayes, *First Links in the Markov Chain*](https://alexander-teplyaev.media.uconn.edu/wp-content/uploads/sites/1703/2024/01/Markov.pdf) ·
[Markov's 1913 study in English](https://www.alpha60.de/research/markov/DavidLink_AnExampleOfStatistical_MarkovTrans_2007.pdf)

# Part IV — Reasoning on the Web

## 9. Data with names

![Mind juggles eight balls labelled with the languages eyemind reads, LS, LE, Prolog, N3, SRL, JRL, SPARQL and SHACL, and says: every one gets a checked proof. Below, cards name the RDF syntaxes eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD and Jelly.](assets/book/standards/01-formats.svg)

<p aria-hidden="true"><em>Mind juggles eight balls labelled with the languages eyemind reads, LS, LE, Prolog, N3, SRL, JRL, SPARQL and SHACL, and says: every one gets a checked proof. Below, cards name the RDF syntaxes eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD and Jelly.</em></p>

On the Web of data, things have names that are addresses,
`https://example.org/bob`, and facts are triples: subject, property,
object. eyemind reads RDF in all its dresses (Turtle, TriG,
N-Triples, N-Quads, RDF/XML, JSON-LD and the binary Jelly) as plain
`rdf(S, P, O, G)` facts, and writes conclusions back in any of them. The
data is only ever read, never run.
[Linked data examples](https://eyereasoner.github.io/eyemind/examples/#linked-data-and-evidence)

### Notation3

![Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.](assets/book/notation3/01-rule.svg)

<p aria-hidden="true"><em>Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.</em></p>

[Notation3](https://w3c.github.io/N3/spec/) (N3) adds rules to Turtle. A
graph between braces is a formula, and `=>` says that the second formula
follows from the first:

```text
@prefix : <https://example.org/> .
:socrates a :Human .
{ ?x a :Human } => { ?x a :Mortal } .
```

A quoted formula is a *graph term*. It can be the subject of a statement
without being asserted, which is how N3 records who said what.
`log:notIncludes` asks what a formula does not contain, and waits until
the formula is complete.
[Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) ·
[Scoped negation](https://eyereasoner.github.io/eyemind/examples/deck/scoped-negation-n3)

![Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.](assets/book/notation3/03-witness.svg)

<p aria-hidden="true"><em>Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.</em></p>

A blank node in a rule conclusion introduces an existential witness
when the conclusion needs one. In the father example, a rule explicitly
checks for a supplied `:knownFather` link and uses `log:skolem` to name
Ann's father. Jo already has a supplied link to Bob. The proof records
the absence check and the generated IRI.
[Restricted chase](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3)

`<=` writes a backward rule and `{ ... } => false` a contradiction.
`log:query` asks a question, and `log:semantics` reads the documents a rule
names before the program is compiled. A built-in may be written before
the triples that bind its inputs, and waits for them. A stored rule can be
applied to a quoted formula with `log:conjunction` and `log:conclusion`.
TriG named graphs join N3 as `graph:content` formulas, so N3 rules can read
who said what in which graph. Every case of the Notation3 test suite
passes.
[Family](https://eyereasoner.github.io/eyemind/examples/deck/family-n3) ·
[A TriG named graph](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3) ·
[Notation3 test suite](https://codeberg.org/phochste/notation3tests)

### JSON-LD Rules

![Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.](assets/book/jsonld-rules/01-socrates.svg)

<p aria-hidden="true"><em>Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.</em></p>

JSON-LD Rules write rules as JSON-LD graphs that look like the data they
match, with variables where the data has names.

### The facts and the rule

The facts, `socrates.jsonld`:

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

The rule, `socrates.jrl`:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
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

`eyemind socrates.jrl socrates.jsonld` writes the conclusion as JSON-LD:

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

JSON-LD patterns can use nested node objects to join triples, `@reverse`
to follow a triple backwards and `@list` to match an RDF list. A variable
can also stand in a key. A node object without `@id` in a rule's `then`
introduces a witness whose identity depends on the rule and its head
bindings. The `graph` field places a pattern in a named graph. A `Query`
projects what it finds without adding it to the facts. A graph term, `quote`, records what a source says without
saying it, and `unquote` makes a claim hold. Ordered goals in an `and`
list call logical relations for negation, collection, arithmetic and
recursion, and a `Tabled` relation follows cycles. A program can require a
shared policy with `jrl:requires`, and `--explain` then tells how a
decision came about.
[Reported claims](https://eyereasoner.github.io/eyemind/examples/deck/reported-claims-jrl) ·
[One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl) ·
[Train network](https://eyereasoner.github.io/eyemind/examples/deck/train-network-jrl) ·
[Trusted reports](https://eyereasoner.github.io/eyemind/examples/deck/trusted-reports-jrl)

`--program --to jrl` exports supported compiled clauses from the other
rule languages as JSON-LD Rules. The JSON-LD Rules conformance suite
runs in the browser too.
[JSON-LD Rules specification](https://eyereasoner.github.io/eyemind/JRL-SPEC)

### One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](assets/book/standards/03-canonical.svg)

<p aria-hidden="true"><em>Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.</em></p>

Two datasets that differ only in the names of their blank nodes are the
same data. RDF Dataset Canonicalization gives them the same canonical
form and the same hash. A dataset crafted to make the hashing explode is
stopped at a work limit. The library also decides whether one graph
entails another, under simple, RDF or RDFS entailment with the recognized
datatypes: the premise is closed as a Logic Script program, and the
conclusion's blank nodes become the variables of one rule.
[Format and profile APIs](#format-and-profile-apis)

### Historical background

Tim Berners-Lee's March 1989 proposal at CERN described information
connected by typed links. In 1997 Ramanathan V. Guha and Tim Bray's
XML-based Meta Content Framework proposed a way to exchange structured
metadata. It was one precursor to RDF. W3C published the first RDF Model
and Syntax Recommendation in 1999, revised the specifications in 2004
and published RDF 1.1 in 2014. The RDF 1.2 data model reached Candidate
Recommendation Snapshot in April 2026.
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
in 2014, giving JSON a way to express linked data. eyemind's JSON-LD
Rules uses graph patterns written in JSON-LD to state rules.
[W3C on the 2001 Semantic Web article](https://www.w3.org/news/2001/semantic-web-featured-in-scientific-american/) ·
[Notation3 Team Submission](https://www.w3.org/TeamSubmission/n3/) ·
[JSON-LD 1.0](https://www.w3.org/TR/2014/REC-json-ld-20140116/)

In May 2024 W3C published RDF Dataset Canonicalization as a
Recommendation. The algorithm assigns canonical blank node labels so
that isomorphic datasets produce the same serialization. That gives
eyemind a common form to compare or hash.
[RDF Dataset Canonicalization](https://www.w3.org/TR/2024/REC-rdf-canon-20240521/)

## 10. Asking the data: SPARQL

![Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.](assets/book/sparql/01-select.svg)

<p aria-hidden="true"><em>Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.</em></p>

SPARQL is the query language of RDF. eyemind compiles a query to Logic
Script, so the answer table comes with a checked proof. The
[staffing](https://eyereasoner.github.io/eyemind/examples/deck/staffing-rq)
example asks who knows Rust at level 2 or above, with their manager if one
is recorded, leaves out whoever is on leave, and picks a team:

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

Queries support OPTIONAL, UNION, MINUS, GRAPH, VALUES, BIND, EXISTS,
property paths, aggregates, ORDER BY and subqueries. SELECT and ASK
write SPARQL JSON or XML results, SELECT also CSV and TSV, and CONSTRUCT
and DESCRIBE write RDF. FROM and FROM NAMED read the documents they name, and SERVICE
asks remote endpoints by the SPARQL protocol. `NOW()`, `UUID()` and
`RAND()` use a clock and seed that the saved proof keeps.
[Org chart](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-rq) ·
[Public catalog](https://eyereasoner.github.io/eyemind/examples/deck/public-catalog-rq) ·
[Scheduled airports](https://eyereasoner.github.io/eyemind/examples/deck/scheduled-airports-rq)

### Lists and maps

The SPARQL CDTs proposal gives queries and rules lists and maps as
literals, `"[1, 'two', null]"^^cdt:List` and `"{'max': 18}"^^cdt:Map`, with
functions such as `cdt:get`, `cdt:size` and `cdt:merge`. `FOLD` makes a list
or a map from a group, and `UNFOLD` takes one apart. They compile to Logic
Script rules over the literals, so their proofs check like any other.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)

![Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.](assets/book/sparql/02-update.svg)

<p aria-hidden="true"><em>Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.</em></p>

### Update and rules

A `.ru` file is a SPARQL Update request. It changes the dataset given with
it one operation after another and writes the result as TriG, where empty
named graphs survive. `LOAD` and `USING` read local documents given with
`--load-document`. An update has no proof: it changes data rather than
drawing conclusions.
[Correcting a published reading](https://eyereasoner.github.io/eyemind/examples/deck/correct-reading-ru)

A `.srl` file writes *rules* in SPARQL syntax: SPARQL RL. Decimals are
exact, `WHERE GROUND` matches only the base graph, and the result is the
inference graph, with a checked proof. `--program --to rq` translates each
rule into a SPARQL CONSTRUCT query, following the Working Group's note on
translating SPARQL RL to SPARQL.
[Socrates in SPARQL rules](https://eyereasoner.github.io/eyemind/examples/deck/socrates-srl)

### Historical background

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
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)

## 11. Vocabularies that promise more

![Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.](assets/book/rdf-profiles/01-switches.svg)

<p aria-hidden="true"><em>Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.</em></p>

RDF data often comes with a vocabulary that promises more than the data
states. An ontology says every researcher is an employee. A thesaurus says
cycling is narrower than active travel. A unit catalog says 36 km/h is
10 m/s. A shapes graph says what a valid record looks like. eyemind's
profiles draw those conclusions, and each one is a switch: only the
switch turns it on, never the data. Inference runs before validation.

```sh
eyemind --owl2rl examples/people-owl2rl.ttl              # the new triples, as Turtle
eyemind --qudt --shacl examples/measurement-shacl.ttl    # profiles combine
```

**OWL 2 RL** draws class and property conclusions, RDFS included, with
the datatype map of the profile: equal values across lexical forms, and
ill-typed literals spotted. A contradiction, such as a member of two
disjoint classes, becomes a conflict record instead of a licence to infer
everything, and the MobiBench OWL 2 RL suite passes. **SKOS** follows
broader and narrower links both ways and transitively, exact and close
matches, and ordered collections.
[People](https://eyereasoner.github.io/eyemind/examples/deck/people-owl2rl) ·
[Thesaurus](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos)

![Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.](assets/book/rdf-profiles/02-units.svg)

<p aria-hidden="true"><em>Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.</em></p>

**QUDT** turns quantities into SI units from an offline catalog, and a
unit without a usable conversion is reported, never guessed. Data can
define its own units: the quantities example makes a cubit half a metre,
and a unit aligned with `owl:sameAs` or `skos:exactMatch` takes its QUDT
counterpart's conversion.
[Quantities](https://eyereasoner.github.io/eyemind/examples/deck/quantities-qudt)

![Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.](assets/book/rdf-profiles/03-report.svg)

<p aria-hidden="true"><em>Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.</em></p>

**SHACL** validates the result against shapes and writes a standard
validation report. In the people example one entry has no name and
another is under age, and the report names both. eyemind implements SHACL
Core, node expressions, SHACL-SPARQL, inference rules and UI ordering, and
every case in the repository's recorded run of the W3C SHACL 1.2 suite
passes.
[People with SHACL](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl)

### Contracts and combinations

An output contract says which new triples you want, as a Logic Script file
of `query(rdf(S, P, O))` statements or as SHACL output shapes with
`--shacl-out`, and the output holds only those. The profiles combine
with each other. SPARQL queries can ask the entailed graph, and a batch
ODRL evaluation can use it. The RDF profiles can also process streams
of RDF Messages.
[RDF profiles in detail](#rdf-profiles-in-detail)

### Historical background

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

## 12. Messages that keep coming

![Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.](assets/book/rdf-messages/01-stream.svg)

<p aria-hidden="true"><em>Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.</em></p>

Sensors, logs and services rarely send one graph and stop. They send
messages: a reading, then another, then a heartbeat with nothing in it. An
RDF Message log is ordinary RDF with boundaries, each message its own
scope. The same blank node label in three messages names three different
readings.

![On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.](assets/book/message-languages/03-replay-or-stream.svg)

<p aria-hidden="true"><em>On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.</em></p>

eyemind reads such a log in two ways. **Replayed**, the whole log is one
graph of ordered envelopes, each payload describing its triples by triple
terms, and the rules can compare and count messages, with a checked proof.
Every rule language reads the same replay. **Streamed**, with
`--stream-messages`, each message is answered on its own as soon as it is
complete, so the cooler third reading does not inherit the alarm of the
second:

```sh
eyemind --stream-messages alerts.n3 readings.nt                     # one answer per message
tail -f readings.nt | eyemind --stream-messages alerts.n3 -         # from standard input
```

[Message alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3)

![Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.](assets/book/rdf-messages/03-contract.svg)

<p aria-hidden="true"><em>Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.</em></p>

For a long stream, eyemind closes a background graph, such as an ontology,
once. It then specializes the rules to each shape of message the first
time it sees it, so later messages of that shape add only their own facts,
and `--stats` says which program each message used. An *output contract*
prunes the rules to the triples the consumer asked for, and SHACL input
shapes, given with `--shacl-in`, describe the messages in advance, so the
rules are ready before the first one arrives. Logs arrive as files, on
standard input or over HTTP(S). eyemind reads Turtle, TriG, N-Triples,
N-Quads, RDF/XML, NDJSON-LD and Jelly logs. All RDF Messages cases in the
repository's recorded run pass.
[Sensor observations](https://eyereasoner.github.io/eyemind/examples/deck/observations-owl2rl) ·
[Shape planning](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) ·
[Readings with SKOS and QUDT](https://eyereasoner.github.io/eyemind/examples/deck/readings-skos-qudt)

![Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.](assets/book/message-windows/01-tie.svg)

<p aria-hidden="true"><em>Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.</em></p>

Streams also disagree with themselves. In the
[sliding-window repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)
example, readings enter and leave a window of three messages, and the
verdict says *unresolved* when the strongest readings tie, instead of
picking a winner at random.

### Historical background

Around 2000, projects such as NiagaraCQ began running queries whose
answers could be updated as new data arrived. A *continuous query*
stays registered and can report changes over time. eyemind's
`--stream-messages` shares the idea of keeping the rules ready as data
arrives. Each run sees one message together with its background inputs.
The sliding-window example represents its window inside the data it
queries.
[NiagaraCQ publications](https://research.cs.wisc.edu/niagara/Publications.html) ·
[Babcock et al., *Models and Issues in Data Stream Systems*](https://www.cs.emory.edu/~cheung/Courses/584/Syllabus/papers/2002-Babcock-Models-and-Issues.pdf)

The W3C RDF Stream Processing Community Group began in 2013. Its RDF
Messages living document, edited by Pieter Colpaert and Piotr Sowiński,
describes streams of discrete messages and ways to mark their
boundaries in a log. Those boundaries give each message its own blank
node scope, whether eyemind processes the messages as they arrive or
replays the log later.
[RDF Stream Processing Community Group](https://www.w3.org/community/rsp/) ·
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

## 13. Policies, evidence and decisions

![Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.](assets/book/odrl/01-decisions.svg)

<p aria-hidden="true"><em>Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.</em></p>

The Open Digital Rights Language (ODRL) says who may do what with which
asset: permissions, prohibitions, and the duties that come with them. With
`--odrl`, eyemind evaluates a snapshot of policies against requests and
writes a decision for each: `Allowed`, `Prohibited`, `NotApplicable` or
`Undetermined`. In the
[handicap card](https://eyereasoner.github.io/eyemind/examples/deck/handicap-card)
example, Alice's request is allowed. Bob also has an administrative hold,
so he meets a permission and a prohibition at once. Prohibitions win in
this evaluation, and the report names the conflict and the rules behind
it.

![Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.](assets/book/odrl/02-duties.svg)

<p aria-hidden="true"><em>Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.</em></p>

A permission can carry a duty, such as crediting the source. A request
with its duty fulfilled is allowed, and one still without the evidence is
*undetermined*, which is not the same as refused. Constraints compare the
state of the world with values or categories, and combine with `odrl:and`,
`odrl:or` and `odrl:xone`. Categories come from the Data Privacy Vocabulary,
so a request for academic research with a work email address matches a
policy written for research over contact data. With `--stream-messages`,
each request is evaluated as a snapshot alongside the background inputs.
In a batch evaluation, RDF profiles can infer additional facts about
the requests' state.
[Research requests](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl) ·
[Research snapshot](https://eyereasoner.github.io/eyemind/examples/deck/research-snapshot-odrl) ·
[Package holiday](https://eyereasoner.github.io/eyemind/examples/deck/package-holiday-odrl) ·
[ODRL in detail](#odrl-in-detail)

### Decisions that can be revisited

![Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.](assets/book/checked-decisions/01-review.svg)

<p aria-hidden="true"><em>Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.</em></p>

In a fictional review of reflective roofs, one study reports cooling and a
replication is at first unclear. Then a corrected replication reports
cooling too. The [research evidence](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)
example gives an assessment as of each review date and names the exact
report used for each study. Keep the inputs, the question and the proof
together, and a colleague can check the decision without rerunning your
reasoning.

![Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.](assets/book/quoted-claims/02-boundary.svg)

<p aria-hidden="true"><em>Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.</em></p>

Keep what a report *says* apart from what the register *records*. In the
[quoted report](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)
example, each report is a quoted graph. Asking what a report claims opens
the quotation, while asking for the recorded score never does.

### Repairs that restore a service

When checkout is down, which repairs bring it back? The
[outage recovery](https://eyereasoner.github.io/eyemind/examples/deck/service-outage-recovery) example models what
each service needs: checkout needs the catalog and payments. It then lists
the repair plans that work and picks the cheapest. Take away one more
service and a loop appears, where payment waits for a risk check that would
need a signal from payment. A loop with no independent support restores
nothing, and the rules say so.

### Historical background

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

This part is for looking things up: every option of the command, the
library and its format APIs, the RDF formats and profiles in detail, what
to do when a program stops with an error, and how eyemind itself is tested
and released.

## Command line

Install with `npm install --global eyemind` on Node.js 22 or later.
From a checkout, use `node bin/eyemind.js` in place of `eyemind`.

```text
eyemind [OPTION ...] [FILE ...]
```

| Option | Meaning |
| --- | --- |
| (none) | Load the files, or standard input, as one program and print its conclusions. `.js` files and standard input are Logic Script, `.ttl`, `.trig`, `.nt`, `.nq`, `.rdf` (RDF/XML), `.jsonld` (JSON-LD), `.ndjson` (NDJSON-LD message log) and `.jelly` (Jelly) files RDF data, `.n3` Notation3, `.srl` a SPARQL RL rule set, `.jrl` [JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC), `.rq` a SPARQL query, `.le` Logical English in its declared language and `.pl` Prolog. A `.ru` request updates its RDF inputs and prints the resulting dataset. |
| `-p`, `--proof` | Print the proof instead. |
| `-c`, `--prove-and-check` | Generate a proof, check it, and print the checked answers with the report. |
| `--check-proof FILE` | Check a saved proof (`-` for standard input) against the program. |
| `--json` | With a checking mode, print the report as JSON. |
| `--goal GOAL` | Ask a question after forward reasoning. Repeat to ask several questions. |
| `--unused` | List the clauses that make no difference to the conclusions. |
| `--explain` | Explain LE answers in their own language or trace JRL answers to source statements and premises, from a checked proof. |
| `--review-le` | Review Logical English rules without evaluating them. Print warnings with file and line numbers on standard error. |
| `--tabling` | Table the calls of LE recursive rules that run backward (`tabled(Name, Arity)`), so a call met again waits for its answers instead of recurring. |
| `--stream-messages` | Run the rules, a SPARQL query or a SPARQL Update separately for each RDF message. Node reads the log incrementally from files, stdin or HTTP(S). With an RDF logic profile, eyemind closes the background graph once and specializes the rules to the message shapes. Logical English and ODRL read each message alongside the other inputs. |
| `--shacl-in FILE` | With `--stream-messages` and an RDF logic profile, trust the SHACL shapes in `FILE` to describe the messages: the rules are planned and specialized for them before the first message, and a closed shape drops triples of other properties. |
| `--shacl-out FILE` | With an RDF logic profile, plan only the rules that conclude triples the SHACL shapes in `FILE` describe, or what those rules read, and write only those triples. |
| `--stats` | Print reasoning statistics as JSON to standard error. |
| `--max-depth N`, `--max-iterations N`, `--max-inferences N` | Bound backward depth, forward rounds per stratum and goals started. See [Resource limits](#resource-limits) for defaults. |
| `--to FORMAT` | Write conclusions as `turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld`, `jelly`, `n3` (N3 only), `le` (LE in the input language), `pl` (Prolog only) or `eyemind`. SELECT and ASK default to `sparql-json` and also accept `sparql-xml`. SELECT also accepts `csv` and `tsv`. SRL, ODRL, RDF profiles, CONSTRUCT and DESCRIBE default to Turtle. JSON-LD Rules default to `json-ld`. LE, Prolog and N3 default to their own formats. Other runs and `--goal` default to `eyemind`. |
| `--all` | With RDF or N3 output, write the given data too. |
| `--program` | Print the program the inputs compile to. With `--to jrl`, export the supported compiled clauses as JSON-LD Rules. With `--to rq`, translate each rule of a `.srl` rule set to a SPARQL `CONSTRUCT` query. |
| `--odrl` | Validate and evaluate policies over the RDF inputs or over each message with the other inputs. [Chapter 13](#13-policies-evidence-and-decisions) covers combining ODRL with other profiles. |
| `--owl2rl` | Add the documented OWL 2 RL inference rules, including RDFS, and RDF conflict reports to RDF inputs. |
| `--qudt` | Normalize supported QUDT/CDT quantities, with source provenance. |
| `--skos` | Add positive SKOS Core entailments. |
| `--shacl` | Validate with SHACL shapes, Core, node expressions, SHACL-SPARQL and inference rules, compiled to LS, and write a standard validation report. |
| `--base IRI` | Resolve relative IRIs of the inputs against `IRI` instead of each file's location. |
| `--load-document FILE` | Make a local RDF document available under its file IRI to SPARQL Update `LOAD` and `USING`. Repeat for more documents. |
| `-v`, `--version`, `-h`, `--help` | Print the version or the usage. |

`--proof`, `--prove-and-check`, `--check-proof` and `--unused` are mutually
exclusive. `--json` needs a checking mode. `--goal` reads
each goal as a data document, with an array denoting conjunction. With
`--check-proof`, supply the original goals the proof answers.
Put each option's value immediately after it. Another option in that
position produces a missing-value error. With `--goal`, answers default to
eyemind terms. Use `--to` to request another output format.

With `--prove-and-check`, reasoning bounds and `--stats` apply to proof
generation. The command keeps the run's halt code when the proof checks.
If you supply a proof document as a program, a line starting with `step(`
or `called(` triggers an error that explains how to check the proof.

`--stats` writes `inferences` (goals started), `rounds` (forward rounds over
all strata), and `derived` (facts added during reasoning). `derived` excludes
source facts, query answers and `'false'`. A run that exceeds a reasoning
bound writes no conclusions to standard output, including answers found
before exhaustion.

| Exit code | Meaning |
| --- | --- |
| 0 | Success, including a valid proof check. |
| 1 | An error, printed to standard error as `eyemind: message`. |
| 2 | An invalid proof check. Standard output contains the check report. |
| 65 | The run concluded `'false'` and halted. |

### Reviewing Logical English rules

Run `eyemind --review-le program.le` to check a rule before evaluating it.
The review checks English rules for these patterns.

| Wording or rule structure | What to check |
| --- | --- |
| `a method` and `another method`, `an other method`, `a different method`, `a distinct method` or `a second method` | Both variables can have the same value. If they must differ, add an explicit inequality after both are introduced. A direct inequality in the rule's main conjunction suppresses the warning. |
| A conclusion variable absent from every condition | Check whether the conclusion uses the intended variable. A condition can refer to the variable if its value should be determined by the rule. |
| A conclusion variable absent from a branch of `or` | Check whether each alternative should constrain that variable. A condition shared by all branches can provide the missing reference. |
| A repeated introduction such as `a person` followed by `a person` | Both phrases use the same variable. Write `the person` for the same value or give the second variable a different name. |
| A phrase such as `the custmoer` close to the spelling of an earlier variable | A phrase that fails to refer to a variable can be read as a name. The review suggests a correction when it finds one close match. |
| `and` and `or` mixed at the same indentation | The connectives at that level combine from left to right. Use indentation or an explicit group to show how the conditions belong together. |
| The same variable occurs only in separate negated conditions | Each negation looks for any matching value independently. Introduce the variable in a positive condition to test a shared value. |

These warnings look at the rule as written. Other conditions can establish
distinctness, and a variable's presence in a condition alone does not show
that the condition determines its value. The review covers these patterns
in rules. It does not assess the author's intent.

The command exits successfully when compilation succeeds, including when it
prints warnings. It does not evaluate queries or write answers.

### JSON check reports

With `--json`, checking modes write a JSON object with the fields
`valid` (boolean), `claims` and `steps` (the numbers read), `answers` (the
claims' canonical texts, including unverified claims when `valid` is false),
`halted` (whether the claims contain `'false'`) and `failures` (a list of
`{detail, subject?}`, where `subject` is the canonical text of the term
concerned). Its variables keep the names the document gives them.

### Resource limits

The command defaults to a depth limit of 1000000. Logic Script inputs get
1000000 inferences and 1000 forward rounds per stratum. Compiled inputs,
including Logical English in every supported language, get 1000000000
inferences and 100000 rounds per stratum. Use `--max-inferences N` to set the
limit for the run.
Each supplied bound must be a positive integer no greater than
9007199254740991.

Arithmetic also limits integer growth. `pow(A, B)` with integer `B > 0` and
`abs(A) > 1` raises an error when `B` times the bit length of `A` exceeds
2^26. An integer left shift `shl(A, B)` raises an error when `B` exceeds
2^26. These limits protect the process from excessively large allocations.

Making a proof's call tables is bounded per question by the smaller of the
run's inference limit and 500,000 calls plus answers, and by 8,388,608 UTF-16
code units of answer text. Completing a tabled call the run did not finish
may spend as many extra inferences as the run itself did, at least 10,000
and at most that count limit. If the certificate needs evidence
beyond these bounds, `--proof` reports an error. A plain run can still
give the answers.

### Unused clauses

eyemind marks clauses that no recorded derivation cites as unused. For
clauses reachable from a negation or collection, eyemind omits each in turn
and checks that the conclusions and halt code stay the same and that the
run succeeds. Each omission preserves the numbering of the remaining
clauses and therefore their Skolem witnesses.

The report lists each unused clause in source order as
`unused(line(L), Display)`. `L` is the line of the statement, of its
`facts_from` call or of the rule that generated it. `Display` is the
clause as it appears in the proof. The command exits with code 0 even
when the program concludes `'false'`.

The report describes one run and its recorded derivations. If a
conclusion has two derivations, removing either may be harmless on its
own, while removing both can change the answer.
[Try it with a proof](#checking-the-translation) ·
[Clause displays](https://eyereasoner.github.io/eyemind/LS-SPEC#102-steps)

![Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.](assets/book/javascript/01-library.svg)

<p aria-hidden="true"><em>Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.</em></p>

## JavaScript library

Install the package with `npm install eyemind`.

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

`run(program, options)` accepts `goal`, `goals`, `proof`, `maxDepth`,
`maxIterations` and `maxInferences`. The result exposes answer terms
(`conclusions`), rendered `answers` and `bindings`, `inferred` facts,
`stdout`, `proof`, `proofReport`, `stats` and `haltCode`. Exceeding a
reasoning bound throws an `EyemindError`.

Use `loadSources([[text, filename], ...], io)` for multiple Logic Script
files. Pass `nodeIO` from `eyemind/node` to allow `facts_from(path)` to
read files. `checkProof(program, document, { goals })` checks a proof.
`checkReport` formats the report, and `readTerm`, `readTerms` and
`write` read and write canonical terms.

`compileLe([[text, filename], ...], io)` and
`compilePl([[text, filename], ...])` return a Logic Script `program` and
standalone JavaScript `text`. Pass the compiled result with the run's
result to `writeLe(result, loaded)` or `writePl(result, loaded)`.
`explainLe(loaded, proof)` checks a proof before explaining the answers
in the document's language. `sparqlUpdate(request, { quads, namedGraphs,
load })` applies a SPARQL Update request to a dataset, with a resolver for
the documents it loads.

## Format and profile APIs

| Import | Gives |
| --- | --- |
| `eyemind/rdf` | `parseRdf(text, { format, base })` and `writeRdf(quads, { format, prefixes })`, RDF to and from eyemind terms |
| `eyemind/messages` | `parseRdfMessages(text)`, `RdfMessageReader` and `writeRdfMessages(messages)`, for RDF Message logs |
| `eyemind/formats` | `loadInputs(inputs, io, options)` and `loadMessageReasoner(inputs, io, options)`, the command line's loading of `[text, name]` inputs with the options of the RDF profiles, such as `{ qudt: true, shaclIn, shaclOut }` |
| `eyemind/cli` | `main(argv, io)`, the command line itself, with `io` as in `eyemind/node` |
| `eyemind/qudt` | `unitConversion(from, to)` and `quantityKinds(unit)`, from the QUDT catalog of `--qudt` |
| `eyemind/shacl` | `shaclRules(quads, shapes)`, the triples SHACL inference rules infer, and `shaclOrder(shapes, { context, nodeShape, propertyShape, role })`, a SHACL UI ordering: `'presentation'`, `'role'` or `'columns'` |
| `eyemind/entailment` | `rdfEntails(premise, conclusion, { regime, datatypes })`, whether one graph entails another under `'simple'`, `'RDF'` or `'RDFS'` entailment with the recognized datatypes, as `{ entailed, inconsistent }` |
| `eyemind/rdfc` | `canonicalize(quads, { hash })`, RDF Dataset Canonicalization (RDFC-1.0) with SHA-256 or SHA-384: the canonical N-Quads and the identifiers issued |
| `eyemind/sparql` | `loadSparql(text, { data, base, load })`, a SPARQL query compiled over RDF quads with its `nativeProgram`; `sparqlResult(loaded.query, run(loaded.nativeProgram))` gives its rows, boolean or triples, and `writeSparql(loaded.query, result, { format })` its results |

To run JSON-LD Rules, pass the `.jrl` sources and their RDF data to
`loadInputs`. Run `loaded.program`, and use
`writeConclusions(loaded, result, { format: 'json-ld' })` from
`eyemind/formats` to serialize the resulting dataset. `loaded.text` contains
the generated Logic Script. [JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC)

`unitConversion` takes two QUDT unit IRIs and returns `{ scale, offset,
dimensionVector, sharedQuantityKinds }`, where a value in the second unit is
the value in the first times `scale` plus `offset`, or `null` when either unit
is unknown or the dimensions differ. An empty `sharedQuantityKinds` marks a
conversion between quantity kinds, such as from irradiance to radiance, that a
caller may refuse.

## RDF formats

`.ttl`, `.trig`, `.nt`, `.nq`, `.rdf` (RDF/XML), `.jsonld` (JSON-LD) and
`.jelly` (Jelly) files are read with the formats' own grammars, as data:
their quads become `rdf(Subject, Predicate, Object, Graph)` facts.
`--to turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld` or `jelly`
writes the conclusions back; Turtle, N-Triples and RDF/XML refuse named
graphs, which they cannot hold, and JSON-LD refuses triple terms.
[Jelly](https://w3id.org/jelly/) is a binary format of Protocol Buffers,
read and written without a library: eyemind reads Jelly-RDF 1.2 (the column
layout) and Jelly-RDF 1.0 and 1.1 (the row layout), and writes Jelly-RDF 1.2. JSON-LD follows the JSON-LD 1.2 draft of
the Processing Algorithms and API, in the processing mode `json-ld-1.2`, or
`json-ld-1.1` or `json-ld-1.0` through `parseRdf` of `eyemind/rdf`, which also
takes `expandContext`, `rdfDirection` and `produceGeneralizedRdf`; a JSON-LD
context that is not in the document is read from its file, or fetched as
Notation3 documents are. JSON-LD keeps a base direction only with its
`rdfDirection` option, as the specification has it. `writeRdf` writes
expanded JSON-LD, with the `useNativeTypes`, `useRdfType` and
`rdfDirection` options.

| RDF | eyemind term |
| --- | --- |
| IRI | `iri('https://example.org/bob')` |
| Blank node | `bnode(Scope, Label)`, the scope naming the file |
| `xsd:integer` with a canonical lexical form | an integer, `42`, exact at any size |
| Other literal | `literal('1.50', datatype(Iri))`, or `literal('chat', lang('fr'))`, with an optional direction |
| Triple term | `triple(S, P, O)` |
| Default graph, named graph | `'default_graph'`, `iri(Name)` |

RDF Message logs can use Turtle, TriG, N-Triples, N-Quads, RDF/XML,
NDJSON-LD or Jelly. With `--stream-messages`, the reasoner uses each
message as it arrives alongside the background graph. Notation3 rules
run over the same data.
[RDF Messages and streaming](#12-messages-that-keep-coming) ·
[Notation3 rules](#notation3)

## RDF profiles in detail

- `--owl2rl` adds the RDFS and [OWL 2 RL](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs)
  rules, including the datatype map of its table 8: value equality and
  difference, membership across lexical forms, and ill-typed literals for the
  XSD numeric, string, temporal and binary types, `rdf:PlainLiteral` and
  `rdf:XMLLiteral`. XML literal validation checks well-formed content and
  namespaces. Equality and difference for XML literals use their lexical forms.
  It reports contradictions as `ent:Conflict` records
  instead of inferring everything from them, and passes all 273 cases of the
  [MobiBench](https://github.com/william-vw/mobibench) OWL 2 RL suite.
- `--qudt` normalizes QUDT quantity values and CDT literals to SI units from
  an offline catalog adapted from [QUDT.org](https://qudt.org/) (CC BY 4.0):
  `"36 km/h"^^cdt:speed` yields `"10.0 m/s"^^cdt:speed`. Input metadata adds
  units: with `qudt:conversionMultiplier` and `qudt:hasDimensionVector`,
  composed from QUDT units with `qudt:hasFactorUnit` and an optional
  `qudt:factorUnitScalar`, derived from `qudt:prefix` and `qudt:scalingOf`,
  or aligned with `owl:sameAs` or `skos:exactMatch`, which are symmetric and
  read in either direction, or with `qconv:alignedQudtUnit` from the local
  unit to the QUDT one; a local `qudt:symbol` or `qudt:ucumCode` then names
  the unit in a CDT literal. The
  other units of the QUDT unit vocabulary with a fixed conversion, such as
  `unit:W-PER-M2`, come from an offline catalog that `tools/qudt-catalog.js`
  generates from a QUDT release, also by the UCUM code of a CDT literal. A
  unit of a dimension without a CDT datatype normalizes, as a `cdt:ucum`
  literal, to a coherent SI unit of the catalog chosen from the unit alone, so
  separate runs agree: one that shares a quantity kind with it (QUDT's, or
  those the input states with `qudt:hasQuantityKind`), then one of SI base
  units, then the one with the fewest UCUM factors. So kW/m² is W/m² in any
  run, and a radiance stays W/(m²·sr). A property can choose another unit
  with `qconv:normalizationProfile`. That profile supplies `qconv:targetUnit`,
  `qconv:targetUcumCode` and `qconv:datatype`.
  `qconv:unresolvedUnit` reports quantity values whose units lack a usable
  conversion, including composed units whose multipliers are zero or
  overflow binary64.
- `--skos` adds positive [SKOS Core](https://www.w3.org/TR/skos-reference/)
  entailments, without integrity checks or SKOS-XL.
- `--shacl` compiles shapes to LS and writes a standard `sh:ValidationReport`.
  It implements SHACL Core, including list, reifier and targeting
  constraints and `sh:condition`, SHACL node expressions with the
  `sparql:` functions and custom functions, and SHACL-SPARQL: `sh:sparql`
  constraints, SPARQL-based constraint components with ASK and SELECT
  validators, select and SPARQL expressions, and SPARQL calls of the
  functions a shapes graph declares. The SPARQL query compiler turns each
  query into goals over the working graph. A pre-bound variable such as
  `$this` is replaced by its value in every group of the query, subqueries
  included. A query with `MINUS`, with `VALUES` or `AS` for a pre-bound
  variable, or with `SERVICE` is rejected. A solution that binds `?failure`
  to true stops validation without a report. When the shapes graph names
  `sh:RulesEntailment` or a rule set as its `sh:entailment`, the SHACL
  inference rules run first and the data with their inferences is validated:
  SPARQL rules, SPARQL rule templates and triple rules, by layer, order and
  run-once rule, with expected predicates, temporary triples and the base
  graph as the named graph `urn:graph:base`. Each group of rules of one order
  is one LS run over the graph as it is when the group starts. All 609 cases
  of the W3C SHACL 1.2 suite pass: Core, node expressions, SHACL-SPARQL,
  inference rules and UI ordering. Recursive shapes are not supported.

## ODRL in detail

`--odrl` evaluates a snapshot of ODRL policies, candidate requests and their
state of the world, selected by an `eval:Evaluation` resource: one Turtle
file, or the union of several RDF inputs. The
report gives each request's decision (`Allowed`, `Prohibited`,
`NotApplicable` or `Undetermined`) and the permission/prohibition conflicts.
Each rule has one assignee, action and target. The snapshot compares state
properties with scalar or DPV category constraints and combines constraints
with `odrl:and`, `odrl:or` or `odrl:xone`. Permissions can require duties,
with fulfillment evidence attached to each request.

With `--stream-messages`, each RDF Message of a log, such as a Jelly stream,
joins the other inputs as a snapshot of its own and gets its own report: the
policies can be a background file and each message a request with its
evaluation and state of the world. See the
[research requests](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl) deck.

`--odrl` combines with `--owl2rl`, `--skos`, `--qudt` and `--shacl`, though
then not with `--stream-messages`, `--shacl-in` or `--shacl-out`. The
snapshot then reads the given triples, what the profiles entail about each
request's state, such as an observation a property chain derives, and entailed
SKOS links between categories, such as a `skos:broadMatch` to DPV. Other
entailments, such as an `rdfs:Resource` type for every node, stay out of the
snapshot, whose validation would reject them. The output is the ODRL report
with the profiles' own reports, such as a SHACL validation report.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| `operators do not apply to terms` | Write `add(X, 1)` or `gt(X, 1)` instead of `X + 1` or `X > 1`, and `[g1, g2]` for a conjunction. |
| `true is not a term` | JavaScript decided `1 < 2` itself; write `lt(1, 2)`. |
| `fcat(...) on its own states nothing` | Wrap it in `fact(...)` or fix the spelling. |
| `negation requires a goal whose variables are bound` | No goal of its body binds the variable it names: bind it, or use `_`. |
| `unstratified negation or collection dependency` | A negation or collection depends on its own conclusion; see [why negation and collection are safe](#2-what-is-not-there). |
| `exceeded max_depth` or another bound | A left-recursive backward rule can exhaust the depth bound. Use a forward rule, `tabled(Name, Arity)` in LS, `--tabling` for LE, or `:- table name/arity.` in Prolog. An otherwise finite run may need a higher bound. |
| `the called variable p must be bound` | In goal text a bare name is a variable; write `p()` or `'p'`. |
| `this is a proof document, not a program` | Check it with `--check-proof PROOF PROGRAM`. |

## Testing and releasing

![Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.](assets/book/development/01-tests.svg)

<p aria-hidden="true"><em>Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.</em></p>

### Run the tests

`npm test` runs the unit, example, conformance, command-line and
playground tests, plus upstream suites. Set `CHROME` to the Chrome
executable for browser tests. On a small machine, cap the full run:

```sh
systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test
```

Run `npm test -- -k skolem` to select by test name or
`EYEMIND_PROPERTY_SCALE=20 npm test -- -k properties` for more generated
cases; a `-k` run leaves out the upstream suites, so it answers in seconds.
`npm test -- w3c` runs only the upstream suites and writes their EARL reports. To mutate every eligible saved proof, run
`EYEMIND_PROOF_FORGERIES_ALL=1 npm test -- unit -k 'a forged proof of examples'`.
`node test/browser.mjs` runs the extended browser workflows as well. A
`-k` filter can select one of those workflows through `npm test`.

Example tests compare saved conclusions and proofs and check each saved
proof. After an intentional example change, regenerate its files with
`node tools/update-examples.js [NAME ...]` and review the diff.

### Upstream suites and benchmarks

`npm run sync` refreshes the upstream suites in `.cache/`, the QUDT
catalog and benchmark inputs, and records their revisions in
`test/upstream.json`. GitHub Actions keeps the suites of `.cache/` between
runs, keyed on that file, so a run fetches them again only after a sync
changes it. A full test run writes `REPORT.md`. Every run
without `-k`, and `npm test -- w3c`, refreshes the W3C EARL reports.
CI runs `npm test` on Node.js 22 and 24, and on Node.js 24 it runs every
command-line case through the `eyemind` command (`EYEMIND_CLI_ALL=1`). `npm run bench` runs the
RDF reasoning and Jelly codec benchmarks.
[Upstream test inputs](https://github.com/eyereasoner/eyemind/blob/main/test/UPSTREAM.md) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Benchmarks](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md)

Each language suite accepts `--command` to test another implementation.
[Logic Script](https://eyereasoner.github.io/eyemind/conformance/) ·
[Logical English](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Prolog](https://eyereasoner.github.io/eyemind/pl-conformance/)

### Publish a release

From a clean checkout, run `./release patch "Describe the changes"`.
The script checks out and updates `main`, tests, bumps the version,
refreshes the release reports, and pushes the release commit and its
annotated tag. The workflows publish the site, GitHub release and npm
package; the npm workflow installs the packed package and runs an example
from it before publishing, since the release script and CI test the commit. Use `node tools/submit-reports.js --dry-run` to inspect the EARL
submissions before opening the W3C pull requests.
[EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md)

To publish an existing tag, run the **Publish to npm** workflow manually with
the release tag. Select **Verify the package without publishing** for a
dry run. [npm publishing workflow](https://github.com/eyereasoner/eyemind/blob/main/.github/workflows/publish-npm.yml)

