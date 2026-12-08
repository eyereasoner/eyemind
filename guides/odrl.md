# Policies with ODRL

*Updated 9 December 2026*

![Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.](../assets/guides/odrl/01-decisions.svg)

<p aria-hidden="true"><em>Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.</em></p>

The [Open Digital Rights Language](https://www.w3.org/TR/odrl-model/)
(ODRL) states who may do what with which asset: permissions, prohibitions
and the duties that come with them. `--odrl` evaluates a snapshot of such
policies against candidate requests and the state of the world they are
made in, and writes a report with a decision for each request: `Allowed`,
`Prohibited`, `NotApplicable` or `Undetermined`. The evaluation compiles to
Logic Script, so each decision has a checked proof.

## Historical background

ODRL grew out of the earlier ODRL Initiative. Its Information Model 2.2
became a W3C Recommendation on 15 February 2018, and gives policies, permissions, prohibitions and duties the
meaning that `--odrl` evaluates.
[ODRL Information Model 2.2](https://www.w3.org/TR/odrl-model/)

## A snapshot

A snapshot is one Turtle file, or the union of several RDF inputs, with an
`eval:Evaluation` resource that selects the policies and requests and says
how a conflict is resolved. In the fictional
[handicap card](https://eyereasoner.github.io/eyemind/examples/deck/handicap-card)
example, a civic office considers cards for Alice and Bob. Both have an
approved assessment and verified residence, but Bob also has an
administrative hold. Alice's request is allowed. Bob's meets a permission
and a prohibition at once; prohibitions win in this evaluation, so his
request is prohibited and the report names the conflict, the two policies
and the two rules behind it.

```sh
eyemind --odrl examples/handicap-card.ttl
eyemind --odrl -c examples/handicap-card.ttl    # with a checked proof
```

Constraints compare properties of the state with values or with categories,
and combine with `odrl:and`, `odrl:or` and `odrl:xone`. Categories come from
the [Data Privacy Vocabulary](https://w3id.org/dpv) (DPV): a request for
academic research, with a work email address, matches a policy written for
research and development over contact data, following the taxonomies'
broader links.
[Research snapshot](https://eyereasoner.github.io/eyemind/examples/deck/research-snapshot-odrl)

## Duties and their evidence

![Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.](../assets/guides/odrl/02-duties.svg)

<p aria-hidden="true"><em>Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.</em></p>

A permission can require a duty, such as crediting the source, and each
request carries the evidence that the duty is fulfilled. With
`--stream-messages`, the policies form a background and every RDF Message,
such as each request in a Jelly stream, is a snapshot of its own with its
own report. In the research requests example, the request with its credit
recorded is allowed, the one still without it is undetermined, with the
missing duty evidence as its reason, and a marketing request falls outside
the research purpose and is not applicable.
[Research requests](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl) ·
[RDF Messages and streaming](rdf-messages.md)

## With the RDF profiles

`--odrl` combines with `--owl2rl`, `--skos`, `--qudt` and `--shacl`. The
snapshot then reads what the profiles entail about each request's state,
such as an observation a property chain derives, or a `skos:broadMatch` from
a local category to DPV, and the output adds the profiles' own reports.
[Research access with OWL 2 RL and SKOS](https://eyereasoner.github.io/eyemind/examples/deck/research-access-odrl) ·
[Package holiday with SHACL](https://eyereasoner.github.io/eyemind/examples/deck/package-holiday-odrl) ·
[Reasoning over RDF](rdf-profiles.md)

## In detail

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
