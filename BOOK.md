# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> The Art of eyemind

```text
Title:      The Art of eyemind: Rules, Answers and Proofs Anyone Can Check
Version:    eyemind 1.0.44
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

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
compares the answers and each step of the proof with Quill’s program.

Start with [the first program](#1-a-program-is-a-little-theory), try
[Logical English](#4-logical-english) if you prefer to write rules in
sentences, or go straight to the [contents](#contents).

Each numbered chapter closes with two sections of background. The first
explains how the technology works inside, for readers who want to know.
You can skip it without losing the thread. The second is a short history
of where its ideas came from. Along the way you will meet Euler's bridges, Alcuin's goat,
Markov's vowels and Kowalski's work on statutes. The title is a nod to
Sterling and Shapiro's *The Art of Prolog*, which taught a generation to
read a rule first as a statement and only then as a computation.

## How eyemind works

<figure>
<img src="assets/diagrams/eyemind-workflow.svg" alt="How eyemind produces answers and checks proofs" width="560">
<figcaption aria-hidden="true">How eyemind produces answers and checks proofs</figcaption>
</figure>

1. **Read the inputs.** A Logic Script file states facts, rules, and questions
   in JSON-LD. Reading the file gives eyemind the statements it uses for
   reasoning. eyemind compiles inputs such as Logical English,
   Prolog, Notation3, and SPARQL into Logic Script. RDF inputs supply data
   for the program. RDF profiles can add inference or validation rules.
2. **Find the answers.** Forward rules derive facts from available
   premises. Backward rules work from a question toward the goals that
   can answer it. The writer puts the answers into the chosen output
   format. When requested, the reasoner also records a proof.
3. **Check the proof.** The checker uses the original program and the
   proof to verify the claimed answers and the evidence they depend on.
   It writes a check report. A saved proof can be checked in a separate
   run with the same inputs.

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
let you run individual cases for Logic Script, Logical English and Prolog.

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

## Contents

- [How eyemind works](#how-eyemind-works)
- [Getting started](#getting-started)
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
  - [How eyemind is developed](#how-eyemind-is-developed)

# Part I — Reasoning you can check

We’ll follow a single question from a fact and a rule to an answer.
Then we’ll ask what happens when a fact is missing, and how someone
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
`and` lists the goals that must hold together.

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

### Forward and backward

![Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.](assets/book/logic-script/01-directions.svg)

<p aria-hidden="true"><em>Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.</em></p>

A **forward rule** starts from the facts. With `implies`, eyemind adds
conclusions round by round until a round adds nothing new. Think of a
map of routes. Even if a road leads back to its starting point, the
search for connected places ends because each pair is added only once.

A **backward rule** starts from a question. With `implied_by`, eyemind
waits until it needs the conclusion. It then tries the rules in the
order written, following each possibility depth first. This suits tasks
such as taking a list apart or computing a value from given numbers.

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

### Numbers that keep their word

![Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.](assets/book/logic-script/07-numbers.svg)

<p aria-hidden="true"><em>Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.</em></p>

In Logic Script, operators such as `+` and `>` do not build terms. You
write arithmetic as terms instead, `is(Y, add(X, 1))` and `gt(X, 1)`, and
if you write `X + 1` the program stops with a message telling you what to
write. In return, integers are exact at any size, a number is a float only
when you write `float(N)`, and integers and floats are never silently
converted into each other. Logical English and SPARQL use exact decimals,
so 0.1 plus 0.2 is exactly 0.3. eyemind computes `exp`, logarithms,
trigonometric functions and `pow` of floats itself rather than asking the
computer's math library, so a float result is the same on every computer and
a saved proof checks on any of them.

### Words, text and data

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
`once` keeps only the first answer.

Data that you don't trust can be read without being run. `facts_from`
and its JSON-LD spelling `FactsFrom` read terms as facts. Use them to read
another run's logical conclusions, proof or check report. Proof records
are wrapped as `proof_record(Record)` facts so rules can inspect them.
[Audited grants](https://eyereasoner.github.io/eyemind/examples/deck/audited-grants) ·
[Goals and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### Rules that make rules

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

### Rules that read rules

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

### Technical background

To apply a rule, eyemind compares terms by *unification*. Matching
`human(X)` with `human('socrates')` binds `X` to `'socrates'`, and that
value then holds everywhere in the rule. Two compound terms unify when their
names and number of arguments agree and their arguments unify one by one. A
variable never unifies with a term that contains it. This *occurs check*
rules out infinite terms such as an `X` that equals `f(X)`.

Backward rules drive a search. eyemind takes the first goal, tries the facts
and rules that could answer it, and goes on with the next goal. When a goal
has no more candidates, it returns to the latest choice, undoes the bindings
made since then and tries the next one.

Forward rules work in rounds. Take the rule that a path followed by an edge
is a path again. Joining all paths with all edges in every round would find
the same results over and over. eyemind evaluates *semi-naively*: a rule
fires again only for combinations with at least one fact that is new since
its last turn. Indexes on the arguments of facts find the matching ones
without reading them all.

When does this end? With a finite number of facts and rules that only pass
on known values, there are finitely many possible facts, so the rounds run
dry. A rule that computes new numbers or creates new individuals can go on
for ever. No method can tell in advance for every program, which is why
there are [resource limits](#resource-limits).
[Goal search and forward evaluation](https://eyereasoner.github.io/eyemind/LS-SPEC#8-evaluation-and-conclusions)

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

An order is ready to ship. Can it leave the warehouse? The answer
depends on whether anyone has placed a hold on it.

In Logic Script, `not(hold(Order))` succeeds if the search for a hold
on that order finds no answer. To see *all* the orders on hold, use
`findall(Order, hold(Order), Orders)`. It collects the answers in the
list `Orders`.

![Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.](assets/book/logic-script/02-negation.svg)

<p aria-hidden="true"><em>Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.</em></p>

What if another rule can still put the order on hold? Before testing
for absence or collecting answers, eyemind finishes deriving the facts
that the test or collection depends on.

Some rules make that impossible. Suppose `implies(not(q), p)` lets us
conclude `p` when `q` is absent, but `implies(p, q)` immediately gives
us `q` again. eyemind rejects this program.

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

Some programs negate along a cycle and still have one clear meaning. A
rule with a variable in every position, such as `implies([rdf(P, 'spo',
Q), rdf(X, P, Y)], rdf(X, Q, Y))`, can produce facts for any relation, so
the rules cannot be put in a simple order. eyemind still accepts such a
program when it is *chain-stratified*: no chain of rule applications
starting from a rule with a negation can make one of its negated goals
true without also triggering a `contradiction`. The rules then run in
ranks, and the program has exactly one stable model, a single consistent
set of conclusions.
[The Nixon diamond](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond) ·
[Chain stratification](https://eyereasoner.github.io/eyemind/LS-SPEC#64-chain-stratification)

### An empty field is not a no

![Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.](assets/book/incomplete-records/01-register.svg)

<p aria-hidden="true"><em>Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.</em></p>

Real records have gaps. In the [unknown
facts](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le)
example, a register confirms that no decision has been made on an
application, records a partner code, and says nothing about the rents. The
rules keep these three cases apart. The decision is *absent*, because the
register says there is none. The partner code is *known*. The rents are
*unknown*, and treating an unknown rent as zero would quietly produce
wrong answers.

![Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.](assets/book/incomplete-records/02-known-test.svg)

<p aria-hidden="true"><em>Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.</em></p>

Some questions can be answered anyway. If a test is known to be false,
then "the rent is high *and* the test holds" is false whatever the rent
is. If a test is known to be true, then "the rent is high *or* the test
holds" is true. Every other question waits, and the example lists exactly
which missing fields each calculation needs. Add the applicant's rent and
one more answer falls into place, while the comparison of the two rents
still needs the partner's rent.

### Technical background

Without negation, more facts can only lead to more conclusions, so the order
of the work does not matter. Negation changes that. An order without a hold
ships, and one new fact about a hold withdraws the conclusion.

So eyemind first determines who depends on whom and gives each rule a
*rank*. A rule ranks at least as high as the rules that supply its ordinary
premises, and strictly higher than the rules behind a goal it negates or
collects. Lower ranks finish first. In the warehouse, everything about holds
ranks below the rule for shipping, so `not(hold(Order))` is asked only when
no further hold can appear.

The rejected pair from this chapter shows when no ranks exist. The rule from
`not(q)` to `p` puts `p` above `q`. The rule from `p` to `q` puts `q` at
least as high as `p`. Both cannot be true. The dependencies are compared on
whole goals, not only on names: a rule about `status(X, 'open')` need not
wait for one about `status(X, 'closed')`.

Chain stratification looks closer when ranks fail. It asks which sequences
of rule applications could really start from a negation and end by
overturning it. If there are none, the rules can still be put in an order.
The test is cautious: it may refuse a program that has a clear meaning, but
does not accept one that lacks it.

Absence also needs evidence in a proof. For a goal that rules could answer,
the proof lists all its answers, here none. Checker goes through the rules
for that goal and confirms that the list is complete.
[Dependencies and stratification](https://eyereasoner.github.io/eyemind/LS-SPEC#61-dependencies-and-stratification)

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

Suppose Mind sends you a proof. What else do you need to check it?
The proof cites clauses by number, so you need the exact program that
gave those numbers their meaning.

Try it with the small Socrates program in `test/programs`. The first
command saves the proof. The second reads it back and checks it against
the same program.

```sh
eyemind --proof test/programs/socrates.jsonld > proof.js
eyemind --check-proof proof.js test/programs/socrates.jsonld
```

### What a proof holds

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

Checker then answers the question again, one level at a time, taking the
answer to every inner call from its table in the certificate. It checks
each table the same way, so a wrong table shows up as a disagreement. It
also requires every list of derived facts to be complete under the rules,
so a missing fact shows up too, and it replays each recorded rule firing
from scratch. When an answer depends on the order in which facts were
derived, as a `findall` or a `once` over them does, Checker also reruns the
rounds of the forward rules that derived them, over the listed facts, and
requires each list to be in the order those rounds derive it. Checker
writes its report as a document as well:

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
that are not ground, eyemind refuses to give a proof rather than hand you one that has not been
checked.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

### Questions, halts and limits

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
[JSON check reports](#json-check-reports) ·
[Resource limits](#resource-limits)

### Proofs as JSON-LD

A proof can also be written as a JSON-LD document, with `--proof --to ls-jsonld`.
The JSON-LD document holds the same proof statements in the same order.
Each term is written in canonical text. The document can be stored with the
data it justifies, queried with SPARQL, or canonicalized and hashed.
`--check-proof` reads either serialization. For JSON-LD it parses each term
separately before checking the proof. With `--to ls-jsonld`,
`--prove-and-check` and `--check-proof` write a JSON-LD check report with an
EARL outcome of `earl:passed` or `earl:failed`.
[Proofs and check reports in Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#23-json-ld-proofs-and-check-reports)

### Checking the translation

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
[Unused clauses](#unused-clauses)

### A checker for AI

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

### Proofs that keep secrets

A city needs to know whether Ana’s income falls below a threshold.
Does it need to know the amount? With [selective disclosure in Logic
Script](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure), Ana can
show that she qualifies without sending the amount.

Three LS programs take part. Each is a `.jsonld` document of type
`Program`. Each makes one request. Ana and the issuer each have a key pair,
made with `GenerateKey`.

1. The **issuer** uses `Issue` to sign ground `Fact` statements about Ana. The private
   credential includes her income and the opening of its commitment. It is
   bound to Ana's public key and valid for a stated period.
2. The **holder** uses `Present` to prove a ground goal under public `BackwardRule`
   statements. Ana sets `"neverReveal": ["income"]` and
   `"neverUse": ["address"]`. The LS solver considers up to 64 proofs
   to depth 32. Among those allowed, it minimizes the number of cited
   claims plus hidden comparisons. Ana's key signs the result, with the name
   of the city and the nonce it sent her.
3. The **verifier** uses `Verify` to check the same goal against its own public rules,
   trusted issuer keys, name and nonce. It checks each signature, period, claim,
   inference and range proof without searching. An issuer withdraws
   credentials with `Revoke`, and the verifier can demand its current list.

Try the [eligibility example](https://eyereasoner.github.io/eyemind/examples/deck/private-eligibility).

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

The policy hides direct integer arguments. Other arguments, the holder’s
name and the issuer remain visible. Credentials and key pairs are private.
A copied credential is useless without Ana's key, and a presentation
serves one verifier, once.

**Rules can calculate with hidden numbers.** A comparison may add, subtract and
negate them, multiply them by public numbers, and set one against
another. In the [tenancy example](https://eyereasoner.github.io/eyemind/examples/deck/private-rent),
an agency asks for a wage, less the repayments on loans, of at least three times
the rent: `ge(sub(W, L), mul(3, R))`. The employer signs the wage and the
credit register the repayments. The agency learns

```text
%   wage('holder', V1), from bakery
%   repayments('holder', V2), from credit-register
%   V1 - V2 >= 1950
```

Products of two hidden numbers and other arithmetic are refused. An issuer
signs integers from -(2^53 - 1) to 2^53 - 1 only, so that no sum can go
round the end of the number range and pass for another. A comparison takes a
few tenths of a second to prove and to check, and about 20 kB.

**A credential can serve once.** Verifiers who compare notes recognize a
credential they have both seen. `GenerateKey` with `"count": 10` makes a
batch of ten key pairs. The holder sends the public ones to each issuer, whose
`Issue` with `holderKeys` signs the same facts once for each key. The
facts call their subject `holder`, and the period covers whole days, because a
name or an odd second would link the credentials again. `Present` takes the
batches and every earlier presentation, and uses a key that none of them shows.

```sh
eyemind present.jsonld keys.json wage.json debts.json earlier-1.json earlier-2.json
```

An issuer can still recognize the credentials it signed.
The [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model)
lists what else is protected and what is not. The cryptography is unaudited and
uses variable-time arithmetic. Use only demonstration data.

### Technical background

Finding a proof and checking one are different kinds of work. Mind has to
discover which rules lead somewhere. Checker receives lists that are said to
be complete, and only has to confirm that one more step adds nothing. If
every rule applied to the listed facts gives a fact that is already listed,
none is missing. The recorded firings show the other half: each listed fact
was really derived, and none of them rests on itself.

A proof that keeps a secret needs more. Before signing, the issuer replaces
Ana's income by a *commitment*, computed from the number `v` and a large
random number `r`:

```text
C = vG + rH
```

`G` and `H` are fixed points on an elliptic curve. The commitment works like
a sealed envelope. It tells nothing about `v`, because every other number
would fit with some other `r`. And nobody can later open it to a different
number, unless they can solve the discrete logarithm problem on this curve.
The issuer signs a list of hashes, one for each fact with its envelopes, so
Ana can show one fact and keep the others to herself.

Envelopes can be added without opening them. From the one around Ana's
income, anyone can compute an envelope around `34999 - income`. That number
is zero or more exactly when the income is below 35,000. The arithmetic goes
round like a clock with an enormous number of hours, on which a negative
number looks like a gigantic positive one. So Ana shows that the number fits
in 54 binary digits, which such a gigantic number would not. The 54 follows
from the range of numbers that issuers sign, and says nothing about her
income.

She seals each binary digit in an envelope of its own. The city multiplies
each by its power of two, adds them up, and checks that the total is the
envelope it computed itself. Ana then proves that each small envelope holds
a 0 or a 1, without saying which. For either value she could answer a random
challenge about the envelope. She answers one honestly and makes up the
other, which works only if she picks that challenge in advance. The two
challenges must add up to a hash of what she has already fixed, so she can
make up one but not both, and the city cannot tell which.

Only the comparison is proved in *zero knowledge*. The facts that Ana
chooses to show are readable, and a city that asks about ever lower limits
can narrow her income down. The city trusts the issuer, its own rules,
Checker and the mathematics, but not Ana or her software.
[Selective disclosure in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure)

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

In 2020 Patrick Lewis and his colleagues combined a language model with
retrieval from documents, and named providing provenance for its decisions
as an open problem. The same year Artur d'Avila Garcez and Luis Lamb argued
that trust and accountability in AI call for reasoning and sound
explanation to be integrated with learning, which they called the third
wave of neurosymbolic AI. A checked proof is one answer to both: the
provenance of each conclusion, in a form anyone can verify.
[Lewis et al., *Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks*](https://arxiv.org/abs/2005.11401) ·
[Garcez and Lamb, *Neurosymbolic AI: The 3rd Wave*](https://arxiv.org/abs/2012.05876)

In 1985 Shafi Goldwasser, Silvio Micali and Charles Rackoff conceived
zero-knowledge proofs, which convey nothing beyond the truth of what they
prove. LS range proofs are of that kind, over Pedersen commitments,
which hide a value information-theoretically. The W3C Verifiable
Credentials Data Model v2.0, a Recommendation since May 2025, names the
issuer, holder and verifier roles in this example, and calls a
holder's fine-grained choice of what to share selective disclosure.
Also in 1985, David Chaum proposed in *Security without Identification* that
people be known by a different pseudonym to each organization, even one
used a single time.
[Chaum, *Security without Identification*](https://www.cs.ru.nl/~jhh/pub/secsem/chaum1985bigbrother.pdf) ·
[Zero-knowledge proof, History](https://en.wikipedia.org/wiki/Zero-knowledge_proof#History) ·
[Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme) ·
[Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/)

# Part II — Rules in human words

How close can a rule stay to the words of a law? We’ll write rules in
Logical English, available in ten languages, then follow a citizenship
case through its exceptions. The last chapter asks similar questions in
Prolog and shows what changes when answers form a set.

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

### One program, ten languages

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

### Answers that explain themselves

![Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.](assets/book/logical-english/02-explain.svg)

<p aria-hidden="true"><em>Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.</em></p>

`--explain` first checks the proof. Then it fills in the document's own
templates with the values recorded in the proof, so the reasons are
written in the language of the rules:

```text
% requête mortels
Socrate est mortel
    car Socrate est un être humain.
