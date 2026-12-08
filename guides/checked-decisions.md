# Reviewing decisions with checked proofs

*Updated 9 December 2026*

![Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.](../assets/guides/checked-decisions/01-review.svg)

<p aria-hidden="true"><em>Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.</em></p>

In a fictional review of reflective roofs, one study reports cooling and a
replication initially reports an unclear effect. A corrected replication
reports cooling. The example asks for an assessment as of each review date
and for the exact report used for each study.
[Open the research example](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-en-le) ·
[See the rules and saved answers](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## Historical background

The phrase replication crisis was coined in the early 2010s, as researchers
became aware that many published findings did not hold up when repeated.
In 2015 the Reproducibility Project: Psychology, coordinated by Brian
Nosek, redid 100 studies; of 97 original studies with significant effects,
36% replicated successfully. A review that records which report it relied
on, and when, can be revisited when a replication or a correction arrives.
[Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Review the rules and the evidence

Read each rule against the policy, contract or procedure it represents.
This is also the review step for rules drafted by a language model. Give
the program scenarios with known answers, including a changed fact or an
exception. In the roof example the March assessment reports mixed findings and
the April assessment reports replicated support. The proof cites
the rule that selects the latest report available at each review date.

## Share a decision someone else can check

Keep the inputs, the question and its proof together. If you ask a question
with `--goal`, supply it again when checking. A colleague can check that
the result follows and that the proof accounts for all required answers.

```sh
node bin/eyemind.js --proof examples/research-evidence-en.le > proof.js
node bin/eyemind.js --check-proof proof.js examples/research-evidence-en.le
```

Logical English, Prolog, Notation3 and SPARQL reasoning inputs compile to
Logic Script. RDF profiles also supply Logic Script rules, so the proof
cites clauses in the same format whichever input supplied them. For an
access decision, the ODRL guide shows how checked results can accompany
permissions, prohibitions and duties.
[Proofs you can check](proofs.md) ·
[Policies with ODRL](odrl.md)
