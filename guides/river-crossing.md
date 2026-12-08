# Planning a river crossing

*Updated 8 December 2026*

![Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.](../assets/guides/river-crossing/01-bank.svg)

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds the farmer and one of them. Left alone, the wolf eats the goat and
the goat eats the cabbage. This guide writes the puzzle as a small planning
problem in Logical English and lets eyemind find every plan within a bound.
[Open River crossing in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Historical background

The puzzle dates back at least to the 9th century. It is problem 18 of the
*Propositiones ad acuendos juvenes*, Problems to sharpen the young, a Latin
collection attributed to Alcuin of York, who died in 804, and one of the
earliest known collections of recreational mathematics problems. Its Latin
opens: *Homo quidam debebat ultra fluvium transferre lupum, capram, et
fasciculum cauli*, a man had to take a wolf, a goat and a bundle of cabbage
across a river. Variations of the puzzle have been found in the folklore of
several parts of Africa. The answer takes seven crossings, four forward and
three back, and there are two such answers.
[Wolf, goat and cabbage problem, Wikipedia](https://en.wikipedia.org/wiki/Wolf,_goat_and_cabbage_problem) ·
[Propositiones ad acuendos juvenes, Wikipedia](https://en.wikipedia.org/wiki/Propositiones_ad_acuendos_juvenes) ·
[Problem XVIII in Latin, Wikisource](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Write a state as a list

A state lists the bank of the farmer, the wolf, the goat and the cabbage,
in that order. Everyone starts on the right bank, `[right, right, right,
right]`, and the goal is `[left, left, left, left]`. A repeated variable in a
pattern says that two of them are on the same bank: the farmer can take the
wolf only from the state `[F, F, G, C]`.

```text
a state moves to another state carrying wolf
    if the state = [F, F, G, C]
    and F is opposite a bank B
    and the other state = [B, B, G, C].
```

## Say when a state is safe

![Checker holds a list of four banks and stamps it safe when the farmer stands with the goat, or the goat is apart from both the wolf and the cabbage.](../assets/guides/river-crossing/02-safe.svg)

A state is safe when the farmer is with the goat, or when the goat is on a
bank of its own. The indentation groups the second alternative:

```text
a state is safe
    if the state = [F, W, G, C]
    and F = G
        or W is different from G
            and G is different from C.
```

Delete the condition `and the next state is safe` from the planning rule and
run the example again. The first plans now start with the farmer crossing
alone, leaving the wolf with the goat. The safety rule is what makes the
puzzle a puzzle.

## Search within a bound

![Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.](../assets/guides/river-crossing/03-plans.svg)

A plan is the list of what each crossing carries. The planning rule takes
one safe step and asks for a plan for the rest with one crossing less, so
the search ends when the bound reaches zero:

```text
query plans is:
    which plan takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

```text
[goat, nothing, wolf, goat, cabbage, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
[goat, nothing, cabbage, goat, wolf, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

These are Alcuin's two answers. Lower the bound to 6 and there are no
answers, so seven crossings is the least. Raise it to 9 and longer plans
appear, padded with pointless round trips, such as rowing the wolf over and
straight back. Each answer comes with a
proof that `--check-proof` confirms, crossing by crossing:

```sh
node bin/eyemind.js --proof examples/river-crossing-en.le > proof.js
node bin/eyemind.js --check-proof proof.js examples/river-crossing-en.le
```

The puzzle is also written in the eleven other languages of Logical
English, from
[Wolf, geit en kool](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-nl-le)
onwards.
[Proof by cases in Logical English](proof-by-cases.md) ·
[Logical English in twelve languages](logical-english.md)
