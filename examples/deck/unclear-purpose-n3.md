# An unclear purpose in ODRL

*A policy can often decide a request although nobody knows its exact purpose.*

[unclear-purpose-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/unclear-purpose-n3.n3) · [data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/unclear-purpose-n3.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unclear-purpose-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unclear-purpose-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unclear-purpose-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unclear-purpose-n3)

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

## Historical background

The General Data Protection Regulation requires that personal data are
“collected for specified, explicit and legitimate purposes”. ODRL gives
policies a term for this: `odrl:purpose` is a “defined purpose for exercising
the action” of a rule. The Data Privacy Vocabulary arranges purposes under
broader ones, so a policy about research also covers academic research. The
example asks what such a policy decides when the purpose is not yet specific.
[GDPR, Article 5](https://gdpr-info.eu/art-5-gdpr/) ·
[W3C, ODRL Vocabulary](https://www.w3.org/TR/odrl-vocab/) ·
[DPV 2.3 purposes](https://github.com/w3c/dpv/blob/master/2.3/dpv/modules/purposes.ttl)

## What we tell eyemind

The data hold the policy, the categories of the purposes and the requests.

```turtle
# The ODRL policy of an archive and four requests to use its dataset.
# Research is permitted and marketing prohibited. Three requests leave open
# which of two purposes they have. :purposeIn lists what it can be.
# Sources https://www.w3.org/TR/odrl-vocab/
#         https://w3id.org/dpv

@prefix : <https://example.org/unclear-purpose#> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix dpv: <https://w3id.org/dpv#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

:policy a odrl:Set ;
    odrl:permission :research ;
    odrl:prohibition :noMarketing .
:research odrl:action odrl:use ; odrl:target :dataset ;
    odrl:constraint [ odrl:leftOperand odrl:purpose ; odrl:operator odrl:isA ; odrl:rightOperand dpv:ResearchAndDevelopment ] .
:noMarketing odrl:action odrl:use ; odrl:target :dataset ;
    odrl:constraint [ odrl:leftOperand odrl:purpose ; odrl:operator odrl:isA ; odrl:rightOperand dpv:Marketing ] .

# Purposes and their broader categories in the Data Privacy Vocabulary.
dpv:AcademicResearch skos:broader dpv:ResearchAndDevelopment .
dpv:CommercialResearch skos:broader dpv:ResearchAndDevelopment .
dpv:DirectMarketing skos:broader dpv:Marketing .
dpv:Advertising skos:broader dpv:Marketing .

:thesis odrl:action odrl:use ; odrl:target :dataset ; :purposeIn ( dpv:AcademicResearch ) .
:sponsored odrl:action odrl:use ; odrl:target :dataset ; :purposeIn ( dpv:AcademicResearch dpv:CommercialResearch ) .
:mailing odrl:action odrl:use ; odrl:target :dataset ; :purposeIn ( dpv:DirectMarketing dpv:Advertising ) .
:survey odrl:action odrl:use ; odrl:target :dataset ; :purposeIn ( dpv:CommercialResearch dpv:DirectMarketing ) .
```

The rules read the policy, so another permission or prohibition with a
purpose needs no new rule. They first decide each request for each purpose
it can have. The purpose itself is then a choice: `log:or` says that one of
the two holds, and `log:never` that they do not both hold.

```n3
# An archive permits research on its dataset and prohibits marketing. Some
# requests say only that their purpose is one of two.
# It decides what is certain anyway: academic or commercial research is allowed,
# direct marketing or advertising prohibited. For a survey that is research or
# marketing it shows the case that stands in the way of each decision.
# Shows an ODRL policy with a purpose constraint, evaluated by cases with
# log:or, log:never, log:certain and log:openCase.

@prefix : <https://example.org/unclear-purpose#> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix eval: <https://eyereasoner.github.io/eyemind/odrl#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix list: <http://www.w3.org/2000/10/swap/list#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# A purpose falls under itself and under every broader category.
{ ?request :purposeIn ?purposes . ?purposes list:member ?purpose } => { ?purpose :under ?purpose } .
{ ?purpose :under ?category . ?category skos:broader ?broader } => { ?purpose :under ?broader } .

# What each rule of the policy says about a request with a given purpose.
{ ?policy odrl:permission ?rule } => { ?rule :states eval:Allowed } .
{ ?policy odrl:prohibition ?rule } => { ?rule :states eval:Prohibited } .
{
  ?rule :states ?decision ; odrl:action ?action ; odrl:target ?target ; odrl:constraint ?constraint .
  ?constraint odrl:leftOperand odrl:purpose ; odrl:operator odrl:isA ; odrl:rightOperand ?category .
  ?request odrl:action ?action ; odrl:target ?target ; :purposeIn ?purposes .
  ?purposes list:member ?purpose .
  ?purpose :under ?category .
} => { (?request ?purpose) :ruled ?decision } .

# The decision for that purpose. A prohibition wins over a permission.
{ (?request ?purpose) :ruled eval:Prohibited } => { (?request ?purpose) :gives eval:Prohibited } .
{ (?request ?purpose) :ruled eval:Allowed . ?SCOPE log:notIncludes { (?request ?purpose) :ruled eval:Prohibited } } => { (?request ?purpose) :gives eval:Allowed } .

# A request has its one purpose, or exactly one of two.
{ ?request :purposeIn ?purposes . ?purposes list:length 1 ; list:member ?purpose } => { ?request odrl:purpose ?purpose } .
{ ?request :purposeIn ?purposes . ?purposes list:length 2 . (?purposes 0) list:memberAt ?one . (?purposes 1) list:memberAt ?two } => { ?request :eitherOf (?one ?two) } .
{ ?request :eitherOf (?one ?two) } => { { ?request odrl:purpose ?one } log:or { ?request odrl:purpose ?two } } .
{ ?request :eitherOf (?one ?two) } => { { ?request odrl:purpose ?one, ?two } log:never true } .

# In each case the purpose settles the decision, and there is only one.
{ ?request odrl:purpose ?purpose . (?request ?purpose) :gives ?decision } => { ?request eval:decision ?decision } .
{ ?request :purposeIn ?purposes } => { { ?request eval:decision eval:Allowed, eval:Prohibited } log:never true } .

# A decision that holds in every case is final. For another request, each
# possible decision comes with a case without it.
{ { ?request eval:decision ?decision } log:certain true } => { ?request :final ?decision } .
{ ?request :final ?decision } log:query { ?request eval:decision ?decision } .
{ { ?request eval:decision ?decision } log:openCase ?case . ?SCOPE log:notIncludes { ?request :final ?any } } log:query { { ?request eval:decision ?decision } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/unclear-purpose#> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix dpv: <https://w3id.org/dpv#> .
@prefix eval: <https://eyereasoner.github.io/eyemind/odrl#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:thesis eval:decision eval:Allowed .
:sponsored eval:decision eval:Allowed .
:mailing eval:decision eval:Prohibited .
{ :survey eval:decision eval:Allowed } log:openCase { { :survey odrl:purpose dpv:CommercialResearch } log:never true. { :survey eval:decision eval:Allowed } log:never true. :survey odrl:purpose dpv:DirectMarketing. :survey eval:decision eval:Prohibited } .
{ :survey eval:decision eval:Prohibited } log:openCase { { :survey odrl:purpose dpv:DirectMarketing } log:never true. { :survey eval:decision eval:Prohibited } log:never true. :survey odrl:purpose dpv:CommercialResearch. :survey eval:decision eval:Allowed } .
```

## What the proof establishes

The sponsored study may go ahead. Whether its research is academic or
commercial makes no difference, since the policy permits both. The mailing is
prohibited either way. Neither decision guesses a purpose.

The survey is open, and its two cases say what to ask. If the purpose is direct
marketing, it is prohibited. If it is commercial research, it is allowed.
One answer from the applicant settles it.

The rules cover what this policy uses: actions, targets and one purpose
constraint per rule. They do not read duties, parties or other constraints,
which [`--odrl`](https://eyereasoner.github.io/eyemind/BOOK#19-odrl-in-detail) evaluates.
Two purposes per request is the limit of these rules too. A third needs
one more alternative.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/data/unclear-purpose-n3.ttl examples/unclear-purpose-n3.n3
node bin/eyemind.js --prove-and-check examples/data/unclear-purpose-n3.ttl examples/unclear-purpose-n3.n3
```

Leave out `dpv:DirectMarketing` for the survey, as if the applicant had
answered. The survey is then allowed.
