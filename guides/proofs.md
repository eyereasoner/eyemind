# Proofs you can check

*Updated 9 December 2026*

![Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.](../assets/guides/proofs/01-check.svg)

<p aria-hidden="true"><em>Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.</em></p>

Reasoning with Logic Script, Logical English, Prolog, Notation3, SPARQL or
an RDF profile uses the same proof format. The proof cites clauses of the
Logic Script program that eyemind ran.

## Historical background

In 1996 George Necula and Peter Lee described proof-carrying code: a program
comes with a formal proof that the host can check quickly before running
it. eyemind's proofs follow the same division of labour. The reasoner
does the search, and the checker only verifies what the proof records
against the program.
[Proof-carrying code, Wikipedia](https://en.wikipedia.org/wiki/Proof-carrying_code)

## What a proof holds

```sh
eyemind --proof examples/socrates.js > proof.js                 # the proof
eyemind --check-proof proof.js examples/socrates.js             # its check
eyemind -c examples/socrates.js                                 # both at once
```

A proof is a JavaScript document that the checker reads as data. Compiled
Notation3 and SRL use terms such as `rdf(S, P, O)` for triples and
`inf(S, P, O)` for SRL inferences. The proof of `examples/socrates.js`
shows the format's three parts.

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

- **The claims** are the run's conclusions.
- **The call tables**, `called(Call, Answers)`, list every answer of each call
  the original questions make: here the query `type(X, Y)`.
- **The listings**, `derived(Pattern, Facts)`, list every fact forward rules
  derived for a relation those searches consult.
- **The steps** record the firing behind each listed fact: the rule, its
  bindings and the goals it used; and, for a goal whose call rests on derived
  facts, how that goal was derived. `type(_, _)` is a relation the rule
  derives, so the stated fact `type('socrates', 'human')` has a step citing
  clause 1.

Checking is one procedure. The checker answers each original question by
searching it against the program, one level at a time, with every inner call
answered from its call table, and checks each table the same way, so a wrong
table shows up as a disagreement. Each listing must be closed under the
forward rules, and each listed fact must **replay** its recorded firing: the
checker re-runs the rule from no bindings, with primitives computed and
negations, collections and first answers taken from the tables at the
bindings they had when they ran, and each witness bound to the Skolem term of
its firing. The claims must then be exactly the answers: a claim the question
does not return fails, and so does an answer the proof leaves out. A step,
table or listing the check does not use fails it too, so nothing in a proof
goes unchecked.

The report is a document too, or JSON with `--json`:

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

A `checked` verdict establishes that every claim follows from the program
and every required answer of the original questions is claimed. When the
run reports only derived facts, source facts and backward-only answers are
not required conclusions. A failed check lists `failure(Detail)` facts, ends with `verdict(failed(N))` and exits
with code 2. A halted run's proof establishes that its claims follow, without
establishing answer completeness. To check answers to `--goal` questions,
pass the same goals when checking. The report's comments explain which
checks succeeded, with references to Sections 11.2–11.6 of the
specification; they are JavaScript comments, so reading the report with
`facts_from` still gives just its claims, failures and verdict.
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking) ·
[JSON check reports](command-line.md#json-check-reports)

## A forged proof fails

![Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.](../assets/guides/proofs/02-forged.svg)

<p aria-hidden="true"><em>Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.</em></p>

Add one claim to the proof above, `type('plato', 'mortal')`, and check it
again:

```js
failure('the question does not return this answer: type(\'plato\', \'mortal\')')
verdict(failed(1))
```

The check exits with code 2. Leaving out an answer fails in the same way, and
so does a step that cites the wrong clause or bindings. The checker never
calls the reasoner to fill a gap, so missing evidence fails instead of being
quietly derived again, and checking someone else's proof runs none of their
code. Every proof eyemind returns has been checked first; a result this
format cannot certify, such as an order that rests on derived facts, is
refused rather than returned unchecked.

Some results cannot be certified by this format, and `--proof` then reports an error while a plain run still gives the answers:

- a first answer or a collection whose order rests on derived facts with more than one answer, since a listing does not show the order facts were derived in (a `findall_sorted` of ground items does not depend on it);
- a firing of a `restricted` rule whose guard is a negation, which held before the firing but no longer does after it;
- `compare/3` on terms that are not ground, and rules appended by templates whose generators consult derived facts or introduce witnesses;
- a call table larger than the bound of [Resource limits](command-line.md#resource-limits).

## Explaining an answer

A Logical English proof can also be read aloud: `--explain` checks the proof,
then fills the document's own templates with the values it records, in the
document's own language.
[Logical English in ten languages](logical-english.md#answers-that-explain-themselves)

## Checking the translation

![Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.](../assets/guides/proofs/03-unused.svg)

<p aria-hidden="true"><em>Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.</em></p>

A checked proof shows that the conclusions follow from the program, not
that the program says what the law or the textbook says. `--unused` points
at the clauses no conclusion needs, where a translation is most likely
decorative, incomplete or untested:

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

A clause is listed when no conclusion's proof uses it; a clause only a
negation consults, as `not(s('a'))` consults `q('b')`, is listed only if
leaving it out changes no conclusion.

[Unused clauses](command-line.md#unused-clauses)

## Try it

The playground shows a proof, its check, the checked answers or the unused
clauses of any example, and checks a saved proof you paste in. Every example
not run as a stream keeps its proof and check report beside its conclusions,
so you can change a fact and compare.
[Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates) ·
[Examples](https://eyereasoner.github.io/eyemind/examples/)
