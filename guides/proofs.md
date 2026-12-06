# Proofs you can check

*Updated 6 December 2026*

![Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.](../assets/guides/proofs/01-check.svg)

A reasoner that only gives answers asks you to trust it. eyemind gives each
answer with a proof, and a separate checker decides whether the proof holds:
Mind reasons, Checker never takes Mind's word for anything, as
[The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) tells.
Every input gets the same kind of proof, whether it was written in Logic
Script, Logical English, Prolog, Notation3, SPARQL or one of the RDF
profiles, because each compiles to a Logic Script program and the proof
cites that program's clauses.

## What a proof holds

```sh
eyemind --proof examples/socrates.js > proof.js                 # the proof
eyemind --check-proof proof.js examples/socrates.js             # its check
eyemind -c examples/socrates.js                                 # both at once
```

A proof is a JavaScript document that is read as data, never run. It holds
the claims, the answers to the program's questions; a step for each derived
fact, naming the clause that fired, its bindings and the facts it used; and a
certificate, the call tables and listings of derived facts that the
questions consulted:

```js
type('socrates', 'mortal')
type('socrates', 'human')

step(type('socrates', 'mortal'), clause(3), {S: 'socrates', A: 'human', B: 'mortal'}, [type('socrates', 'human'), subclass_of('human', 'mortal')])
step(type('socrates', 'human'), clause(1), {}, [])
```

Checker answers each question again from the certificate, one level at a
time against the program, and replays each recorded firing from the source
rule. The claims must be exactly the answers: no more, and no fewer. A step
or table the check does not use fails it too, so nothing in a proof goes
unchecked. The report ends with `verdict('checked')`.
[Proofs in the README](https://eyereasoner.github.io/eyemind/#proofs-and-what-checking-one-means) ·
[Proof checking in the specification](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking)

## A forged proof fails

![Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.](../assets/guides/proofs/02-forged.svg)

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

## Explaining an answer

A Logical English proof can also be read aloud: `--explain` checks the proof,
then fills the document's own templates with the values it records, in the
document's own language.
[Logical English in seven languages](logical-english.md#answers-that-explain-themselves)

## Checking the translation

![Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.](../assets/guides/proofs/03-unused.svg)

A checked proof shows that the conclusions follow from the program, not
that the program says what the law or the textbook says. `--unused` points
at the clauses no conclusion needs, where a translation is most likely
decorative, incomplete or untested. A clause only a negation consults is
listed only if leaving it out changes no conclusion.

```text
$ eyemind --unused program.js
unused(line(2), fact(q('b')))
unused(line(3), implied_by(s(X), q(X)))
unused(line(4), fact(z('c')))
```

[Unused clauses](https://eyereasoner.github.io/eyemind/#unused-clauses) ·
[Checking the translation](https://eyereasoner.github.io/eyemind/#checking-the-translation)

## Try it

The playground shows a proof, its check, the checked answers or the unused
clauses of any example, and checks a saved proof you paste in. Every example
not run as a stream keeps its proof and check report beside its conclusions,
so you can change a fact and compare.
[Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates) ·
[Examples](https://eyereasoner.github.io/eyemind/examples/)
