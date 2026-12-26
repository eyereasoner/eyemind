# A travel discount in Logic Markdown

*Use a passenger table and check who qualifies for a discount.*

[discount-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/discount-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/discount-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/discount-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/discount-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=discount-md)

## The question

Alice and David are both under 18. Why does only Alice get the discount?
The ticket column matters just as much as the age column.

## Historical background

The 2019 [GitHub Flavored Markdown specification](https://github.github.com/gfm/)
describes two extensions to CommonMark that readers of project pages
often encounter together, tables and task lists. Here the table records
the passengers and the task list records what the author expects to find.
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

### passenger

| Name  | Age | ValidTicket |
| ----- | --- | ----------- |
| Alice | 16  | true        |
| Bob   | 42  | true        |
| Carol | 72  | true        |
| David | 15  | false       |

## Rules

### discount(?person)

- passenger(?person, ?age, true)
- ?age < 18

### discount(?person)

- passenger(?person, ?age, true)
- ?age >= 65

## Questions

- discount(?person)

## Expectations

- [x] discount(Alice)
- [x] discount(Carol)
- [ ] discount(Bob)
- [ ] discount(David)
```

## What eyemind concludes

```text
| person |
| --- |
| Alice |
| Carol |
```

## What the proof establishes

Alice qualifies at 16 and Carol at 72. Bob falls between the age bands.
David has no valid ticket. The proof covers the complete answer and the
four checks, including the two passengers absent from the table of answers.
The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/discount-md.md
node bin/eyemind.js --explain examples/discount-md.md
node bin/eyemind.js --prove-and-check examples/discount-md.md
```

Give David a valid ticket. The unchecked box for David now fails. Check it
and run the document again to see his name in the answer.
