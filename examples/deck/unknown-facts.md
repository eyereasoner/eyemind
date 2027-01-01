# Unknown facts

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/unknown-facts.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts)

## The question

A pilot register confirms that one file has no decision, and leaves the
rent of the applicant and of the partner open. A second file is complete.
Which outcomes can already be computed for each file, and which data does
each open outcome lack?

## Intuitive answer

More than you might think. "False and something unknown" is false, whatever the unknown turns out to be. "True or
something unknown" is true. For everything else the open file has to wait, mostly for the rent, and each open outcome
says what it waits for. The complete file settles all twelve. It also matters that "there is no decision" is something
we know, while "we do not know the rent" is not.

## Historical background

Jan Łukasiewicz published a logic with a third truth value in 1920, and
Stephen Cole Kleene another in 1938. In Kleene's strong logic, false AND
unknown is false and true OR unknown is true, since either answer for the
unknown value gives the same result. SQL uses a fragment of that logic for
comparisons with NULL. Here, the rules decide a conjunction and a
disjunction the same way while the rent is still unknown.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic)

## What we tell eyemind

Each file in the JSON-LD data lists its register entries as blank nodes,
with a field and an amount or a code, or typed `ex:ConfirmedAbsent`. The
program's facts name the four fields, the outcomes each one requires, and
how the four combined outcomes are built. Rules write their conclusions in
a named graph per file, a `graph` node whose `@id` is the file. A field
with a value is known, a confirmed absence is absent, and a field with
neither is unknown: a `not` over each of two graph patterns of that named
graph. An outcome lacks each required field that is unknown. The rent test
compares the amount with 500. In a conjunction a false test decides the
outcome, and in a disjunction a true one. Otherwise the rent test decides,
or the outcome lacks the rent. Three queries report the statuses, values
and missing items as RDF quads.
[Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le)

## What eyemind concludes

The answers are those of the Logical English version for its two
scenarios. The open file has two definite outcomes: the conjunction with
false is false, and the disjunction with true is true. Its other ten
outcomes lack the rent, and the comparison of the two rents also lacks the
partner rent. The completed file's rent
of 650 decides all twelve outcomes, among them a raised rent of 750, and
it lacks nothing.

```js
result_rdf(iri('http://example.org/register#decision'), iri('http://example.org/register#status'), iri('http://example.org/register#absent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent'), iri('http://example.org/register#status'), iri('http://example.org/register#unknown'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-and-false'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-or-true'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#open-file'))
```

## What the proof establishes

The proof records which entries each file holds, and the call tables of the
negated patterns show that neither a value nor an absence was found for the
open rent. The checker replays each firing, so the deciding value of the
conjunction and the disjunction rests on the test alone. The report ends
with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/unknown-facts.jsonld examples/data/unknown-facts.jsonld
node bin/eyemind.js --proof examples/unknown-facts.jsonld examples/data/unknown-facts.jsonld
node bin/eyemind.js --check-proof examples/proof/unknown-facts.jsonld examples/unknown-facts.jsonld examples/data/unknown-facts.jsonld
```
