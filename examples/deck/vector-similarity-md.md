# Vector similarity in Logic Markdown

*Compare the directions of two arrows with sums, squares and a square root.*

[vector-similarity-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/vector-similarity-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/vector-similarity-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/vector-similarity-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/vector-similarity-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=vector-similarity-md)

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

Multiply the steps in each direction and add them. Divide by both lengths, and only the direction is left.

```markdown
<!-- The cosine of the angle between two vectors says how much they point the same way. Shows sums of products, square
     roots, and rounding in the report. -->

# Do the arrows point the same way?

One arrow goes 1, 2 and 3 steps in three directions. The other one goes 4, **5 back**, and 6.

## Facts

Direction, steps of the first arrow, and steps of the second.

- steps(1, 1, 4)
- steps(2, 2, -5)
- steps(3, 3, 6)

## Rules

### dot(?sum) if

- ?sum = sum(?a * ?b for steps(?n, ?a, ?b))

### lengths(?first, ?second) if

- ?first = sqrt(sum(?a ^ 2 for steps(?n, ?a, ?b)))
- ?second = sqrt(sum(?b ^ 2 for steps(?n, ?a, ?b)))

### report(?dot, ?first, ?second, ?cosine) if

- dot(?dot)
- lengths(?a, ?b)
- ?first = round(1000000000000 * ?a) / 1000000000000
- ?second = round(1000000000000 * ?b) / 1000000000000
- ?cosine = round(1000000000000 * ?dot / (?a * ?b)) / 1000000000000

## Questions

- report(?dot, ?first, ?second, ?cosine)

## Checks

Join the two ends and use the law of cosines: the third side tells the same.

### report(?dot, ?first, ?second, ?cosine) only if

- abs(?first ^ 2 + ?second ^ 2 - 2 * ?first * ?second * ?cosine - sum((?a - ?b) ^ 2 for steps(?n, ?a, ?b))) < 0.0000001
- 2 * ?dot = sum((?a + ?b) ^ 2 for steps(?n, ?a, ?b)) - sum(?a ^ 2 + ?b ^ 2 for steps(?n, ?a, ?b))

## Expectations

- [x] dot(12)
- [x] report(12, 3.741657386774, 8.774964387392, 0.365486942324)
```

## What eyemind concludes

```text
### report(?dot, ?first, ?second, ?cosine)

- report(12, 3.741657386774, 8.774964387392, 0.365486942324)
```

The cosine is about 0.37. So the arrows agree a little more than they differ.

## What the proof establishes

The verdict is **checked**. The checker adds and multiplies again. The check finds the same cosine from the distance between the two ends.

## Try it

```sh
node bin/eyemind.js examples/vector-similarity-md.md
node bin/eyemind.js --prove-and-check --to md examples/vector-similarity-md.md
```

Change the second line to `steps(2, 2, 5)` and remove the expectations. The cosine goes up to about 0.97.