```

### A case in Dutch: mobiliteitsdossiers

The
[mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
example assesses fictional dossiers for a reserved parking space and an EU
disability card. A dossier is *incomplete* when a required score is
unknown, *not eligible* when a known score is too low, and *eligible*
otherwise. Milan has no score yet for using public transport. The rule
that finds a missing score uses a negation, which holds only when no score
at all is on record; a score of 0 would count as a known score:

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

### Rules that recur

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

### Data from the Web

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

### Quantities and equations

The [Heron's
formula](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)
example compares two formulas using exact integers before it takes a
square root. A quantity model goes further and makes units part of the
declarations. In the
[pendulum](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)
example, a length given in centimetres is converted to metres, `compute T
: time = 2 * pi * sqrt(L / g)` declares a formula and the dimension of its
result, and two tolerances test the answer: the looser one passes and the
tighter one fails. The proof traces each value from the measurements to
the checks.
[Quantity models](https://eyereasoner.github.io/eyemind/LE-SPEC#21-quantity-models)

### Reviewing and translating

`eyemind --review-le` reads the rules without running them, and flags
wording that often hides a mistake: `another person`, which may still be
the same person; a variable in the conclusion that no condition mentions;
`and` and `or` mixed at one level of indentation; or a misspelling such as
`the custmoer`, which would quietly be read as a name. To translate a
document into another language, translate the templates first, then name
shared variables with letters, such as `P`, `O` and `K`, so that each rule
keeps its shape in every language. Finally, compare the compiled programs
with `--program`: a faithful translation compiles to the same program.
[Reviewing Logical English rules](#reviewing-logical-english-rules)

### Someone exists

In a fact, `a person likes cats.` means that *everyone* likes cats. `some
person likes cats.` means instead that *someone* does, without saying who.
In the same way, `Ann has some parent as parent.` can follow from a rule
without naming the parent. Each language has its own words for this, such
as `iemand`, `alguém`, `quelqu'un` and `jemand`. Here eyemind departs from
Logical English 2, which reads `some` in a fact in the same way as `a`; a
program that names its individuals gets the same answers in both.
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)

### Logical English 2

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

### Technical background

Logical English is read by structure and not by guesswork: no language model
is involved, and the same text always gives the same program. Each template
becomes a predicate, named after its fixed words, with an argument for each
place between asterisks. The Socrates rule compiles to this, with the
notation simplified:

