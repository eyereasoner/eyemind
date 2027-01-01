# Zebra

*Einstein's riddle: fifteen clues, five houses, one answer you can check.*

[zebra.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/zebra.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/zebra.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/zebra.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/zebra.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=zebra)

---

## The question

Five houses stand in a row. Each has its own colour, and its owner has a
nationality, a pet, a favourite drink and a brand of cigarettes. Fifteen
clues follow (the first is simply "there are five houses"), such as:

- The Englishman lives in the red house.
- The green house is immediately to the right of the ivory house.
- Milk is drunk in the middle house.

**Who drinks water, and who owns the zebra?**

---

## Intuitive answer

The Norwegian drinks water and the Japanese owns the zebra. Draw five empty houses and fill in the clues. Each clue
leaves fewer places for the next. When two clues clash, go back and put one elsewhere. In the end there is only one
way to fill the street.

---

## Historical background

This puzzle, often called *Einstein's riddle*, appeared in *Life International*
on 17 December 1962. The published puzzle's two questions are who drinks water
and who owns the zebra. That pair identifies the version used here.
[Original printing reproduced by Dylan and John Vassberg](https://www.researchgate.net/publication/341189675)

---

## What we tell eyemind

A Logic Script file is a JSON-LD document with a list of `statements`, each with a
`@type` that says what kind of statement it is. Each house is a term
`house` whose five `args` are its colour, nationality, pet, drink and
cigarettes. The variable `{ "@id": "var:Houses" }` is the list of five
houses from left to right. One `BackwardRule` states the whole puzzle: its
`then` is `zebra` of the water drinker and the zebra owner, and its `and`
lists the clues, each a goal that narrows those partially known terms by
unification:

```json
{
  "@type": "BackwardRule",
  "comment": "house(Colour, Nationality, Pet, Drink, Cigarettes); Houses lists them from left to right. Milk is drunk in the middle house; the Norwegian lives in the first. The Norwegian lives next to the blue house. The green house is immediately right of the ivory house. The puzzle takes for granted that the street is fully known and that no two houses share a colour, nationality, pet, drink or brand.",
  "and": [
    {
      "call": "unify",
      "args": [
        { "@id": "var:Houses" },
        {
          "list": [
            { "@id": "var:_0" },
            { "@id": "var:_1" },
            { "@id": "var:_2" },
            { "@id": "var:_3" },
            { "@id": "var:_4" }
          ]
        }
      ]
    },
…
    {
      "call": "member",
      "args": [
        {
          "call": "house",
          "args": [
            { "@id": "var:_74" },
            { "@id": "var:WaterDrinker" },
            { "@id": "var:_75" },
            "water",
            { "@id": "var:_76" }
          ]
        },
        { "@id": "var:Houses" }
      ]
    },
    {
      "call": "member",
      "args": [
        {
          "call": "house",
          "args": [
            { "@id": "var:_77" },
            { "@id": "var:ZebraOwner" },
            "zebra",
            { "@id": "var:_78" },
            { "@id": "var:_79" }
          ]
        },
        { "@id": "var:Houses" }
      ]
    },
    { "call": "is_ground", "args": [{ "@id": "var:Houses" }] },
    { "call": "all_different", "args": [{ "@id": "var:Houses" }] }
  ],
  "then": {
    "call": "zebra",
    "args": [{ "@id": "var:WaterDrinker" }, { "@id": "var:ZebraOwner" }]
  }
},
```

A variable such as `var:WaterDrinker` stands for a value still to be found,
the same value wherever the statement repeats it; `var:_0`, `var:_1` and so
on are variables whose values no clue names. A `list` with five members is a
street of five houses, and one with a `tail` gives the first houses and
leaves the rest open. The fixed positions and the Norwegian's blue neighbour
come first, so later clues have fewer possible places to fit. All fourteen
relational clues remain in the `and`, in the order written.

The helper relations are backward rules and facts too. `adjacent` holds
when either house is immediately left of the other, an `or` of two goals.
The question, the last statement, asks for every answer of `zebra`:

```json
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "or",
      "args": [
        {
          "call": "next_to",
          "args": [{ "@id": "var:A" }, { "@id": "var:B" }, { "@id": "var:Houses" }]
        },
        {
          "call": "next_to",
          "args": [{ "@id": "var:B" }, { "@id": "var:A" }, { "@id": "var:Houses" }]
        }
      ]
    }
  ],
  "then": {
    "call": "adjacent",
    "args": [{ "@id": "var:A" }, { "@id": "var:B" }, { "@id": "var:Houses" }]
  }
},
…
{
  "@type": "Query",
  "and": [{ "call": "zebra", "args": [{ "@id": "var:_0" }, { "@id": "var:_1" }] }],
  "then": { "call": "zebra", "args": [{ "@id": "var:_0" }, { "@id": "var:_1" }] }
}
```

`member` locates a house in the row. `next_to` means immediately to the
left; `adjacent` allows either direction. When a clue fails, backtracking
tries another placement. Finally, `is_ground` rejects an incomplete street
and `all_different` checks that every house differs from every other house
in all five attributes.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
zebra('norwegian', 'japanese')
```

**The Norwegian drinks water, and the Japanese owns the zebra.**

The full street, as recorded in the proof:

| House | Colour | Who | Pet | Drink | Smokes |
| --- | --- | --- | --- | --- | --- |
| 1 | yellow | Norwegian | fox | water | Kools |
| 2 | blue | Ukrainian | horse | tea | Chesterfields |
| 3 | red | English | snails | milk | Old Gold |
| 4 | ivory | Spanish | dog | orange juice | Lucky Strike |
| 5 | green | Japanese | zebra | coffee | Parliaments |

---

## What the proof establishes

`zebra` is a backward rule, so the proof has no steps: everything rests on
call tables. The table for `zebra(_0, _1)` holds the one answer, and the
tables for the calls its search makes record the partial streets tried and
the completed one. The checker validates each table one level at a time
against the source program, so together they establish that the claim is
every answer of `zebra(_0, _1)`, not just a street satisfying the clues.

The verdict is **checked**.

---

## Try it

```sh
eyemind examples/zebra.jsonld
eyemind -c examples/zebra.jsonld
```

In the playground, remove the Norwegian's blue-neighbour clue, the
`adjacent` goal with `"blue"` in the `zebra` rule's `and`. The program
then has no answers: that clue is the only source of the blue colour, so the
street cannot become fully known. The final groundness check rejects it.
