# Vector similarity

*Tabled list folds give a dot product, lengths and a cosine similarity.*

[vector-similarity-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/vector-similarity-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/vector-similarity-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/vector-similarity-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/vector-similarity-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=vector-similarity-pl)

## The question

How similar are the vectors (1, 2, 3) and (4, -5, 6)? What are their dot
product, their lengths and the cosine of the angle between them?

## Intuitive answer

Somewhat: the cosine is about 0.37. Think of two arrows. If they point the same way, it is 1, and if they are at right
angles, it is 0. Here they agree in the first and the third direction and oppose each other in the second. Dividing by
the lengths makes sure that only the direction counts.

## Historical background

The vector space model represents documents and queries as vectors of
terms; its first use was in the SMART Information Retrieval System, and
Salton, Wong and Yang presented it in "A Vector Space Model for Automatic
Indexing" (1975). It compares vectors by the cosine of the
angle between them, which is easier to calculate than the angle itself.
The rules here compute that cosine for two small vectors.
[Vector space model](https://en.wikipedia.org/wiki/Vector_space_model) · [Cosine similarity](https://en.wikipedia.org/wiki/Cosine_similarity)

## What we tell eyemind

`dot/3` and `sum_squares/2` fold two lists and one list recursively, and the
cosine divides the dot product by the product of the lengths:

```prolog
dot([], [], 0.0).
dot([A | As], [B | Bs], Dot) :-
    Product is A * B,
    dot(As, Bs, Rest),
    Dot is Product + Rest.
```

## What eyemind concludes

```text
% Answer 1
dotProduct(pair1, 12.0).

% Answer 2
normA(pair1, 3.7416573867739413).

% Answer 3
normB(pair1, 8.774964387392123).

% Answer 4
cosineSimilarity(pair1, 0.3654869423239036).
```

The dot product is 4 - 10 + 18 = 12, the lengths are sqrt(14) and sqrt(77),
and the cosine similarity is about 0.365. A goal check confirms that
`dot([1.0], [], 0.0)` fails: lists of unequal length have no dot product.

```js
struct('$pl:answer', 4, [0.3654869423239036])
```

## What the proof establishes

The saved proof is **checked**: each fold replays its firing one coordinate at
a time, from the demanded calls. eyemind computes the lengths with its own
`pow`, so the proof checks on every computer. Another implementation may differ
in the last place.

## Try it

```sh
node bin/eyemind.js examples/vector-similarity-pl.pl
node bin/eyemind.js --proof examples/vector-similarity-pl.pl
node bin/eyemind.js --check-proof examples/proof/vector-similarity-pl.jsonld examples/vector-similarity-pl.pl
```
