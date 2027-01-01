# Dijkstra's shortest route in Notation3

*The shortest route between two places, found by always extending the shortest one so far.*

[dijkstra-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/dijkstra-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dijkstra-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dijkstra-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dijkstra-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=dijkstra-n3)

---

## The question

Nine roads join six places. What is the shortest route from `:a` to `:f`?

---

## Intuitive answer

The route by way of c, b, d and e, with length 13. Going from a to b by way of c is shorter than going directly: 3
against 4. Think of water that spreads from a along all roads at the same speed. The first drop that reaches a place
came by the shortest way.

---

## Historical background

Edsger W. Dijkstra published his shortest-path procedure in 1959, alongside a
procedure for finding a minimum spanning tree. It fixes the distance to one
place at a time. Here the queue keeps whole routes, so that the answer names
the places on the way.
[Dijkstra, A Note on Two Problems in Connexion with Graphs](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

---

## What the N3 says

`dijkstra-n3.n3`:

```n3
# Six places are joined by roads with a length, which can be used both ways.
# Dijkstra's algorithm finds the shortest route from :a to :f, by always
# extending the shortest route so far. log:collectAllIn gathers the next steps,
# and list:sort puts the shortest route first.

@prefix list: <http://www.w3.org/2000/10/swap/list#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix math: <http://www.w3.org/2000/10/swap/math#> .
@prefix : <http://example.org/roads#> .

(:a :b) :road 4 .
(:a :c) :road 2 .
(:b :c) :road 1 .
(:b :d) :road 5 .
(:c :d) :road 8 .
(:c :e) :road 10 .
(:d :e) :road 2 .
(:d :f) :road 6 .
(:e :f) :road 3 .

{ (?from ?to) :step ?length } <= { (?from ?to) :road ?length } .
{ (?from ?to) :step ?length } <= { (?to ?from) :road ?length } .

# A route is its length followed by its places, the last one first.
{ (?start ?goal) :shortest (?route ?length) } <= {
  (((0 ?start)) ?goal ()) :search (?length ?places) .
  ?places list:reverse ?route .
} .

# The first route in the queue ends at the goal.
{ (?queue ?goal ?visited) :search (?length ?places) } <= {
  ?queue list:first ?route .
  ?route list:firstRest (?length ?places) .
  ?places list:first ?goal .
} .

# Otherwise it is extended to every neighbour that is not visited yet.
{ (?queue ?goal ?visited) :search ?result } <= {
  ?queue list:firstRest (?route ?others) .
  ?route list:firstRest (?length ?places) .
  ?places list:first ?place .
  ?place log:notEqualTo ?goal .
  (?extended {
    (?place ?next) :step ?more .
    ?visited list:notMember ?next .
    (?length ?more) math:sum ?total .
    ?longer list:firstRest (?next ?places) .
    ?extended list:firstRest (?total ?longer) .
  } ?extensions) log:collectAllIn ?everything .
  (?others ?extensions) list:append ?routes .
  ?routes list:sort ?sorted .
  ?nowVisited list:firstRest (?place ?visited) .
  (?sorted ?goal ?nowVisited) :search ?result .
} .

{ (:a :f) :shortest ?answer } log:query { (:a :f) :shortest ?answer } .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/roads#> .

(:a :f) :shortest ((:a :c :b :d :e :f) 13) .
```

The shortest route goes from a over c, b, d and e to f, and its length is
2 + 1 + 5 + 2 + 3 = 13. The direct road from a to b has length 4, but the detour
over c takes only 3.

The check report records the claims as terms:

```js
result([iri('http://example.org/roads#a'), iri('http://example.org/roads#f')], iri('http://example.org/roads#shortest'), [[iri('http://example.org/roads#a'), iri('http://example.org/roads#c'), iri('http://example.org/roads#b'), iri('http://example.org/roads#d'), iri('http://example.org/roads#e'), iri('http://example.org/roads#f')], 13])
```

---

## What the proof establishes

Sorting, adding and collecting are all computed again by the checker, and
every question that the search asked has its complete answers in the proof. The
verdict establishes that this route is the one answer the rules give. That the
rules describe Dijkstra's algorithm correctly remains for the reader to judge.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/dijkstra-n3.n3
node bin/eyemind.js --proof examples/dijkstra-n3.n3
node bin/eyemind.js --check-proof examples/proof/dijkstra-n3.jsonld examples/dijkstra-n3.n3
```
