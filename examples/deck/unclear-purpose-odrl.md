# An unclear purpose in ODRL

*A policy can often decide a request although nobody knows its exact purpose.*

[unclear-purpose-odrl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/unclear-purpose-odrl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unclear-purpose-odrl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unclear-purpose-odrl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unclear-purpose-odrl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unclear-purpose-odrl)

## The question

An archive permits research on a dataset and prohibits marketing. Three of
the four requests say only that their purpose is one of two. Which requests
can the archive decide now, and about which one must it ask a question?

| Request | Its purpose |
| --- | --- |
| `:thesis` | academic research |
| `:sponsored` | academic or commercial research |
| `:mailing` | direct marketing or advertising |
| `:survey` | commercial research or direct marketing |

## Intuitive answer

It can decide three, and only about the survey does it have to ask. If you do not know which of two it is, try both.
The sponsored study is research either way, so it may go ahead. The mailing is marketing either way, so it may not.
For the survey it makes a difference, and only there is a question worth the trouble.

## Historical background

The General Data Protection Regulation, made in 2016 and applied since 25
May 2018, requires that personal data are “collected for specified, explicit
and legitimate purposes”. ODRL gives policies a term for this:
`odrl:purpose` is a “defined purpose for exercising the action” of a rule.
The Data Privacy Vocabulary arranges purposes under broader ones, so a
policy about research also covers academic research. The example asks what
such a policy decides when the purpose is not yet specific.
[GDPR, Article 5](https://gdpr-info.eu/art-5-gdpr/) ·
[W3C, ODRL Vocabulary](https://www.w3.org/TR/odrl-vocab/) ·
[DPV 2.3 purposes](https://github.com/w3c/dpv/blob/master/2.3/dpv/modules/purposes.ttl)

## What we tell eyemind

The policy has one permission and one prohibition. Each tests the purpose.

```turtle
:policy a odrl:Set ;
    odrl:profile eval:SnapshotProfile ;
    odrl:conflict odrl:prohibit ;
    odrl:permission :research ;
    odrl:prohibition :noMarketing .
:research odrl:assignee :partner ; odrl:action odrl:use ; odrl:target :dataset ;
    odrl:constraint :forResearch .
:noMarketing odrl:assignee :partner ; odrl:action odrl:use ; odrl:target :dataset ;
    odrl:constraint :forMarketing .
:forResearch odrl:leftOperand odrl:purpose ; odrl:operator odrl:isA ; odrl:rightOperand dpv:ResearchAndDevelopment .
:forMarketing odrl:leftOperand odrl:purpose ; odrl:operator odrl:isA ; odrl:rightOperand dpv:Marketing .
```

Every request has a state of the world. Where the purpose is not known,
`eval:oneOf` lists the values it can have. It has exactly one of them.

```turtle
# One purpose is known. Of the others we know that it is one of two.
:thesisState a eval:State ; eval:subject :partner ;
    odrl:purpose dpv:AcademicResearch .
:sponsoredState a eval:State ; eval:subject :partner ;
    odrl:purpose [ eval:oneOf ( dpv:AcademicResearch dpv:CommercialResearch ) ] .
:mailingState a eval:State ; eval:subject :partner ;
    odrl:purpose [ eval:oneOf ( dpv:DirectMarketing dpv:Advertising ) ] .
:surveyState a eval:State ; eval:subject :partner ;
    odrl:purpose [ eval:oneOf ( dpv:CommercialResearch dpv:DirectMarketing ) ] .
```

## What eyemind concludes

`--odrl` decides a request with an open value once for every value. When all
cases agree, that is the decision.

```turtle
:thesis eval:decision eval:Allowed .
:sponsored eval:decision eval:Allowed .
:mailing eval:decision eval:Prohibited .
:survey eval:decision eval:Undetermined .
```

For the survey the cases differ, and the report shows both:

```turtle
:survey eval:openCase
    [ a eval:Case ; odrl:purpose dpv:CommercialResearch ;
      eval:decision eval:Allowed ; eval:permission :research ] ,
    [ a eval:Case ; odrl:purpose dpv:DirectMarketing ;
      eval:decision eval:Prohibited ; eval:prohibition :noMarketing ] .
```

In LS form:

```js
rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))
rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))
rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))
rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))
```

## What the proof establishes

The sponsored study may go ahead. Whether its research is academic or
commercial makes no difference, since the policy permits both. The mailing is
prohibited either way. Neither decision guesses a purpose: the proof
contains every case, and the checker repeats each of them.

The survey is undetermined, and its two cases say what to ask. One answer
from the applicant settles it.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js --odrl examples/unclear-purpose-odrl.ttl
node bin/eyemind.js --odrl --prove-and-check examples/unclear-purpose-odrl.ttl
```

Leave out `dpv:DirectMarketing` for the survey, as if the applicant had
answered. The survey is then allowed.
