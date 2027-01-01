# Who keeps the fish? in Notation3

*Fifteen clues, five houses and one owner.*

[zebra-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/zebra-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/zebra-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/zebra-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/zebra-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=zebra-n3)

---

## The question

Five houses differ in colour, nationality, pet, drink and tobacco. Fifteen
clues are known. Who keeps the fish?

---

## Intuitive answer

The German. Draw five empty houses and fill in the clues. Each clue leaves fewer places for the next. When two clues
clash, go back and put one elsewhere. In the end one street is left, and nobody was told about the fish: it is simply
the last free place.

---

## Historical background

This puzzle, often called *Einstein's riddle*, resembles one that appeared in
*Life International* on 17 December 1962. That version asks who drinks water and
who owns the zebra. The version here asks who keeps the fish.
[Original printing reproduced by Dylan and John Vassberg](https://www.researchgate.net/publication/341189675)

---

## What the N3 says

`zebra-n3.n3`:

```n3
# Five houses in a row differ in colour, nationality, pet, drink and tobacco,
# and fifteen clues tell them apart. The German keeps the fish. The row is a
# list of five houses, each a list with a variable for everything not known,
# and every clue fills in some of them.

@prefix list: <http://www.w3.org/2000/10/swap/list#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix : <http://example.org/houses#> .

# A house is (colour nationality pet drink tobacco). The Norwegian lives in
# the first house, next to the blue one, and milk is drunk in the middle.
{
  ?row log:equalTo (
    (?c1 :norwegian ?p1 ?d1 ?t1)
    (:blue ?n2 ?p2 ?d2 ?t2)
    (?c3 ?n3 ?p3 :milk ?t3)
    ?house4
    ?house5
  ) .
  ?row :nextTo ((?c4 ?n4 ?p4 ?d4 :blends) (?c5 ?n5 :cats ?d5 ?t5)) .
  ?row :nextTo ((?c6 ?n6 :horse ?d6 ?t6) (?c7 ?n7 ?p7 ?d7 :dunhill)) .
  ?row :leftOf ((:green ?n8 ?p8 :coffee ?t8) (:white ?n9 ?p9 ?d9 ?t9)) .
  ?row :nextTo ((?c10 ?n10 ?p10 ?d10 :blends) (?c11 ?n11 ?p11 :water ?t11)) .
  ?row list:member
    (:red :brit ?p12 ?d12 ?t12),
    (?c13 :swede :dogs ?d13 ?t13),
    (?c14 :dane ?p14 :tea ?t14),
    (?c15 ?n15 :birds ?d15 :pallmall),
    (:yellow ?n16 ?p16 ?d16 :dunhill),
    (?c17 ?n17 ?p17 :beer :bluemasters),
    (?c18 :german ?p18 ?d18 :prince),
    (?c19 ?owner :fish ?d19 ?t19) .
} log:query { ?owner :keeps :fish } .

{ ?row :nextTo (?one ?other) } <= { ?row :leftOf (?one ?other) } .
{ ?row :nextTo (?one ?other) } <= { ?row :leftOf (?other ?one) } .

# One house stands directly left of another when the row ends in the two of
# them, up to some point.
{ ?row :leftOf ?pair } <= {
  (?start ?rest) list:append ?row .
  (?before ?pair) list:append ?start .
} .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/houses#> .

:german :keeps :fish .
```

The row starts as five houses with mostly variables. Each clue fits a house into
the row, which fills in some of the variables, and a clue that does not fit
sends the search back to an earlier choice. In the one row that fits all
clues, the German keeps the fish.

The check report records the claims as terms:

```js
result(iri('http://example.org/houses#german'), iri('http://example.org/houses#keeps'), iri('http://example.org/houses#fish'))
```

---

## What the proof establishes

The proof holds the questions that the search asked, each with its complete
answers. The checker works through them again, so the verdict establishes not
only that the German is an answer, but that there is no other.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/zebra-n3.n3
node bin/eyemind.js --proof examples/zebra-n3.n3
node bin/eyemind.js --check-proof examples/proof/zebra-n3.jsonld examples/zebra-n3.n3
```
