# Count the same selection in two ways

*Exact binomial coefficients and a finite check of Vandermonde's identity.*

[program](https://github.com/eyereasoner/eyemind/blob/main/examples/binomial-vandermonde.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/binomial-vandermonde.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/binomial-vandermonde.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/binomial-vandermonde.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=binomial-vandermonde)

---

## The question

A club has two groups: 12 students and 10 teachers. It must send a delegation
of 8 people. How many different delegations are possible?

There are two ways to count. Pick 8 people straight from all 22. Or go split
by split: 0 students and 8 teachers, 1 student and 7 teachers, and so on, and
add up the counts for every split. Mathematicians write C(N, K), "N choose K",
for the number of ways to pick K items out of N. Vandermonde's identity says
the two counts always agree:

C(N + M, R) = C(N, 0) × C(M, R) + C(N, 1) × C(M, R − 1) + … + C(N, R) × C(M, 0)

**For 12 students, 10 teachers and 8 places, do both ways of counting give the
same number, and what is it?**

The program also computes C(24, 12), the 30-digit C(100, 50), and the sum of
row 12 of Pascal's triangle.

---

## Intuitive answer

There are 319,770 delegations, whichever way you count. Every delegation has some number of students in it: none, one,
two and so on. Count those heaps separately and add them up, and you have counted each delegation once. So it must be
the same as picking 8 from all 22 at once.

---

## Historical background

Pascal's seventeenth-century treatise on the arithmetic triangle organized the
coefficients now written C(n, k). The convolution named for Vandermonde
relates rows for two smaller populations to the row for their union. The
delegation example gives a counting interpretation of the relationship.
[Pascal's manuscript, Bibliothèque nationale de France](https://ccfr.bnf.fr/portailccfr/ark:/16871/00114268519)

---

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. The essential ones count
selections:

```json
{
  "@type": "BackwardRule",
  "comment": "choose(N, K, C): C = C(N, K), built one factor at a time; every intermediate value is itself a binomial coefficient, so the division is exact.",
  "and": [
    { "call": "ge", "args": [{ "@id": "var:N" }, 0] },
    { "call": "ge", "args": [{ "@id": "var:K" }, 0] },
    { "call": "le", "args": [{ "@id": "var:K" }, { "@id": "var:N" }] },
    {
      "call": "is",
      "args": [
        { "@id": "var:Steps" },
        {
          "call": "min",
          "args": [
            { "@id": "var:K" },
            { "call": "sub", "args": [{ "@id": "var:N" }, { "@id": "var:K" }] }
          ]
        }
      ]
    },
    {
      "call": "choose_step",
      "args": [{ "@id": "var:N" }, { "@id": "var:Steps" }, 0, 1, { "@id": "var:C" }]
    }
  ],
  "then": {
    "call": "choose",
    "args": [{ "@id": "var:N" }, { "@id": "var:K" }, { "@id": "var:C" }]
  }
},
{
  "@type": "Fact",
  "then": {
    "call": "choose_step",
    "args": [
      { "@id": "var:_0" },
      { "@id": "var:K" },
      { "@id": "var:K" },
      { "@id": "var:Accumulator" },
      { "@id": "var:Accumulator" }
    ]
  }
},
{
  "@type": "BackwardRule",
  "and": [
    { "call": "lt", "args": [{ "@id": "var:I" }, { "@id": "var:K" }] },
    {
      "call": "is",
      "args": [{ "@id": "var:Next" }, { "call": "add", "args": [{ "@id": "var:I" }, 1] }]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:Numerator" },
        {
          "call": "mul",
          "args": [
            { "@id": "var:Accumulator" },
            { "call": "sub", "args": [{ "@id": "var:N" }, { "@id": "var:I" }] }
          ]
        }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:Updated" },
        { "call": "floordiv", "args": [{ "@id": "var:Numerator" }, { "@id": "var:Next" }] }
      ]
    },
    {
      "call": "choose_step",
      "args": [
        { "@id": "var:N" },
        { "@id": "var:K" },
        { "@id": "var:Next" },
        { "@id": "var:Updated" },
        { "@id": "var:C" }
      ]
    }
  ],
  "then": {
    "call": "choose_step",
    "args": [
      { "@id": "var:N" },
      { "@id": "var:K" },
      { "@id": "var:I" },
      { "@id": "var:Accumulator" },
      { "@id": "var:C" }
    ]
  }
},
…
```

A `BackwardRule` is used on demand: to establish its `then`, eyemind
establishes each goal of its `and`, in order. A `call` names a relation and
its `args` are its arguments; `{ "@id": "var:N" }` is a variable, a
placeholder that takes a value when the rule is used, the same wherever the
statement repeats it. `var:_0` is a variable whose value nobody needs. The
`Fact` in the middle has variables too: it holds for any values that fit its
pattern.

Arithmetic is written as calls: `add`, `sub`, `mul`, `floordiv`
(whole-number division), `min`, `max`. An `is` call gives its first argument
the value of the calculation in its second; `ge`, `le`, `lt` and `gt`
compare (greater or equal, less or equal, less than, greater than). All
numbers are exact whole numbers of any size, so nothing is rounded, even at
30 digits.

- **`choose`** counts selections like a pocket calculator would: start at 1
  and, K times, multiply by the next factor from the top (24, 23, 22, …) and
  divide by the next one from the bottom (1, 2, 3, …). Each intermediate
  value is itself a count of selections, so every division comes out even.
  Picking K of N is the same as leaving N − K out, so it uses whichever of K
  and N − K is smaller.
- **`choose_step`** is that loop, a rule that calls itself with the next
  count. `I` is how many factors are done and `Accumulator` the running
  value. The fact says: once `I` reaches `K`, the running value is the
  answer.
- **`split_sum`** (not shown) walks over every split, adding
  C(N, K) × C(M, R − K) for each one. **`row_sum`** (not shown) adds a row of
  Pascal's triangle the same way.

Both sides of the identity meet in one rule:

```json
{
  "@type": "BackwardRule",
  "comment": "Both sides must give the same Sum; K runs only over splits both groups can supply.",
  "and": [
    { "call": "ge", "args": [{ "@id": "var:N" }, 0] },
    { "call": "ge", "args": [{ "@id": "var:M" }, 0] },
    { "call": "ge", "args": [{ "@id": "var:R" }, 0] },
    {
      "call": "is",
      "args": [
        { "@id": "var:Total" },
        { "call": "add", "args": [{ "@id": "var:N" }, { "@id": "var:M" }] }
      ]
    },
    {
      "call": "choose",
      "args": [{ "@id": "var:Total" }, { "@id": "var:R" }, { "@id": "var:Sum" }]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:Lower" },
        {
          "call": "max",
          "args": [0, { "call": "sub", "args": [{ "@id": "var:R" }, { "@id": "var:M" }] }]
        }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:Upper" },
        { "call": "min", "args": [{ "@id": "var:N" }, { "@id": "var:R" }] }
      ]
    },
    {
      "call": "split_sum",
      "args": [
        { "@id": "var:N" },
        { "@id": "var:M" },
        { "@id": "var:R" },
        { "@id": "var:Lower" },
        { "@id": "var:Upper" },
        { "@id": "var:Sum" }
      ]
    }
  ],
  "then": {
    "call": "vandermonde",
    "args": [{ "@id": "var:N" }, { "@id": "var:M" }, { "@id": "var:R" }, { "@id": "var:Sum" }]
  }
},
```

- **`vandermonde`** computes both sides into the *same* variable `Sum`. It
  only succeeds if the direct count and the split-by-split total are equal.
  The splits run from max(0, R − M) to min(N, R): only splits both groups can
  actually supply.

Four `Query` statements list the questions to answer; the first asks for
C(24, 12):

```json
{
  "@type": "Query",
  "and": [{ "call": "choose", "args": [24, 12, { "@id": "var:C" }] }],
  "then": { "call": "choose", "args": [24, 12, { "@id": "var:C" }] }
},
…
```

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
choose(24, 12, 2704156)
choose(100, 50, 100891344545564193334812497256)
vandermonde(12, 10, 8, 319770)
row_sum(12, 0, 4096)
```

- There are 2,704,156 ways to choose 12 items from 24.
- There are 100,891,344,545,564,193,334,812,497,256 ways to choose 50 items
  from 100: a 30-digit number, computed exactly.
- **The delegation can be formed in 319,770 ways**, and both counting methods
  agree on it. Had they disagreed, there would be no answer at all.
- Row 12 of Pascal's triangle adds up to 4096 = 2¹². That counts every subset
  of a 12-item set, grouped by size.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each answer. The full proof has
179 lines: the 4 claims and 172 call tables
([proof/binomial-vandermonde.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/binomial-vandermonde.jsonld)).
Here are its claims, the complete tables for the first claim, C(24, 12), and
the start of the Vandermonde check:

```js
// Answers: each instance of a query() that holds.
choose(24, 12, 2704156)
choose(100, 50, 100891344545564193334812497256)
vandermonde(12, 10, 8, 319770)
row_sum(12, 0, 4096)

// Certificate: the derived facts and every answer of each call the questions make.
called(choose(24, 12, A), [choose(24, 12, 2704156)])
called(choose_step(24, 12, 0, 1, B), [choose_step(24, 12, 0, 1, 2704156)])
called(choose_step(24, 12, 1, 24, C), [choose_step(24, 12, 1, 24, 2704156)])
called(choose_step(24, 12, 2, 276, D), [choose_step(24, 12, 2, 276, 2704156)])
called(choose_step(24, 12, 3, 2024, E), [choose_step(24, 12, 3, 2024, 2704156)])
called(choose_step(24, 12, 4, 10626, F), [choose_step(24, 12, 4, 10626, 2704156)])
called(choose_step(24, 12, 5, 42504, G), [choose_step(24, 12, 5, 42504, 2704156)])
called(choose_step(24, 12, 6, 134596, H), [choose_step(24, 12, 6, 134596, 2704156)])
called(choose_step(24, 12, 7, 346104, I), [choose_step(24, 12, 7, 346104, 2704156)])
called(choose_step(24, 12, 8, 735471, J), [choose_step(24, 12, 8, 735471, 2704156)])
called(choose_step(24, 12, 9, 1307504, K), [choose_step(24, 12, 9, 1307504, 2704156)])
called(choose_step(24, 12, 10, 1961256, L), [choose_step(24, 12, 10, 1961256, 2704156)])
called(choose_step(24, 12, 11, 2496144, M), [choose_step(24, 12, 11, 2496144, 2704156)])
called(choose_step(24, 12, 12, 2704156, N), [choose_step(24, 12, 12, 2704156, 2704156)])
// … 52 tables for the 50 rounds of C(100, 50)
called(vandermonde(12, 10, 8, O2), [vandermonde(12, 10, 8, 319770)])
called(choose(22, 8, P2), [choose(22, 8, 319770)])
// … 9 tables for the 8 rounds of C(22, 8)
called(split_sum(12, 10, 8, 0, 8, 319770), [split_sum(12, 10, 8, 0, 8, 319770)])
// … 94 more tables: the other splits with their binomials, then the row sum
```

It has two parts:

- **The claims**: the four answers the proof is about.
- **The certificate**: here only **call tables**. `called(Call, Answers)`
  says: *this call, made while answering the questions, has exactly these
  answers*. The capital letters in the calls (`A`, `B`, …) are the unknowns
  still open when the call was made.

A proof can also hold `step(...)` records, for facts derived by forward
rules. Every rule here is a backward rule, worked out only when a question
asks for it, so this proof has none. The calculations and comparisons, such
as 24 × 23 = 552, are not written down either: the checker redoes the
arithmetic itself.

Read the C(24, 12) tables as sentences:

1. *Asking for C(24, 12) gives exactly one answer, 2,704,156.* Rule 1 checks
   24 ≥ 0, 12 ≥ 0, 12 ≤ 24, takes the smaller of 12 and 24 − 12, which is 12,
   and starts the loop of 12 rounds from 1.
2. *Round 1 of the loop, from 1, ends at 2,704,156* — by rule 3: 0 < 12, the
   next count is 1, 1 × 24 = 24, and 24 ÷ 1 = 24, so the loop continues from
   24.
3. *Rounds 2 to 12* follow the same pattern, one table each. The running
   value goes 24, 276, 2024, 10626, 42504, 134596, 346104, 735471, 1307504,
   1961256, 2496144 and finally 32449872 ÷ 12 = 2,704,156.
4. *The loop stops* — fact 2: the count has reached 12, so the running value,
   2,704,156, is the answer.

The Vandermonde claim is built from rule 6, which asks for C(22, 8), gets
319,770, and then asks whether the splits from 0 to 8 students add up to the
same number: the call `split_sum(12, 10, 8, 0, 8, 319770)` is fully given,
and its table says yes. Rule 5 works through the nine splits, then the empty
rest by rule 4. Both sides arrive at 319,770.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers each question
by applying the program's rules one level at a time, taking the answer of
every inner call from its table and redoing every calculation, every
multiplication and division of the 30-digit number included. Each table it
consults is checked the same way, so a wrong table shows up as a
disagreement, and a table the check does not use fails it. This is the
complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
choose(24, 12, 2704156)
choose(100, 50, 100891344545564193334812497256)
vandermonde(12, 10, 8, 319770)
row_sum(12, 0, 4096)

verdict('checked')
```

The verdict is **checked**: all four answers follow from the program, and
they are every answer of its questions.

What this does not establish: the checker confirmed these four finite
calculations. It does not prove Vandermonde's identity, or the row-sum
pattern, for every N, M and R.

---

## Try it

```sh
eyemind --goal "vandermonde(2, 1, 2, Sum)" examples/binomial-vandermonde.jsonld
```

The sum is 3. Picture 2 students and 1 teacher choosing 2 people. Only the
splits "1 student and 1 teacher" (2 ways) and "2 students" (1 way) are
possible: the second group cannot supply two people. The range bounds handle
this automatically.

More to try:

- Ask for `vandermonde(5, 5, 5, Sum)`: both ways give 252, the number of ways
  to pick 5 of 10.
- Ask for `vandermonde(2, 1, 4, Sum)`: you cannot pick 4 people out of 3, so
  `choose` refuses and eyemind reports no answers.
- Ask for `row_sum(20, 0, Sum)`: row 20 of Pascal's triangle adds up to
  1048576 = 2²⁰.

---

## Takeaway

Counting the same thing two ways is a classic check. Here both counts are
exact whole numbers, and every step that produced them is written down and
recomputed by the checker.
