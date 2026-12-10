# Wolf, goat and cabbage in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/wolf-goat-cabbage-jrl.jrl) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/wolf-goat-cabbage-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/wolf-goat-cabbage-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/wolf-goat-cabbage-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=wolf-goat-cabbage-jrl)

## The question

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds him and one passenger. Left alone, the wolf eats the goat and
the goat eats the cabbage. What is the fewest number of crossings, and
which plans achieve it?

## Historical background

The puzzle is problem 18 of the *Propositiones ad acuendos iuvenes*, the
medieval collection of problems traditionally attributed to Alcuin of
York: "Homo quidam debebat ultra fluvium transferre lupum, capram, et
fasciculum cauli", a man had to carry a wolf, a goat and a bundle of
cabbage across a river. The small boat and the two dangerous pairs are
already there. The program turns the puzzle into a search through safe
crossings, and adds what the old solution only shows by example: that no
shorter plan exists.
[Propositiones ad acuendos iuvenes, problem 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## What we tell eyemind

A state is a `list` of four banks, `w` or `e`, for the farmer, wolf,
goat and cabbage. Four backward rules say how the farmer crosses, alone or
with a passenger on his bank, and a state is safe when the goat is with the
farmer, or with neither the wolf nor the cabbage. A plan of a given length
is a list of that many moves still to be chosen, which keeps the search
finite though states repeat. `shorter_solution` holds when some plan of
zero to six crossings works, and `not` of it, before the search for seven,
states that each shorter search fails. `once` stops at the first plan for
the verdict, and a second rule lists every seven-crossing plan.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/wolf-goat-cabbage)

## What eyemind concludes

Seven crossings are needed, and there are exactly two such plans, as in the
Logic Script example: both take the goat across first and last, and differ
in whether the wolf or the cabbage goes second.

```js
jrl_result(wolf_goat_cabbage_verified(7))
jrl_result(shortest_crossing(['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'nothing', 'goat']))
jrl_result(shortest_crossing(['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'nothing', 'goat']))
```

## What the proof establishes

The proof records the call tables of the search: the empty answer of
\`shorter_solution\`, which the negation rests on, and the calls that build
both seven-crossing plans. The checker answers each call again from the
program, so minimality is checked rather than assumed, and reports
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/wolf-goat-cabbage-jrl.jrl
node bin/eyemind.js --proof examples/wolf-goat-cabbage-jrl.jrl
node bin/eyemind.js --check-proof examples/proof/wolf-goat-cabbage-jrl.js examples/wolf-goat-cabbage-jrl.jrl
```
