# A balance from an event log

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/state-transitions.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/state-transitions.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/state-transitions.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/state-transitions.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/state-transitions.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=state-transitions)

## The question

An account opens with 100. Its log then records a deposit of 25, a
withdrawal of 40 and a withdrawal of 20, in that order. What is the
balance?

## Intuitive answer

65. Walk through the log: 100, then 125, then 85, then 65. To know the balance after an event, take the one before it
and apply the event. Nothing is overwritten, so you can still look up each balance along the way.

## Historical background

The merchant Amatino Manucci kept the ledger of the firm of Giovannino
Farolfi in 1299 and 1300, and it is among the first that show full
double-entry bookkeeping. Such a book does not erase. It adds a line, and
the balance is what the lines amount to. Programmers call the same idea
event sourcing. The balance in this example is computed from the log each
time.
[Double-entry bookkeeping](https://en.wikipedia.org/wiki/Double-entry_bookkeeping) · [Martin Fowler, Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html)

## What we tell eyemind

The JSON-LD data gives the account its opening balance and its `events` as
a `@list`, so the log is an RDF list whose order is part of the data; each
event is a node without `@id`, typed `ex:Deposit` or `ex:Withdrawal`. The
logical relation `balance(Log, Before, After)` folds over the list: after
`rdf:nil`, a fact with a variable, the balance is what it was; a backward
rule per kind of event matches a list cell with that event in
`rdf:first`, applies the amount, and continues with `rdf:rest`. The query
starts the fold at the opening balance.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/state-transitions)

## What eyemind concludes

The balance is 65, as in the Logic Script example. No balance is stored
and overwritten: each intermediate state is an answer of `balance`.

```js
result_rdf(iri('http://example.org/bank#account'), iri('http://example.org/bank#balance'), 65, 'default_graph')
```

## What the proof establishes

The checker answers each `balance` call again, from the list cell and its
event in the data down to `rdf:nil`. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/state-transitions.jsonld examples/data/state-transitions.jsonld
node bin/eyemind.js --proof examples/state-transitions.jsonld examples/data/state-transitions.jsonld
node bin/eyemind.js --check-proof examples/proof/state-transitions.jsonld examples/state-transitions.jsonld examples/data/state-transitions.jsonld
```
