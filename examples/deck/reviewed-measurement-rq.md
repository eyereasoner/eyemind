# Checking for a reviewed temperature

*ASK checks whether an accepted review names a recorded temperature using an RDF triple term.*

[reviewed-measurement-rq.rq](https://github.com/eyereasoner/eyemind/blob/main/examples/reviewed-measurement-rq.rq) · [data/reviewed-measurement-rq.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/reviewed-measurement-rq.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reviewed-measurement-rq.srj) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reviewed-measurement-rq.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reviewed-measurement-rq.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reviewed-measurement-rq)

---

## The question

The station log records temperatures separately from the reviews that name
them. Is there an accepted review of a recorded north-station temperature?

---

## Intuitive answer

Yes, the one of 18 °C. A review says "this reading is fine", and it quotes the reading. But whoever quotes something
does not prove that it was ever measured. So look for a reading that is in the log *and* is quoted by an accepted
review. The review of 19 °C quotes a reading that the log does not have.

---

## Historical background

The first record of an editor having papers judged before publication dates
from 1665. The editor was Henry Oldenburg, who founded the *Philosophical
Transactions* of the Royal Society. A review is only useful when it is clear
what was reviewed. The query here asks for that link. It accepts a review
only when the reviewed statement is a temperature the station recorded.
[Scholarly peer review](https://en.wikipedia.org/wiki/Scholarly_peer_review) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

---

## What we tell eyemind

The north station recorded 18 °C. One accepted review names that reading.
Another names 19 °C, which does not occur as a north-station reading in the
log. The query joins a recorded reading to a review using the subject,
predicate and object of the reading.

```sparql
ASK WHERE {
  VALUES ?station { :northStation }
  ?station :temperatureC ?reading .
  ?review :about <<( ?station :temperatureC ?reading )>> ;
    :status :accepted .
}
```

---

## What eyemind concludes

The answer is `true`. The review of 18 °C matches both patterns. The triple
term in the review of 19 °C names that temperature statement. Only the
separate log triples supply recorded readings.

```js
sparql_ask('true')
```

---

## What the proof establishes

The saved report ends with `verdict('checked')`. The checker verifies that
the compiled pattern has a solution in the data. The boolean describes the
log and its review records.

---

## Try it

Run these commands from the repository root.

```sh
node bin/eyemind.js examples/reviewed-measurement-rq.rq examples/data/reviewed-measurement-rq.ttl
node bin/eyemind.js --proof examples/reviewed-measurement-rq.rq examples/data/reviewed-measurement-rq.ttl
node bin/eyemind.js --check-proof examples/proof/reviewed-measurement-rq.jsonld examples/reviewed-measurement-rq.rq examples/data/reviewed-measurement-rq.ttl
```

Remove the accepted review of 18 °C in the playground to see the answer
change to `false`.
