# A travel discount in Logic Markdown

*Use a list of passengers and check who qualifies for a discount.*

[discount-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/discount-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/discount-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/discount-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/discount-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=discount-md)

## The question

Alice and David are both under 18. Why does only Alice get the discount?
The ticket matters just as much as the age.

## Intuitive answer

Because David has no valid ticket. Two things are needed, the right age *and* a ticket. One of them is not enough, as
with a door that has two locks. Carol gets the discount too: at 72 she is in the other age group.

## Historical background

The 2019 [GitHub Flavored Markdown specification](https://github.github.com/gfm/)
describes two extensions to CommonMark that readers of project pages
often encounter together, tables and task lists. Here a plain list
holds the passengers, and the task list records what the author expects to find.
Changing a box changes a test of the policy.

## What we tell eyemind

The rules share a head. Either route to a discount requires a valid ticket.
The first rule tests the lower age band and the second tests the upper one.

```markdown
<!-- A travel discount applies to young or older passengers with a valid ticket.
     The rules compare ages and the checkboxes test both outcomes. -->

# Eligibility for a travel discount

Passengers under 18 or aged 65 and over receive a discount if they have a valid ticket.

## Facts

Each passenger has an age, and a valid ticket or not.

- passenger(Alice, 16, true)
- passenger(Bob, 42, true)
- passenger(Carol, 72, true)
- passenger(David, 15, false)

## Rules

### discount(?person) if

- passenger(?person, ?age, true)
- ?age < 18

### discount(?person) if

- passenger(?person, ?age, true)
- ?age >= 65

## Questions

- discount(?person)

## Checks

The rules compare with two ages. This check uses one distance instead: the ages
without a discount, 18 to 64, lie at most 23 years from 41.

### discount(?person) only if

- passenger(?person, ?age, true)
- abs(?age - 41) > 23

## Expectations

- [x] discount(Alice)
- [x] discount(Carol)
- [ ] discount(Bob)
- [ ] discount(David)
```

## What eyemind concludes

```text
### discount(?person)

- discount(Alice)
- discount(Carol)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] discount(?person): holds for 2 answers, shares only passenger
```

## What the proof establishes

Alice qualifies at 16 and Carol at 72. Bob falls between the age bands.
David has no valid ticket. The proof covers the complete answer and the
four expectations, including the two passengers absent from the answers.
The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/discount-md.md
node bin/eyemind.js --explain examples/discount-md.md
node bin/eyemind.js --prove-and-check --to md examples/discount-md.md
```

Give David a valid ticket. The unchecked box for David now fails. Check it
and run the document again to see his name in the answer.
