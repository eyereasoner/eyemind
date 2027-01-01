# Deontic logic

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/deontic-logic.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/deontic-logic.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deontic-logic.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deontic-logic.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deontic-logic.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=deontic-logic)

## The question

Alice had to obtain consent and was not allowed to share a record. She
shared it anyway, then notified the data protection officer, which the
rules accept as compensation for sharing. She never obtained consent.
Which norms did she break, and does her case need a review?

## Intuitive answer

She broke two norms, and yes, her case needs a review. Making up for something does not undo it. Sharing the record
was wrong and stays on the list, but the notification makes up for it. Nothing makes up for the missing consent, and
that is why somebody has to look at the case.

## Historical background

Georg Henrik von Wright's 1951 paper in *Mind* helped establish modern
deontic logic as a formal study of obligation and permission. Roderick
Chisholm's 1963 note on contrary-to-duty imperatives asked how to reason
about duties that arise after a violation. The notification here is such a
duty, and the rules keep the violation on record beside the amends.
[Von Wright, Deontic Logic](https://academic.oup.com/mind/article-abstract/LX/237/1/941536) · [Chisholm, Contrary-To-Duty Imperatives and Deontic Logic](https://academic.oup.com/analysis/article-abstract/24/2/33/192772)

## What we tell eyemind

The JSON-LD data states the norms and the observations as triples:
`obliged`, `prohibited` and `compensatedBy`, and `performed` and
`notPerformed`. An action nobody reported on is assumed neither way. One
rule finds an obligation observed not met, and another a prohibition
observed broken. Each makes the violation a blank node witness with its
kind and action, one per actor and action. A third rule records the
compensation of a prohibited action when its compensating action was
performed. A `not` over a graph pattern leaves a prohibited action
uncompensated when no compensation was concluded for it. eyemind decides it
after the compensation rule has finished: stratified negation. A missed
obligation is never compensated, and one uncompensated violation requires a
review. Three queries report the violations, the compensations and the
status as RDF. The rulebook is illustrative and says nothing about legal
compliance.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/deontic-logic)

## What eyemind concludes

Alice has two violations, a missed obligation for consent and a prohibited
action for sharing. The sharing is compensated by the notification but
stays on record. The missed consent is not compensated, so her status is
`requires_review`. These are the answers of the Logic Script version,
with each violation a blank node instead of a compound term.

```js
result_rdf(skolem(8, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#obtain_consent')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/deontic#MissedObligation'), 'default_graph')
result_rdf(skolem(9, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#share_record')]), iri('http://example.org/deontic#compensation'), iri('http://example.org/deontic#notify_dpo'), 'default_graph')
result_rdf(iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#status'), iri('http://example.org/deontic#requires_review'), 'default_graph')
```

## What the proof establishes

Each violation's step names its witness, a Skolem term built from the rule
and the actor and action, and the checker builds it again when it replays
the firing. The call table of the negated pattern holds the sharing's
compensation, so the listing of uncompensated violations rightly leaves the
sharing out. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/deontic-logic.jsonld examples/data/deontic-logic.jsonld
node bin/eyemind.js --proof examples/deontic-logic.jsonld examples/data/deontic-logic.jsonld
node bin/eyemind.js --check-proof examples/proof/deontic-logic.jsonld examples/deontic-logic.jsonld examples/data/deontic-logic.jsonld
```