```js
implies([is_a_type_of(Thing, Class), is_a_subclass_of(Class, OtherClass)],
  is_a_type_of(Thing, OtherClass))
```

To read a sentence, eyemind looks for the template whose fixed words occur
in it in the right order. What stands between them fills the places. A
phrase such as `a class` introduces a variable, `the class` refers back to
it, and `the other class` belongs to `another class`. Any other phrase, such
as `Socrates`, is a name. This is why a misspelled `the custmoer` can pass
for a name, and why `--review-le` looks for it. The layout has meaning too:
the indentation of `and` and `or` decides which conditions belong together.

The ten languages share this compiler. What differs is the vocabulary, the
word order and the way numbers and dates are written. That is why a faithful
translation can be recognized by its compiled program.

Decimals stay exact because each is kept as a whole number with a scale:
2.35 is 235 with two decimal places. The rules for calculating with them are
part of the program, so a proof covers the arithmetic as well.

`--explain` goes the other way. It takes a checked proof, looks up the
template of each fact in it, and puts the recorded values back into the
sentence. Nothing is searched again and nothing is composed freely, so the
explanation says what the proof says.
[How Logical English is read](https://eyereasoner.github.io/eyemind/LE-SPEC)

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

The last condition is a negation. The rule applies until a fact such as
`the contrary is shown for Finn.` is recorded, and stops applying once it
is.

![Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.](assets/book/statutes/03-explain.svg)

<p aria-hidden="true"><em>Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.</em></p>

`--explain` turns the checked proof into reasons. Ben is a citizen because
his mother Anna is one, and Anna is a citizen because her father was
settled in the UK before she was born. For Eve the explanation ends with
`it is not the case that the contrary is shown for Eve`: the presumption
held because nothing rebutted it.

### Deadlines and exceptions

![A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.](assets/book/consumer-withdrawal/05-days.svg)

<p aria-hidden="true"><em>A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.</em></p>

The [consumer
withdrawal](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)
example applies selected articles of the EU Consumer Rights Directive to a
web shop. The jacket arrived on 4 March, so `is 14 days after` makes 18
March the last day to withdraw, and Ben's withdrawal on 20 March is too
late. The engraved ring is personalized, so an exception rule excludes it
from the right of withdrawal. A refund adds up every charge, delivery
included. The proof establishes two things that are easy to get wrong by
hand: that no exception applies, and that no charge was left out of the
sum.

### Test a change in the scenario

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

### Technical background

The words "unless the contrary is shown" become a negated goal. As [chapter
2](#2-what-is-not-there) explains, everything that could show the contrary
is worked out before the rule is applied. This gives an exception its usual
place in law: the rule states the normal case, and adding a fact is enough
to set it aside. The burden of proof becomes visible as well. What must be
shown is an ordinary condition. What is presumed is a negated one.

A date is a term with a year, a month and a day. To count days, eyemind
converts it to a day number on one continuous calendar, does the sum with
whole numbers and converts the result back. So `is 14 days after` takes the
length of months and leap years into account. The same relation works in
three directions: it finds the last day, the first day or the number of
days, depending on which two are known.

The refund rule adds up every charge. That is a collection, and like a
negation it is safe only when nothing can be added. eyemind finishes the
rules about charges first, and the proof lists all of them. Leave one out of
a proof, and Checker finds it.

Scenarios need no separate runs. When a document has any, each relation gets
the name of a scenario as an extra first argument. The rules hold in every
scenario, but the facts of one never mix with those of another. One program
can then answer the same question for all of them, and compare the answers
with those the author expected.
[Negation and collection](https://eyereasoner.github.io/eyemind/LS-SPEC#74-negation-and-collection)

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
[Sergot et al., *The British Nationality Act as a Logic Program*](https://www.doc.ic.ac.uk/~rak/papers/British%20Nationality%20Act.pdf) ·
[Imperial College London on the CodeX Prize](https://www.imperial.ac.uk/news/219293/doc-researchers-awarded-2021-inaugural-codex/)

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
checked like any other.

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

In this Prolog, relations are **sets**: if an answer can be derived in two
ways, it is still reported once. The order of the clauses can affect how
answers are found and whether a search finishes. The subset includes lists
and records, exact arithmetic, negation with `\+`, `aggregate_all/3`,
`findall/3`, grammar rules with `-->`, and a library with `append/3`,
`member/2`, `between/3` and other familiar predicates.
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) ·
[Five queens](https://eyereasoner.github.io/eyemind/examples/deck/five-queens-pl) ·
[Job shop scheduling](https://eyereasoner.github.io/eyemind/examples/deck/job-shop-scheduling-pl)

### How it runs

eyemind decides how each rule runs. A rule whose body gives a value to
every variable runs forward. Other rules run backward, on demand, and
recursive rules run forward but only for the questions that need them, a
technique known as magic sets. In a rule that runs on demand, arithmetic,
a comparison or `\+` written before the goal that supplies its input waits
for that goal, so `total(T) :- T is P + 1, price(tea, P).` gives an answer
where ISO Prolog would raise an error. `aggregate_all(list(T), Goal, L)`
collects one item per distinct answer, as befits sets, while `findall/3`
collects every solution. Several `.pl` files form one program, RDF data
given alongside arrives as `rdf(S, P, O, G)` facts, and a Logical English
document can include a `.pl` file and call its predicates. The Prolog
conformance suite contains cases from the reference and queries from
ISO/IEC 13211-1.
[Binding modes](https://eyereasoner.github.io/eyemind/PL-SPEC#51-binding-modes) ·
[Prolog conformance](https://eyereasoner.github.io/eyemind/pl-conformance/)

### Reusing an answer

![Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.](assets/book/prolog/03-fibonacci.svg)

<p aria-hidden="true"><em>Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.</em></p>

To compute F(300) you need F(299) and F(298), and F(299) needs F(298)
again. Done naively, the work doubles at every level. With `:- table
fibonacci/2.` each answer is computed once and shared. The proof records
each table once, so Checker follows the links instead of recomputing.
Logic Script writes the same thing as `tabled(Name, Arity)`, and Logical
English has `--tabling`.
[Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl)

### Words into trees

![Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.](assets/book/reading-logic-programs/01-attachments.svg)

<p aria-hidden="true"><em>Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.</em></p>

In "the ranger spotted the child with binoculars", who has the binoculars?
The grammar gives the sentence both readings, as two different trees, and
leaves the choice to whatever reads the trees next. Prolog itself began
this way, as a tool for reading French.
[Attachment grammar](https://eyereasoner.github.io/eyemind/examples/deck/attachment-grammar-pl)

### When the answer is wrong

![Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.](assets/book/tracing-rule-errors/01-wrong-answer.svg)

<p aria-hidden="true"><em>Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.</em></p>

A list rule meant to find the largest number returns 1 for `[1, 5, 3]`.
Start with the smallest call: `[3]` gives 3, which is right, but `[5, 3]`
gives 3, which is wrong. So the fault lies in the clause that handled that
step, not deeper down. A checked proof will happily confirm a wrong answer
that follows from wrong rules; only comparing the result with what the
rule was meant to do exposes the bug.
[Declarative fault localization](https://eyereasoner.github.io/eyemind/examples/deck/declarative-fault-localization-pl)

### Technical background

This small program measures the length of a list:

```prolog
len([], 0).
len([_|T], N) :- len(T, M), N is M + 1.

?- len([a, b, c], N).
```

Read forward, it would never end, as there is a longer list for every list.
Only the question makes the work finite. eyemind therefore adds *demand*
facts. The question demands the length of `[a, b, c]`, that needs the length
of `[b, c]`, and so on down to `[]`. The rules then run forward, each
waiting for a demand: `[]` has length 0, `[c]` has 1, and `[a, b, c]` has 3.
This is the *magic sets* transformation. It combines the focus of a backward
search with the bookkeeping of a forward one, in which each fact is kept
once.

The rewriting happens in the program and not in the engine, and the proof is
about the rewritten program. You can see it with `--program`, where the
demand facts have names that begin with `$pl:call:`.

A *table* solves the same problem from the other side. The search stays
backward, but the first call to a relation keeps its answers, and later
calls that are the same read them. When a call needs its own answer, it does
not start again. It waits for the answers found so far and continues
whenever there are new ones, until none are added. For F(300), computing
each call anew would take a number of calls that has 63 digits. With a table
it takes some three hundred.

A grammar rule is ordinary Prolog with two extra arguments: the words before
it reads its part of the sentence, and the words left over. Reading a
sentence means finding a derivation in which nothing is left, and two
derivations give two trees.
[Evaluation](https://eyereasoner.github.io/eyemind/PL-SPEC#52-evaluation) ·
[Compilation to LS](https://eyereasoner.github.io/eyemind/PL-SPEC#12-compilation-to-ls)

### Historical background

In 1972 an early Prolog program in Marseille read a short French text
about a psychiatrist named Jacques. Asked where Jacques was, it answered
Marseille. Asked whether he was ill, it said it did not know: the text
said only that the people he analysed were ill.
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

A boat can carry only one passenger. A bridge can be crossed only once.
In both puzzles the trick is deciding what to remember after each move.
We’ll use that choice to explore routes, costs and probabilities.

## 7. Crossings, plans and routes

![Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.](assets/book/river-crossing/01-bank.svg)

<p aria-hidden="true"><em>Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.</em></p>

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds the farmer and one passenger. Left alone, the wolf eats the
goat and the goat eats the cabbage. In the [river
crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)
example, a state is a list giving the bank of the farmer, the wolf, the
goat and the cabbage. A variable repeated in a pattern means that two of
them are on the same bank: the farmer can take the wolf only from a state
`[F, F, G, C]`, where both are on bank `F`. A state is safe when the
farmer is with the goat, or when the goat is away from both the wolf and
the cabbage:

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

With at most six crossings there are no plans at all, so seven is the
minimum, and the proof establishes that for exactly the question asked.

### Give each step a price

![Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.](assets/book/river-crossing/04-road-times.svg)

<p aria-hidden="true"><em>Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.</em></p>

Now let a state be a place, and a step a road with a travel time. The
[shortest
paths](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)
example lists the routes that use at most four roads, adds up their
minutes, and keeps those that tie for the shortest time. The direct road
takes 15 minutes, while the routes through the library and the garden take
10 minutes each. Allow only one road, and the direct route wins by
default: its travel time hasn't changed, but the question has.

### Technical background

The river puzzle is small once you count it. Four travellers on two banks
give 2 × 2 × 2 × 2 = 16 states, and 10 of those are safe. Planning means
finding a path from one state to another over the moves that stay within the
safe ones.

The recursive rule reads: a plan of at most N crossings is empty if everyone
has arrived, and otherwise it is one safe move followed by a plan of at most
N − 1. The bound does more than limit the length. Without it, the farmer
could row back and forth for ever, and a depth-first search would follow.
With it, each step has fewer crossings left, so every branch ends.

How can a proof show that there is *no* plan of six crossings? It holds a
table for each question that came up on the way, such as "which plans lead
from this state in at most four crossings?". An empty table is checked like
any other: Checker tries each possible move and sees that every one leads to
a question whose table is also empty. So there is no need to list all failed
attempts. Two attempts that reach the same state with the same number of
crossings left share one table, and the proof for seven crossings has some
two dozen of them.

The shortest route is found in two steps. The rules first collect all routes
within the bound, with their minutes, and then keep the lowest total. The
minimum is over a complete collection, so "there is no faster route" is part
of what is checked. Dijkstra's algorithm would visit fewer routes on a large
map. Here the rules say what a shortest route *is*, which makes them easy to
read, and the price is that they list every candidate.
[Answering calls from tables](https://eyereasoner.github.io/eyemind/LS-SPEC#113-answering-calls)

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

Can you walk across every bridge of a city exactly once and come home?
Trying every possible walk soon gets out of hand. Instead, two conditions
decide it: every place must touch an even number of bridges, and all
places with bridges must be connected. The [Eulerian
circuit](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)
example counts the bridges at each place, follows the connections
recursively, and gives its verdict with a negation, which waits until both
are complete.

![Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.](assets/book/eulerian-circuits/03-one-more.svg)

<p aria-hidden="true"><em>Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.</em></p>

Add one more bridge, and two places now touch an odd number of bridges:
the verdict changes from *circuit exists* to *odd degree*.

### Either way

![Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.](assets/book/proof-by-cases/01-fork.svg)

<p aria-hidden="true"><em>Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.</em></p>

The Beetle is a car, and every car is green or blue, but nobody says
which. If green makes it beautiful and blue does too, it is beautiful
either way. The
[Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)
examples keep both alternatives together in one sentence, rule one out
when it is impossible, and pass a guarantee up a tree of eight cases.
Remove the beauty of a single leaf, and the rules can no longer conclude
that the Beetle is beautiful, because one case is left open.

### Probabilities without rounding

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

Nothing is ever rounded, however many steps you ask for. A row of
percentages that adds up to 99 is rejected as invalid before it can do any
harm.

### Technical background

The number of walks through a city grows explosively with the number of
bridges. The two conditions avoid them altogether. Counting bridges visits
each bridge twice, once from either side. Finding what is connected starts
at one place and adds neighbours until nothing changes, which again visits
each bridge at most twice. This is the profit of a theorem: Euler and
Hierholzer proved once and for all that the conditions are enough, and the
program only has to check them. The proof that eyemind gives covers the
conditions as the rules state them. The theorem behind the rules is for the
author to justify.

Reasoning by cases needs some care in a rule language. A rule concludes
facts, and "green or blue" is not a fact about one of them. The Beetle
example therefore makes the whole choice into one relation with two places,
`has property green or blue`. A second rule says that what follows from both
places follows from the choice. This gives the either-way argument without
ever guessing a colour. A different approach would build every possible
world and see what holds in all of them, but the number of worlds doubles
with each choice.

The Markov chain stays exact through a common denominator. Each percentage
is a whole number out of 100, so multiplying a row of weights by the table
gives whole numbers again, over a total that is 100 times larger. The
numbers gain two digits at each step. After a thousand steps they have some
two thousand digits, which is no problem for whole numbers of any size.
Floating-point numbers would stay short but round at each step, and the row
would then no longer have to add up exactly. In these rules it does, and a
proof can show it.
[Arithmetic](https://eyereasoner.github.io/eyemind/LS-SPEC#5-arithmetic)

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

Start with a fact that two people can name the same way. How do you
query it, combine it with a vocabulary or act on it as it arrives?
The next five chapters follow RDF data from a single statement to a
decision about who may use it.

## 9. Data with names

![Mind juggles seven balls: on the left Logic Script in JSON-LD, Logical English and Prolog, and on the right the Web languages, N3, SPARQL RL, SPARQL and SHACL. The cards below list the RDF formats eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.](assets/book/standards/01-formats.svg)

<p aria-hidden="true"><em>Mind juggles seven balls: on the left Logic Script in JSON-LD, Logical English and Prolog, and on the right the Web languages, N3, SPARQL RL, SPARQL and SHACL. The cards below list the RDF formats eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.</em></p>

On the Web of data, things are named with web addresses, such as
`https://example.org/bob`, and facts are *triples*: a subject, a property
and an object. eyemind reads RDF in all of its formats (Turtle, TriG,
N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and the binary Jelly) as plain
`rdf(S, P, O, G)` facts, where `G` names the graph, and writes its
conclusions back in any of them. Data is only ever read, never run.
[Linked data examples](https://eyereasoner.github.io/eyemind/examples/#linked-data-and-evidence)

### Notation3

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

A blank node in a rule's conclusion introduces a new individual, an
*existential witness*, when the conclusion needs one. In the father
example, a rule first checks whether a `:knownFather` link was supplied,
and only if not does it use `log:skolem` to name Ann's father. Jo already
has a supplied link to Bob, so Jo gets no new father. The proof records
both the absence check and the generated name.
[Restricted chase](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3)

More of N3 works too. `<=` writes a backward rule, and `{ ... } => false`
a contradiction. `log:query` asks a question, and `log:semantics` reads
the documents a rule names before the program is compiled, from a file or
a URL alike; a relative name resolves against the document that uses it,
so a program read from the Web finds its neighbours there. A built-in such
as `math:sum` may be written before the triples that give its inputs
values; it waits for them. A stored rule can be applied to a quoted
formula with `log:conjunction` and `log:conclusion`. Named graphs from
TriG join N3 as `graph:content` formulas, so N3 rules can read who said
what in which graph. eyemind passes every case of the Notation3 test
suite.
[Family](https://eyereasoner.github.io/eyemind/examples/deck/family-n3) ·
[A TriG named graph](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3) ·
[Notation3 test suite](https://codeberg.org/phochste/notation3tests)

### Logic Script in JSON-LD

![Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.](assets/book/jsonld-rules/01-socrates.svg)

<p aria-hidden="true"><em>Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.</em></p>

A rule in a Logic Script file can match an RDF graph. Its patterns use the
same JSON-LD structure as the data, with variables in place of names.

### The facts and the rule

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

`eyemind examples/socrates.jsonld examples/data/socrates.jsonld` writes the conclusion as JSON-LD:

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

### One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](assets/book/standards/03-canonical.svg)

<p aria-hidden="true"><em>Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.</em></p>

Two datasets that differ only in the names of their blank nodes contain
the same data. RDF Dataset Canonicalization gives them the same canonical
form, and so the same hash. A dataset crafted to make this computation
explode is stopped at a work limit. eyemind's library can also decide
whether one graph entails another, under simple, RDF or RDFS entailment:
it closes the first graph under the entailment rules, as a Logic Script
program, and turns the blank nodes of the second graph into the variables
of a single rule.
[Format and profile APIs](#format-and-profile-apis)

### Technical background

Whatever the format, a triple arrives as the same kind of fact:

```js
rdf(iri('https://example.org/socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'),
  iri('https://example.org/Human'), 'default_graph')
```

A Web address is wrapped in `iri`, a literal keeps its datatype or language,
and the fourth argument names the graph. So `"5"` as text and `5` as a
number stay different, and an address never equals a text that happens to
look like it. A graph pattern in a rule is a list of such goals, joined by
the variables they share. In the Socrates rule, `var:class` occurs in two
triples, and only pairs that agree on it lead to a conclusion.

A blank node in data says that something exists without naming it. In a
premise it acts as a variable. In a conclusion it stands for a new
individual, and eyemind names that after the rule and the values it was
applied to. The same rule with the same values gives the same name, so
running the rule again adds nothing.

Comparing graphs is harder than it looks, because the labels of blank nodes
carry no meaning. The canonical form starts by describing each blank node by
the triples around it, with every other blank node written as the same
letter, and hashing that description. A node with a unique hash can be
numbered at once. Nodes that still look alike are told apart by following
their links further and further, in every possible order. For most data that
takes little work. In a carefully built symmetric graph the number of orders
explodes, which is what the work limit is for.
[Graph patterns](https://eyereasoner.github.io/eyemind/LS-SPEC#171-graph-patterns) ·
[Statements as sentences](https://eyereasoner.github.io/eyemind/LS-SPEC#194-statements-as-sentences)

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

### Lists and maps

The SPARQL CDTs proposal lets queries and rules use lists and maps written
as literals, such as `"[1, 'two', null]"^^cdt:List` and `"{'max':
18}"^^cdt:Map`, with functions such as `cdt:get`, `cdt:size` and
`cdt:merge`. `FOLD` builds a list or a map from a group of results, and
`UNFOLD` takes one apart. eyemind compiles them to Logic Script rules over
the literals, so their proofs check like any other.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

![Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.](assets/book/sparql/02-update.svg)

<p aria-hidden="true"><em>Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.</em></p>

### Update and rules

A `.ru` file holds a SPARQL Update request. It changes the dataset given
with it, one operation after another, and writes the result as TriG, which
keeps even empty named graphs. `LOAD` and `USING` read local documents
supplied with `--load-document`. An update has no proof, because it
changes data rather than drawing conclusions.
[Correcting a published reading](https://eyereasoner.github.io/eyemind/examples/deck/correct-reading-ru)

A `.srl` file holds *rules* written in SPARQL syntax: SPARQL RL. Decimals
are exact, `WHERE GROUND` matches only the original data, and the result
is the graph of inferred triples not already in the data, with a checked
proof. `--program --to
rq` translates each rule into a SPARQL CONSTRUCT query, following the
Working Group's note on translating SPARQL RL to SPARQL.
[Socrates in SPARQL rules](https://eyereasoner.github.io/eyemind/examples/deck/socrates-srl)

### Technical background

A query compiles to one rule that collects all solutions of its pattern. A
triple pattern becomes a goal, `.` becomes "and", and `UNION` becomes "or".
The other parts of the staffing query are built from the same material:

| SPARQL | In Logic Script |
| --- | --- |
| `OPTIONAL` | Either the extra pattern has a solution, or it has none and its variables are marked as unbound. |
| `MINUS` | A negation: no solution of the other pattern agrees on the shared variables. |
| `FILTER` | A test at the end of its group. |
| `:knows+` | Two forward rules that extend a path by one link until nothing is added. |

The last line explains why a path through a cycle ends: the rules derive
pairs of places, and there are only so many pairs.

SPARQL and rules count differently. A rule derives a fact once, however many
ways lead to it. A SPARQL query without `DISTINCT` returns a row for each
solution, also when two rows are the same. eyemind therefore collects the
solutions in a list, which keeps duplicates, and sorts, groups or cuts that
list afterwards.

Errors have a place in SPARQL too. Comparing a number with a date does not
stop the query. The filter does not hold, or the variable stays unbound. The
compiled rules follow these outcomes explicitly, as separate cases. An
unbound value is an ordinary marker in the program, and joining two
solutions means that each shared variable agrees or is unbound on one side.

Since all of this is written in rules, there is no separate query engine to
trust. The proof of a table of answers shows that each row belongs there and
that no row is missing. That the compiled program means what SPARQL
prescribes is not part of the proof. For that eyemind relies on the W3C test
suites. `--program` prints the program, so you can also read it yourself.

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
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## 11. Vocabularies that promise more

![Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.](assets/book/rdf-profiles/01-switches.svg)

<p aria-hidden="true"><em>Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.</em></p>

RDF data often comes with a vocabulary that promises more than the data
states. An ontology says that every researcher is an employee. A thesaurus
says that cycling is a narrower topic than active travel. A unit catalog
says that 36 km/h is 10 m/s. A shapes graph says what a valid record looks
like. eyemind's *profiles* draw these conclusions. Each profile is
switched on by a command-line option, never by the vocabulary in the data,
and inference always runs before validation:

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
**SKOS** follows broader and narrower links in both directions and
transitively, along with exact and close matches and ordered collections.
[People](https://eyereasoner.github.io/eyemind/examples/deck/people-owl2rl) ·
[Thesaurus](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos)

![Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.](assets/book/rdf-profiles/02-units.svg)

<p aria-hidden="true"><em>Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.</em></p>

**QUDT** converts quantities to SI units using an offline catalog; a unit
with no usable conversion is reported, never guessed. Data can also define
its own units: the quantities example defines a cubit as half a metre, and
a unit declared equal to a QUDT unit, with `owl:sameAs` or
`skos:exactMatch`, uses that unit's conversion.
[Quantities](https://eyereasoner.github.io/eyemind/examples/deck/quantities-qudt)

![Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.](assets/book/rdf-profiles/03-report.svg)

<p aria-hidden="true"><em>Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.</em></p>

**SHACL** checks the result against *shapes* and writes a standard
validation report. In the people example one entry has no name and another
person is under age, and the report names both. eyemind implements SHACL
Core, node expressions, SHACL-SPARQL, inference rules and UI ordering, and
passes every case in the repository's recorded run of the W3C SHACL 1.2
test suite.
[People with SHACL](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl)

### Contracts and combinations

An *output contract* says which new triples you want, either as a Logic
Script file of `query(rdf(S, P, O))` statements or as SHACL output shapes
given with `--shacl-out`; the output then contains only those triples. The
profiles combine with each other. A SPARQL query can ask the graph they
entail, and a batch ODRL evaluation can use it. The RDF profiles can also
process streams of RDF Messages.
[RDF profiles in detail](#rdf-profiles-in-detail)

### Technical background

A profile is a fixed set of rules. The interesting ones treat the vocabulary
itself as data. A single rule covers every subclass link in every ontology:

```js
implies([type(X, A), subclass_of(A, B)], type(X, B))
```

This is why an ontology can be given as just another input. It also explains
the boundary of OWL 2 RL. The profile contains what rules of this kind can
express. A statement such as "every parent has at least two children" would
require inventing and counting individuals, and has no rule there. The
option `--owl2rl` then warns that the term is not applied.

Inference and validation look at missing data in opposite ways. OWL assumes
that the data may be incomplete. If a person can have only one mother and
the data names two, it concludes that the two names stand for the same
woman, unless something says they differ. SHACL looks at the graph as it is:
two values where one is allowed is a violation. Both are useful, but the
order matters. Validation uses negation and counting, so it has to wait
until the inference is complete. The ranks of [chapter
2](#2-what-is-not-there) take care of that, as both are parts of one
program.

Unit conversion uses two numbers per unit, an offset and a multiplier. For
Fahrenheit they are 459.67 and 5/9, so 68 °F becomes (68 + 459.67) × 5/9 =
293.15 kelvin. Each unit also has a *dimension vector* that says how it is
made of length, mass, time and so on. Two units can be converted only when
those agree, which keeps a speed from turning into a weight.

An output contract works backward from the triples you ask for. Rules that
cannot contribute to one of them, or to a contradiction, are left out before
the run starts.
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
RDF Message log is ordinary RDF with boundaries between messages. Each
message is a scope of its own, so the same blank node label in three
messages names three different readings.

![On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.](assets/book/message-languages/03-replay-or-stream.svg)

<p aria-hidden="true"><em>On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.</em></p>

eyemind can read such a log in two ways. **Replayed**, the whole log
becomes one graph of ordered envelopes, each describing the triples of its
message, so rules can compare and count messages, with a checked proof;
every rule language reads the replay in the same way. **Streamed**, with
`--stream-messages`, each message is answered on its own as soon as it is
complete, so the cool third reading does not inherit the alarm raised by
the hot second one:

```sh
eyemind --stream-messages alerts.n3 readings.nt                     # one answer per message
tail -f readings.nt | eyemind --stream-messages alerts.n3 -         # from standard input
```

[Message alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3)

![Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.](assets/book/rdf-messages/03-contract.svg)

<p aria-hidden="true"><em>Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.</em></p>

For a long stream, eyemind processes a background graph, such as an
ontology, just once. It then specializes the rules for each kind of
message the first time it sees one, so later messages of the same kind
only add their own facts, and `--stats` reports which program each message
used. An *output contract* trims the rules to those that can produce the
triples the consumer asked for or establish a contradiction. SHACL input
shapes, given with `--shacl-in`, describe the messages in advance, so the
rules are ready before the first message arrives. Logs can come from files, from standard
input or over HTTP(S), in Turtle, TriG, N-Triples, N-Quads, RDF/XML,
NDJSON-LD, Jelly or YAML-LD. All RDF Messages test cases in the
repository's recorded run pass.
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

### Technical background

A message boundary does two things. It ends a scope for names, so that
`_:reading` in one message has nothing to do with `_:reading` in the next.
And it says that the message is complete. That second point matters for
negation. In an endless stream one can never be sure that something will not
arrive. Within a finished message, "there is no location" is a question with
an answer.

Streaming is fast because most of the work is the same for each message.
Suppose the background says that every `TemperatureReading` is a `Reading`,
and every `Reading` is an `Observation`. A general rule would look up these
links for every message. eyemind works out the background once, and then
fills in what is already known, a technique called *specialization* or
partial evaluation. For messages about temperature it leaves rules such as
these:

```js
implies(type(X, 'TemperatureReading'), type(X, 'Reading'))
implies(type(X, 'TemperatureReading'), type(X, 'Observation'))
```

Such a program belongs to a *shape* of message: which properties and classes
it uses, whatever the values. The next message with the same shape uses the
same program with its own values.

This is allowed only when new facts cannot undo old conclusions. If a rule
negates or counts something that a message can add to, what was worked out
for the background may no longer be true. eyemind recognizes such programs
and runs them in full for each message, so specialization changes the speed
but not the answers.

Replay makes the opposite choice. It turns each message into data: an
envelope with a position, whose payload lists the triples without asserting
them. A rule can then compare the third message with the second, which
streaming cannot do. The price is that the whole log has to be read first.
[RDF message logs](#rdf-message-logs)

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

The Open Digital Rights Language (ODRL) states who may do what with which
asset: permissions, prohibitions, and the duties that come with them. With
`--odrl`, eyemind evaluates a set of policies against requests and writes
a decision for each request: `Allowed`, `Prohibited`, `NotApplicable` or
`Undetermined`. In the [handicap
card](https://eyereasoner.github.io/eyemind/examples/deck/handicap-card)
example, Alice's request is allowed. Bob also has an administrative hold,
so his request meets a permission and a prohibition at once. In this
evaluation prohibitions take precedence, and the report names the conflict
and the rules behind it.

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
[ODRL in detail](#odrl-in-detail)

### Decisions that can be revisited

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

Keep what a report *says* separate from what the register *records*. In
the [quoted
report](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)
example, each report is a quoted graph. A question about what a report
claims looks inside the quotation, while a question about the recorded
score never does.

### Repairs that restore a service

When checkout is down, which repairs bring it back? The [outage
recovery](https://eyereasoner.github.io/eyemind/examples/deck/service-outage-recovery)
example models what each service needs; checkout, for instance, needs the
catalog and payments. It then lists the repair plans that work and picks
the cheapest. Take away one more service and a loop appears: payment waits
for a risk check, which would need a signal from payment. A loop with no
independent support restores nothing, and the rules say so.

### Technical background

A decision has more than two possible outcomes because its conditions do.
Each constraint or duty of a policy rule is met, not met or not known. A
rule applies when nothing in it fails and nothing is unknown. It drops out
as soon as one part fails, even when others are unknown. Otherwise the
request is `Undetermined`. If all is known and no rule applies, the answer
is `NotApplicable`: the policies say nothing about it, and what that means
in practice is for the application to decide.

When a permission and a prohibition both apply, a *conflict strategy*
decides. ODRL has three: the permission wins, the prohibition wins, or the
policy is void and nothing can be decided. The evaluation names the
strategy, and the report shows the conflict even when a strategy resolves
it. The decision and its reason are thus two separate results.

Each of these outcomes is an ordinary rule, and most contain a negation:
allowed *unless* a prohibition remains, prohibited *unless* permission wins.
The ranks of [chapter 2](#2-what-is-not-there) settle constraints before
rules, rules before conflicts and conflicts before decisions.

The outage example rests on how recursion works. Its rules derive that a
service is up only from services already known to be up, starting from the
machines that run. If payment waits for the risk check and the risk check
for payment, neither is ever derived. Nothing needs to detect the loop,
because in the least set of conclusions nothing holds without a reason from
outside. The cheapest plan is then a plan for which no cheaper one works.
This takes a negation over the complete list of working plans, so the proof
covers the claim that there is nothing better.
[Positive least model](https://eyereasoner.github.io/eyemind/LS-SPEC#73-positive-least-model) ·
[ODRL in detail](#odrl-in-detail)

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

This part is for looking things up. It describes every option of the
command, the JavaScript library and its format APIs, the RDF formats and
profiles in detail, what to do when a program stops with an error, and how
eyemind itself is tested, released and developed.

## Command line

To install the command, run `npm install --global eyemind` with Node.js 24
or later. In a clone of the repository, use `node bin/eyemind.js` wherever
this book writes `eyemind`.

```text
eyemind [OPTION ...] [FILE-OR-URL ...]
```

With no files, eyemind reads standard input. Multiple inputs form one
program. By default, eyemind prints the conclusions. Put each option’s
value immediately after it.

[Input formats](#input-formats) · [Proofs and checks](#proofs-and-checks) ·
[Questions and explanations](#questions-and-explanations) ·
[Statistics and limits](#statistics-and-limits) ·
[Output and conversion](#output-and-conversion) ·
[RDF profiles](#rdf-profiles) ·
[Message streams](#rdf-input-and-message-streams) ·
[Exit codes](#exit-codes)

### Input formats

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
| `.le`, `.pl` | Logical English in the declared language, and Prolog. |
| `.json` | Supply credentials, keys, earlier presentations and revocation lists alongside an LS program with [`Present`](#proofs-that-keep-secrets). |

An `http:` or `https:` URL is read once, before reasoning starts, within
ten seconds and 16 MiB, like a document that `log:semantics` reads. The
URL it is finally served from, after any redirect, is the base IRI of its
relative IRIs. With `--stream-messages`, a URL that holds
a message log is read as its messages arrive, and any other URL is read
whole as background. A Logic Script file read from a URL is loaded and run like
a local file, so give only URLs you trust.

### Proofs and checks

| Option | Meaning |
| --- | --- |
| `-p`, `--proof` | Print a proof of the conclusions. |
| `-c`, `--prove-and-check` | Generate a proof, check it and print the answers and check report. |
| `--check-proof FILE` | Check a saved text, JSON-LD or CBOR-LD proof against the program. Use `-` to read the proof from standard input. |
| `--json` | Print a [JSON check report](#json-check-reports) with either checking mode. |

Choose only one of `--proof`, `--prove-and-check`, `--check-proof` and
`--unused`. When checking a proof of explicit goals, repeat the same
`--goal` options. With an LS verifier program, `--check-proof`
checks an LS presentation. A failed check exits with code 2.

With `--prove-and-check`, the reasoning limits and `--stats` apply to
making the proof, and when the proof checks, the command exits with the
run's own exit code. If you pass a proof document as a program by mistake,
a line starting with `step(` or `called(` makes the command stop with an
error that explains how to check a proof instead.

### Questions and explanations

| Option | Meaning |
| --- | --- |
| `--goal GOAL` | Ask a backward question after forward reasoning. Repeat for more questions. An array of goals means a conjunction. |
| `--why-not GOAL` | Show where a goal fails or give its first answer. |
| `--what-must-change GOAL` | Find [the fewest fact changes](#what-must-change) that give an answer among the candidates tried. |
| `--add-fact FACT` | Allow a ground fact to be added for this question. |
| `--remove-fact FACT` | Allow a stated ground fact to be removed for this question. |
| `--unused` | List [unused clauses](#unused-clauses) that make no difference to the conclusions. |
| `--explain` | Use a checked proof to explain Logical English answers in the document’s language or trace Logic Script answers to their source statements and premises. |
| `--review-le` | [Review Logical English rules](#reviewing-logical-english-rules) without running them. Warnings on standard error include file and line numbers. |
| `--tabling` | Table recursive backward calls in Logical English, like `tabled(Name, Arity)` in Logic Script. A repeated call waits for the first call’s answers. |

Why can’t we establish that Sam is over 80? Ask one question in the same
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
Sam’s birth date. Try `'pat_h'` in place of `'sam'` to see a successful
answer, then raise the threshold to 90 to see a comparison fail.

`--why-not` stops at the first answer. If search finishes without one,
it shows up to ten distinct failed paths, the shallowest of that sample
first. A path describes one attempt. A condition that fails there may
succeed on another path. A failed negation means its inner goal succeeded.
Tables and collections appear as single calls. For a missing match, up to
three ordinary forward rules with matching heads show body patterns to
investigate. The command never runs those rules backward. This diagnostic
is separate from proof checking. A reasoning limit still raises an error.

#### What must change?

Eve meets the income limit for a grant. Why doesn’t she qualify? The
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

### Statistics and limits

| Option | Meaning |
| --- | --- |
| `--stats` | Print reasoning statistics as JSON on standard error. |
| `--max-depth N` | Limit the depth of backward search. |
| `--max-iterations N` | Limit forward rounds per stratum. |
| `--max-inferences N` | Limit the number of goals started. |

See [Resource limits](#resource-limits) for defaults and allowed values.

`--stats` reports three counts.

- `inferences` counts goals started.
- `rounds` counts forward rounds across all strata.
- `derived` counts facts added during reasoning, excluding source facts,
  query answers and `'false'`.

If a run exceeds a reasoning limit, it writes no conclusions to standard
output, even if it already found some answers.

### Output and conversion

| Option | Meaning |
| --- | --- |
| `--to FORMAT` | Choose an [output format](#output-formats). |
| `--all` | Include input data alongside conclusions in RDF or N3 output. |
| `--basic-encode` | Convert RDF 1.2 Full to Basic RDF by replacing triple terms with proposition forms. |
| `--basic-decode` | Restore triple terms in a Basic-encoded dataset. |
| `--program` | Print the compiled program in the JavaScript library’s notation. |

Both Basic RDF conversions default to `trig`. Choose another RDF
serialization with `--to`.

Use `--program --to ls-jsonld` or `--program --to cbor-ld` to export the
supported clauses as a runnable Logic Script file. For a `.srl` rule set,
`--program --to rq` produces one SPARQL `CONSTRUCT` query per rule.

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
| Answers in the input language | `n3`, `le`, `pl`, each for the matching input. Logical English keeps the document’s language. |
| SELECT and ASK | `sparql-json`, `sparql-xml`. SELECT also accepts `csv` and `tsv`. |
| Proofs and check reports | `ls-jsonld` for the Logic Script JSON-LD vocabulary or `cbor-ld` for its binary serialization. |

#### Default output

| Input or operation | Default format |
| --- | --- |
| Logic Script | `json-ld` |
| Logical English, Prolog, Notation3 | `le`, `pl`, `n3` respectively |
| SELECT and ASK | `sparql-json` |
| SPARQL Update | `trig` |
| SPARQL RL, ODRL, RDF profiles, CONSTRUCT and DESCRIBE | `turtle` |
| Other conclusions and explicit `--goal` answers | `eyemind` |

### RDF profiles

| Option | Meaning |
| --- | --- |
| `--odrl` | Validate and evaluate ODRL policies over the RDF inputs. [Chapter 13](#13-policies-evidence-and-decisions) explains how profiles combine. |
| `--owl2rl` | Apply OWL 2 RL rules, including RDFS, and halt on contradictions. |
| `--qudt` | Convert supported QUDT and CDT quantities to SI units and record each value’s source. |
| `--skos` | Add positive SKOS Core entailments. |
| `--shacl` | Run SHACL validation and write a standard report. Core, node expressions, SHACL-SPARQL and inference rules compile to Logic Script. |

### RDF input and message streams

| Option | Meaning |
| --- | --- |
| `--base IRI` | Resolve relative IRIs against `IRI` in place of each file’s location. |
| `--load-document FILE` | Supply a local RDF document under its file IRI for SPARQL Update `LOAD` or `USING`. Repeat for more documents. |
| `--stream-messages` | Run rules, a SPARQL query or a SPARQL Update separately for each RDF message. |
| `--shacl-in FILE` | With a profile and `--stream-messages`, specialize rules before the first message arrives. A closed shape drops triples with unlisted properties. |
| `--shacl-out FILE` | With a profile, keep rules that can produce triples described by the shapes and the rules they depend on. Write only matching triples. |

Node reads logs incrementally from files, standard input or HTTP(S).
With an RDF profile, eyemind processes the background graph once and
specializes the rules for each kind of message. It trusts the input
shapes supplied with `--shacl-in`. Logical English and ODRL read each
message together with the other inputs.

### General

| Option | Meaning |
| --- | --- |
| `-v`, `--version` | Print the version. |
| `-h`, `--help` | Print the usage summary. |

### Exit codes

| Exit code | Meaning |
| --- | --- |
| 0 | Success, including a proof that checks. |
| 1 | An error, printed on standard error as `eyemind: message`. |
| 2 | A proof that does not check. Standard output holds the check report. |
| 65 | The run concluded `'false'`, for instance through a `contradiction`, and stopped. |

A completed SHACL validation exits 0, including a report with
`sh:conforms false`. An OWL 2 RL contradiction concludes `'false'` and
exits 65.

### Reviewing Logical English rules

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

### JSON check reports

With `--json`, the checking modes write a JSON object with these fields:
`valid`, a boolean; `claims` and `steps`, how many of each were read;
`answers`, the canonical texts of the claims, including unverified claims
when `valid` is false; `halted`, whether the claims contain `'false'`; and
`failures`, a list of `{detail, subject?}` objects, where `subject` is the
canonical text of the term concerned. Variables keep the names that the
proof document gives them. With `--to ls-jsonld` instead, the same fields form a
JSON-LD check report of type `CheckReport`, with its EARL `outcome`.

### Resource limits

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

Building a proof's call tables is limited too. For each question, it may
use at most the smaller of the run's inference limit and 500,000 calls
plus answers, and at most 8,388,608 UTF-16 code units of answer text.
Completing a tabled call that the run itself did not finish may cost as
many extra inferences as the run used, at least 10,000 and at most that
limit. If the certificate needs more evidence than these limits allow,
`--proof` reports an error; a plain run can still give the answers.

### Unused clauses

A clause is unused when no recorded derivation cites it. For clauses that
a negation or collection can reach, eyemind leaves out each one in turn
and checks that the run still succeeds with the same conclusions and the
same exit code. Leaving a clause out keeps the numbering of the other
clauses, and therefore also their Skolem witnesses.

The report lists each unused clause, in source order, as `unused(line(L),
Display)`. In a Logic Script file, `L` is the number of the statement that
states the clause, or of the rule that generated it, counted from 1. A
program that has both RDF patterns and a `FactsFrom` statement numbers its
compiled clauses instead. In a
program stated in JavaScript it is the line of that statement. `Display` shows the clause as it
appears in a proof. The command exits with code 0 even when the program
concludes `'false'`.

The report describes one run and the derivations it recorded. If a
conclusion has two derivations, removing either one may do no harm, while
removing both can change the answer.
[Try it with a proof](#checking-the-translation) ·
[Clause displays](https://eyereasoner.github.io/eyemind/LS-SPEC#102-steps)

![Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.](assets/book/javascript/01-library.svg)

<p aria-hidden="true"><em>Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.</em></p>

## JavaScript library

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

### Reading a result

Pass `goal` for one question or `goals` for several to `run(program, options)`.
Set `proof: true` to request a proof. The options `maxDepth`,
`maxIterations` and `maxInferences` set [resource limits](#resource-limits).
Exceeding a limit throws an `EyemindError`.

| What you need | Fields on the result |
| --- | --- |
| Answer terms | `conclusions` |
| Answers and variable values as text | `answers`, `bindings` |
| Facts derived during reasoning | `inferred` |
| Output as the command would print it | `stdout` |
| Proof and check report | `proof`, `proofReport` |
| Statistics and exit status | `stats`, `haltCode` |

### Loading a program

For [selective disclosure](#proofs-that-keep-secrets), `loadInputs` returns
the LS program and its compiled request. Use `loaded.request.output()` for
`Issue` or `Present` and `loaded.request.verify(presentationText)` for
`Verify`. The latter returns `{ valid, text }`. For a program built in
JavaScript, `credentialRequest(program, fields, credentials)` from
`eyemind` supplies the same operations. Pass the statement’s `@type` and
options in `fields`. Supply the goal as a single `query` in the program
and any credentials as `[text, filename]` pairs.

Use `loadInputs` from `eyemind/formats` for Logic Script files. For trusted
JavaScript sources, use `loadSources([[text, filename], ...], io)`. Pass
`nodeIO` from `eyemind/node` to let `facts_from(path)` read files.

Use `readTerm` for one term, `readTerms` for several and `write` to turn a
term back into canonical text.

### Checking and exchanging proofs

| Task | Function |
| --- | --- |
| Check a proof against the original questions | `checkProof(program, document, { goals })` |
| Format the check report | `checkReport(report)` |
| Write a proof as JSON-LD | `proofToLsJson(document)` |
| Recognize a JSON-LD proof | `isLsJsonProof(text)` |
| Recover proof text from JSON-LD | `lsJsonToProof(text)` |
| Write the check report as JSON-LD | `reportToLsJson(report)` |

### Logical English and Prolog

Both compilers return a Logic Script `program` and its standalone
JavaScript `text`. Run the program and pass the result and the compiled
document to the matching writer.

| Language | Compile | Write answers |
| --- | --- | --- |
| Logical English | `compileLe([[text, filename], ...], io)` | `writeLe(result, loaded)` |
| Prolog | `compilePl([[text, filename], ...])` | `writePl(result, loaded)` |

For Logical English, `explainLe(loaded, proof)` checks the proof and
explains the answers in the document’s language.

### Updating a dataset

`sparqlUpdate(request, { quads, namedGraphs, load })` applies a SPARQL
Update request to a dataset. It calls `load` to resolve documents named
by the request.

## Format and profile APIs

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

## RDF formats

Each RDF quad becomes an `rdf(Subject, Predicate, Object, Graph)` fact.
Choose the input by its extension and the output with `--to`.

| RDF syntax | File extension | Output format |
| --- | --- | --- |
| Turtle | `.ttl` | `turtle` |
| TriG | `.trig` | `trig` |
| N-Triples | `.nt` | `n-triples` |
| N-Quads | `.nq` | `n-quads` |
| RDF/XML | `.rdf` | `rdf-xml` |
| [JSON-LD](#json-ld) | `.jsonld` | `json-ld` |
| [YAML-LD](#yaml-ld) | `.yamlld` | `yaml-ld` |
| [CBOR-LD](#cbor-ld) | `.cborld`, `.cbor` | `cbor-ld` |
| [Jelly](#jelly) | `.jelly` | `jelly` |

**Named graphs** need a dataset format such as TriG or N-Quads.
Turtle, N-Triples and RDF/XML reject them. For **triple terms** in
JSON-LD, use [Basic encoding](#rdf-12-full-and-basic) first.

### Jelly

[Jelly](https://w3id.org/jelly/) is a binary format based on Protocol
Buffers, which eyemind reads and writes without any library. It reads
Jelly-RDF 1.2, which uses a column layout, as well as Jelly-RDF 1.0 and
1.1, which use a row layout, and it writes Jelly-RDF 1.2.

### JSON-LD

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
defaults to discarding the direction, as before. The `rdfDirection` option
can select `rdf-1.2`, `i18n-datatype`, `compound-literal` or `null` explicitly.
`writeRdf` writes expanded JSON-LD, including `@direction` for native
directional language strings, and accepts the options `useNativeTypes`,
`useRdfType` and `rdfDirection`.
The library also gives a JSON-LD document's other forms:
`jsonLdExpand(input, options)`, `jsonLdCompact(input, context, options)`,
`jsonLdFlatten(input, context, options)` and `jsonLdFrame(input, frame,
options)`, which follow the JSON-LD 1.1 API and
[JSON-LD 1.1 Framing](https://www.w3.org/TR/json-ld11-framing/). Every
`npm test` runs the W3C JSON-LD API and framing tests against them, and a
wrong result fails it.

### RDF 1.2 Full and Basic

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

### RDF terms in Logic Script

Inside eyemind, RDF terms look like this:

| RDF | eyemind term |
| --- | --- |
| IRI | `iri('https://example.org/bob')` |
| Blank node | `bnode(Scope, Label)`, where the scope names the file |
| `xsd:integer` with a canonical lexical form | an integer, `42`, exact at any size |
| Other literal | `literal('1.50', datatype(Iri))` or `literal('chat', lang('fr'))`, optionally with a base direction |
| Triple term | `triple(S, P, O)` |
| Default graph, named graph | `'default_graph'`, `iri(Name)` |

### YAML-LD

eyemind reads `.yamlld` files, served as `application/ld+yaml` from a URL,
following the
[YAML-LD 1.0 Working Draft](https://www.w3.org/TR/yaml-ld-10/). Each
UTF-8 YAML 1.2 document becomes the JSON-LD document it represents, so a `.yamlld`
file is RDF data or, with type `Program`, a Logic Script file, and it can
carry `#` comments. Plain scalars take the types of the YAML Core Schema,
integer digits are preserved in the intermediate JSON text. The reader rejects a
tag outside the Core Schema, an infinite or NaN number, a mapping key that
is not a string, an alias that would make a cycle, or aliases that expand
past a million nodes per document. A stream of several documents is read as an RDF
Message Log, one message per document, as the RDF Messages Community
Group's [YAML-LD serialization](https://w3c-cg.github.io/rsp/spec/serializations/yaml-ld)
defines it, also served as `application/rdfm+yaml`. YAML-LD 1.0 itself
refuses such a stream, and the two drafts have yet to agree. `--to yaml-ld`
writes the JSON-LD that `--to json-ld` writes as one YAML document, opened
by `---`, and with `--stream-messages` one document per message, which
together form such a log. An `.html` page, or a URL served as `text/html`,
is RDF data too: the JSON-LD and YAML-LD of all its `<script>` elements of
type `application/ld+json` or `application/ld+yaml`, each read as written,
whitespace included, against the base its `<base>` element sets, as JSON-LD
1.1 and YAML-LD 1.0 embed them; a fragment selects the script with that id.
A full `npm test` scores YAML-LD against the W3C suite. The recorded run
passes 74 of its 94 cases and counts 20 as disputed, neither passed nor
failed: their expectations contradict YAML-LD 1.0, and
[YAML-LD pull request 267](https://github.com/w3c/yaml-ld/pull/267)
corrects them.


### CBOR-LD

CBOR-LD is the binary serialization of JSON-LD defined by the
[CBOR-LD 1.0 Working Draft of 27 July 2026](https://www.w3.org/TR/2026/WD-cbor-ld-10-20260727/).
eyemind reads `.cborld` and `.cbor` files and URLs served as `application/cbor`
with CBOR tag 51997, and writes them with `--to cbor-ld`. It supports registry
entries 0 (uncompressed) and 1 (the default semantic compression), including
context term IDs and the URL, date, datetime and multibase codecs. The
writer uses entry 1. The library's `encodeCborLd(document, { registryEntryId: 0 })`
selects entry 0. `decodeCborLd(bytes, { loadDocument })` reads either entry;
external contexts use a caller-supplied loader, as JSON-LD does. Other registry
entries require their own compression tables. CBOR-LD encodes both RDF data
and Logic Script files. A compiled program, proof or check report can also
be written with `--to cbor-ld` in the corresponding command mode. For example,
`eyemind --program --to cbor-ld examples/socrates.jsonld > socrates.cborld`
writes a program as CBOR-LD.
`npm test` checks the binary codec, interchange vectors from the reference
implementation and the reasoning and proof workflows.

### RDF message logs

RDF Message logs can be written in Turtle, TriG, N-Triples, N-Quads,
RDF/XML, NDJSON-LD, Jelly or YAML-LD. With `--stream-messages`, eyemind
reasons over each message as it arrives, together with the background graph.
Notation3 rules run over the same data.
[RDF Messages and streaming](#12-messages-that-keep-coming) ·
[Notation3 rules](#notation3)

## RDF profiles in detail

[OWL 2 RL](#owl-2-rl-and-contradictions) · [QUDT](#qudt-unit-conversion) ·
[SKOS](#skos-entailment) · [SHACL](#shacl-validation) · [ODRL](#odrl-in-detail)

### OWL 2 RL and contradictions

`--owl2rl` adds the RDFS and [OWL 2
RL](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs)
rules, including the datatype map of the profile's table 8. That covers
equality and difference of values, membership across lexical forms, and
ill-typed literals, for the XSD numeric, string, temporal and binary
types as well as `rdf:PlainLiteral` and `rdf:XMLLiteral`. XML literals
are checked for well-formed content and namespaces, and compared by
their lexical forms.

Each OWL 2 RL rule with a false conclusion is a
Logic Script contradiction. A firing of one halts the run with exit 65
and a diagnostic on standard error. There is no completed RDF result or
SPARQL answer for a halted run. `--to eyemind` writes its derived facts
ending in `'false'`, and `--proof` writes their proof. In a message stream
a contradiction stops processing at that message. Output contracts
retain the rules needed to detect contradictions.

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
[MobiBench](https://github.com/william-vw/mobibench) OWL 2
RL suite.

### QUDT unit conversion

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

A property can choose a different target with
`qconv:normalizationProfile`, whose profile supplies `qconv:targetUnit`,
`qconv:targetUcumCode` and `qconv:datatype`. `qconv:unresolvedUnit`
reports quantity values whose units have no usable conversion, including
composed units whose multipliers are zero or overflow binary64 floating
point.

### SKOS entailment

`--skos` adds the positive [SKOS
Core](https://www.w3.org/TR/skos-reference/) entailments. It does not
check the SKOS integrity conditions and does not support SKOS-XL.

### SHACL validation

`--shacl` compiles shapes to Logic Script and writes a standard
`sh:ValidationReport`. A shapes graph can use three kinds of checks.

- **SHACL Core** includes list, reifier and targeting constraints and
  `sh:condition`.
- **Node expressions** can use `sparql:` functions and custom functions.
- **SHACL-SPARQL** supports `sh:sparql` constraints, constraint components
  with ASK and SELECT validators, select and SPARQL expressions, and
  calls from SPARQL to functions declared in the shapes graph.

The SPARQL compiler turns each query into goals over the working graph.
A pre-bound variable such
as `$this` is replaced by its value in every group of the query,
subqueries included. A query that uses `MINUS`, uses `VALUES` or `AS`
for a pre-bound variable, or uses `SERVICE` is rejected, and a solution
that binds `?failure` to true concludes `'false'` and stops validation
without a report, with exit code 65 and a diagnostic on standard error.

When the shapes graph names `sh:RulesEntailment` or a rule set as its
`sh:entailment`, the SHACL inference rules run first, and the data
together with the inferred triples is validated. The rules are SPARQL
rules, SPARQL rule templates and triple rules, applied by layer, order
and run-once rule, with expected predicates, temporary triples, and the
base graph available as the named graph `urn:graph:base`. Each group of
rules with the same order is one Logic Script run over the graph as it
stands when the group starts.

All 609 cases of the W3C SHACL 1.2 suite
pass: Core, node expressions, SHACL-SPARQL, inference rules and UI
ordering. Recursive shapes are not supported.

## ODRL in detail

`--odrl` evaluates a snapshot of ODRL policies, candidate requests and the
state of the world they are made in. An `eval:Evaluation` resource selects
them, from one Turtle file or from the union of several RDF inputs.

The report lists conflicts between permissions and prohibitions. Each
request gets one decision — `Allowed`, `Prohibited`, `NotApplicable` or
`Undetermined`.

Each rule has one assignee, one action and one target. Constraints compare properties of the state with plain values
or with DPV categories, and can be combined with `odrl:and`, `odrl:or` or
`odrl:xone`. A permission can require duties, and each request carries the
evidence that its duties are fulfilled.

With `--stream-messages`, each RDF Message of a log, such as a Jelly
stream, is combined with the other inputs into a snapshot of its own and
gets its own report. The policies can then live in a background file, and
each message can hold one request with its evaluation and state of the
world, as in the [research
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

## Troubleshooting

If a run succeeds but an answer is missing, try [`--why-not`](#questions-and-explanations)
with the goal you expected to hold. If the run stops with an error,
look for its wording below.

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

## Testing and releasing

![Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.](assets/book/development/01-tests.svg)

<p aria-hidden="true"><em>Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.</em></p>

### Run the tests

`npm test` runs the unit, example, conformance, command-line and
playground tests, together with the upstream test suites. The browser
tests need Chrome; set `CHROME` to its executable if it is not found. On a
machine with little memory, cap the full run:

```sh
systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test
```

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
JSON-LD documents. After an intentional change to an example,
regenerate its files with `node tools/update-examples.js [NAME ...]` and
review the differences.

### Upstream suites and benchmarks

`npm run sync` refreshes the upstream test suites in `.cache/`, the QUDT
catalog and the benchmark inputs, and records their revisions in
`test/upstream.json`. GitHub Actions keeps the `.cache/` suites between
runs, keyed on that file, so CI fetches them again only after a sync has
changed it. Only a full run writes `REPORT.md`. A full run or a run
that names `w3c` refreshes the W3C EARL reports. The SPARQL RL
runner checks syntax, well-formedness and stratification at the stage named
by each test. It runs evaluation through the command-line entry point and
compares RDF graphs up to blank-node renaming. CI runs `npm
test` on the latest stable Node.js release and the one before it. With
`EYEMIND_CLI_ALL=1` on the latest release, every command-line case runs in
a separate process. The Logic Script specification
suite uses the library’s JavaScript program reader. `npm run bench`
runs the RDF reasoning and Jelly codec benchmarks.
[Upstream test inputs](https://github.com/eyereasoner/eyemind/blob/main/test/UPSTREAM.md) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Benchmarks](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md)

Each language's conformance suite accepts `--command`, so it can test
another implementation as well.
[Logic Script](https://eyereasoner.github.io/eyemind/ls-conformance/) ·
[Logical English](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Prolog](https://eyereasoner.github.io/eyemind/pl-conformance/)

### Publish a release

From a clean checkout, run `./release patch "Describe the changes"`. The
script switches to `main` and updates it, runs the tests, bumps the
version, refreshes the reports for the release, and pushes the release
commit together with its annotated tag. GitHub workflows then publish the
site, the GitHub release and the npm package. Before publishing, the npm
workflow installs the packed package and runs an example from it, because
the release script and CI test the commit rather than the package. Use
`node tools/submit-reports.js --dry-run` to inspect the EARL submissions
before opening the pull requests at the W3C.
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

## How eyemind is developed

eyemind is developed with agentic coding tools. Such a tool runs commands,
reads files and logs, edits code, runs the tests and inspects the results,
in a loop inside the repository. The research and development of eyemind
benefited greatly from this. The languages of Parts II and IV, the
reasoner, the proof checker, the command line, the library and the
playground would have been far beyond the time of one maintainer without
an agent doing much of the reading, writing and checking. Most of what
makes this work is ordinary software engineering.

### Reading and checking

Much of software engineering is reading: the code around a change, the
history of a file, stack traces, CI logs, the documentation and source of
dependencies. An agent reads all of it quickly, so a cause that is written
down somewhere, such as one error line among many cancelled jobs, is found
in minutes. It then works in a loop: form a hypothesis, make a change, run
something that could show the change is wrong, and read the result.
Because checks cost it little effort, it can afford those that people
tend to skip, such as repeating a benchmark or comparing two versions of a
dependency on the same workload.

### Tests, guardrails and small steps

The work of an agent is as reliable as the checks it has to pass. Tests
define correct behaviour, coverage points at untested cases, linters and
type checkers catch whole classes of mistakes, and CI repeats everything
in a clean environment. Hooks, protected branches and release checks stop
mistakes, provided the agent looks for the cause of a refusal instead of
bypassing it. Pushing, merging, publishing and other actions that are hard
to undo are proposed and confirmed first. Changes are made and tested one
at a time, and risky experiments happen in a scratch copy, so a wrong step
is caught at the next check.

### Decisions and context

An agent is good at investigating a problem and at carrying out a
decision. It is less reliable at deciding what suits a project, such as
which platforms to support or whether some machinery is worth its upkeep.
The agent reports what it found and the options, the maintainer decides,
and the agent implements and verifies the decision. An agent knows only
what it can read, so written instructions on how to build, test and
release, on conventions and constraints, and on the reasons behind earlier
decisions make a large difference. They help every new contributor in the
same way.

### Programming languages

The model behind an agent was trained on a large amount of source code in
many languages, together with documentation, specifications, tutorials,
discussions and test suites. It learned how programs are structured, what
constructs mean and which mistakes are common. Much of this transfers,
since variables, functions, recursion and data structures appear in
almost every language, and related languages share deeper ideas: facts,
rules, unification and backtracking connect Prolog, Datalog and
Notation3. For less common languages there is less training material, and
dialects get mixed up or a built-in is assumed that does not exist. The
loop makes up for this: the agent reads the specification or the
interpreter, runs the program and compares the result with a reference
implementation, so a wrong assumption shows up as a failing run.

### Limits

An agent tends to fix one problem after another without asking whether
the setup itself is the problem, so the maintainer has to say when
something should be simpler. It can state a guess in the same tone as a
fact, so its claims need evidence such as output or measurements. Commands
that discard uncommitted changes are as dangerous for it as for people,
problems in the local environment, such as an old installation or a stale
cache, are found late, and too many questions cost the maintainer's
attention while too few leave decisions to the agent.

### eyemind's checks

For eyemind, the checks around the agent matter more than the agent
itself. The specification comes first, and the conformance suites are
written from it, never from eyemind's own output. The W3C and other
upstream test suites decide what is correct for RDF, SPARQL and SHACL, and
the published Logical English examples decide it for Logical English. As
chapter 3 explains, the proof checker never calls the engine, so a forged
proof fails. Saved example outputs are regenerated and compared after
every change, and each release runs the full test suite first, as
described under [Testing and releasing](#testing-and-releasing). Written
project instructions give the agent this context in every session, while
the direction stays with the maintainer.
