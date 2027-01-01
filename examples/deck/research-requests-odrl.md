# Research requests streamed to ODRL

*Research requests streamed as Jelly each get an ODRL report against policies in a Turtle background: one allowed, one awaiting duty evidence, one not applicable.*

[research-requests-odrl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/research-requests-odrl.ttl) · [data/research-requests-odrl.jelly](https://github.com/eyereasoner/eyemind/blob/main/examples/data/research-requests-odrl.jelly) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-requests-odrl.ttl) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-requests-odrl)

---

## The question

An archive allows research use of contact data once attribution is
recorded. Requests arrive one by one, as RDF Messages in a
[Jelly](https://w3id.org/jelly/) stream. What does the
[ODRL](https://www.w3.org/TR/odrl-model/) policy decide for each?

---

## Intuitive answer

One may go ahead, one has to wait and one is not covered. Each request is a letter that is opened and judged by
itself, with the same rules lying next to it. "Wait" means that the evidence of attribution is missing. "Not covered"
means that the purpose is not research at all.

---

## Historical background

In 2002 the first Creative Commons licences appeared, in a few standard
forms. Most of them allow reuse on one condition, that the maker is named.
ODRL calls such a condition a *duty*, and version 2.2 became a W3C
Recommendation in 2018. The archive here works the same way. Research is
allowed once the attribution is on record, so one request has to wait for
its evidence.
[Creative Commons license](https://en.wikipedia.org/wiki/Creative_Commons_license) · [ODRL 2.2](https://www.w3.org/TR/odrl-model/)

---

## What we tell eyemind

`research-requests-odrl.ttl` is the background: the agreement, its
permission with a compound constraint over
[DPV](https://w3id.org/dpv/2.3/dpv/) purposes and personal data categories,
the attribution duty, and the taxonomy links it needs.

`data/research-requests-odrl.jelly` holds three messages. Each has its own
`eval:Evaluation`, a request and its state of the world; the first, written as
Turtle, is

```turtle
:evaluation1 a eval:Evaluation ; eval:policy :agreement1 ; eval:request :ready .
:ready eval:state :researchState ; eval:fulfilledDuty :credit .
:researchState dpv:hasPurpose dpv:AcademicResearch .
```

`--odrl --stream-messages` evaluates each message together with the
background, as one ODRL snapshot.

---

## What eyemind concludes

An ODRL report for each message:

```turtle
:ready eval:decision eval:Allowed .
:pending eval:decision eval:Undetermined .
:marketing eval:decision eval:NotApplicable .
```

The pending request records no attribution, so the report gives an
`eval:Uncertainty` with the reason `eval:MissingDutyEvidence`. The
marketing request has a purpose outside research and an unmet constraint.

---

## Try it

```sh
node bin/eyemind.js --odrl --stream-messages examples/research-requests-odrl.ttl examples/data/research-requests-odrl.jelly
```

Add `eval:fulfilledDuty :credit` to the pending request, and it is allowed
too.
