# When was Alice associated with Berlin?

*Two SPARQL RL patterns intersect the validity years of an employment and a headquarters, and each overlap gets its own reifier.*

[temporal-association-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/temporal-association-srl.srl) · [data/temporal-association-srl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/temporal-association-srl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/temporal-association-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/temporal-association-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/temporal-association-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=temporal-association-srl)

---

## The question

Alice worked for CompanyX twice, and CompanyX has its headquarters in Berlin
for a limited time. During which years was Alice professionally associated
with Berlin?

---

## Intuitive answer

From 2019 to 2020, and again from 2023 to 2025. Put the strips of time above each other: when she worked there, and
when the company was in Berlin. Where they overlap, she had a tie with Berlin. An overlap begins with the latest start
and ends with the earliest end. There are two of them, and the years in between do not count.

---

## Historical background

In 2005 Claudio Gutierrez, Carlos Hurtado and Alejandro Vaisman proposed
temporal RDF graphs, in which each triple is labeled with its interval of
validity. They showed that plain RDF can hold such labels, using reification
and a few extra terms.
[Gutierrez, Hurtado and Vaisman, Temporal RDF](https://www.dcc.uchile.cl/TR/2005/TR_DCC-2005-002.pdf)

RDF 1.2 still calls its data model atemporal, and leaves time to the
vocabulary. Its reifiers give the labels a direct place: a reifier stands for
one occurrence of a statement, and can carry that occurrence's dates. This
example uses one reifier for each period.
[W3C, RDF 1.2 Concepts and Abstract Data Model](https://www.w3.org/TR/rdf12-concepts/)

---

## What we tell eyemind

| Statement | Reifier | From | To |
| --- | --- | --- | --- |
| Alice works for CompanyX | `:employment1` | 2018 | 2020 |
| Alice works for CompanyX | `:employment2` | 2023 | 2025 |
| CompanyX is headquartered in Berlin | `:location1` | 2019 | 2026 |

`data/temporal-association-srl.ttl`:

```ttl
# Two periods of employment and one of a company's headquarters. Each reifier
# names one statement and carries its validity period, in whole years.

PREFIX : <http://example.org/association#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

<< :Alice :worksFor :CompanyX ~ :employment1 >>
    :validFrom "2018"^^xsd:gYear ;
    :validTo   "2020"^^xsd:gYear .

<< :Alice :worksFor :CompanyX ~ :employment2 >>
    :validFrom "2023"^^xsd:gYear ;
    :validTo   "2025"^^xsd:gYear .

<< :CompanyX :headquarteredIn :Berlin ~ :location1 >>
    :validFrom "2019"^^xsd:gYear ;
    :validTo   "2026"^^xsd:gYear .
```

The form `<< s p o ~ reifier >>` describes a statement without asserting it,
so the data never says that Alice works for CompanyX without a time limit.

`temporal-association-srl.srl`:

```srl
# Alice worked for a company during two periods, and the company has had its
# headquarters in Berlin for part of that time. A person is professionally
# associated with the city while both statements hold, so each conclusion is
# valid for the overlap of two periods: 2019 to 2020, and 2023 to 2025. Shows
# reifiers that carry validity periods in patterns and in a rule head, where
# the blank node _:association gives each solution a reifier of its own.

PREFIX : <http://example.org/association#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

RULE {
  << ?person :professionallyAssociatedWith ?city ~ _:association >>
    :validFrom ?from ;
    :validTo   ?to .
}
WHERE GROUND {
  << ?person :worksFor ?company ~ ?employment >>
    :validFrom ?eFrom ;
    :validTo   ?eTo .

  << ?company :headquarteredIn ?city ~ ?location >>
    :validFrom ?lFrom ;
    :validTo   ?lTo .

  # The overlap starts at the later of the two starts.
  SET (?from := IF(
    xsd:integer(STR(?eFrom)) >= xsd:integer(STR(?lFrom)),
    ?eFrom, ?lFrom))

  # It ends at the earlier of the two ends.
  SET (?to := IF(
    xsd:integer(STR(?eTo)) <= xsd:integer(STR(?lTo)),
    ?eTo, ?lTo))

  # Periods that do not overlap give no association.
  FILTER (xsd:integer(STR(?from)) <= xsd:integer(STR(?to)))
}
```

The years are `xsd:gYear` values, which the rule compares as integers. Both
end years count, so two periods that share a single year overlap in that year.

---

## What eyemind concludes

```ttl
PREFIX : <http://example.org/association#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

_:b0 rdf:reifies <<( :Alice :professionallyAssociatedWith :Berlin )>> .
_:b0 :validFrom "2019"^^xsd:gYear .
_:b0 :validTo "2020"^^xsd:gYear .
_:b1 rdf:reifies <<( :Alice :professionallyAssociatedWith :Berlin )>> .
_:b1 :validFrom "2023"^^xsd:gYear .
_:b1 :validTo "2025"^^xsd:gYear .
```

The first employment began before the move to Berlin, so the association
starts in 2019. The second lies wholly within the Berlin period and keeps its
own years. The blank node in the rule head is new for each solution, which
keeps 2019–2020 and 2023–2025 apart instead of mixing their dates on one
reifier.

The check report states the same years. Here `skolem(…)` abbreviates each
association's own identifier, built from the values of its solution:

```js
inf(skolem(…), iri('http://example.org/association#validFrom'), literal('2019', datatype('http://www.w3.org/2001/XMLSchema#gYear')))
inf(skolem(…), iri('http://example.org/association#validTo'), literal('2020', datatype('http://www.w3.org/2001/XMLSchema#gYear')))
inf(skolem(…), iri('http://example.org/association#validFrom'), literal('2023', datatype('http://www.w3.org/2001/XMLSchema#gYear')))
inf(skolem(…), iri('http://example.org/association#validTo'), literal('2025', datatype('http://www.w3.org/2001/XMLSchema#gYear')))
```

---

## What the proof establishes

The saved report ends with `verdict('checked')`. The checker replays both
firings of the rule against the compiled program, computing the later start,
the earlier end and the final comparison again, and never calls the reasoning
engine. It also confirms that these are all the associations that follow from
the data. Whether the recorded years are right remains an assumption.

---

## Try it

Change the start of `:location1` to `2021`. The first association disappears,
because that employment ended in 2020.

From the repository root:

```sh
node bin/eyemind.js examples/temporal-association-srl.srl examples/data/temporal-association-srl.ttl
node bin/eyemind.js --proof examples/temporal-association-srl.srl examples/data/temporal-association-srl.ttl
node bin/eyemind.js --check-proof examples/proof/temporal-association-srl.jsonld examples/temporal-association-srl.srl examples/data/temporal-association-srl.ttl
```
