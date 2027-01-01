# Who may borrow another tool? in Logic Markdown

*Counting loans says how many more tools each member may borrow, also for a member without any.*

[loan-limit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/loan-limit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/loan-limit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/loan-limit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/loan-limit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=loan-limit-md)

## The question

Everybody may have three tools at home. Sam has three, Noor has one and Ben has
none. How many more can each of them take?

## Intuitive answer

Ben can take three, Noor two, and Sam none. Count what somebody has at home and take that away from three. Mind Ben:
there is no loan of his to count. But nothing to count is also a count, namely zero.

## Historical background

Edgar Codd's [relational model](https://doi.org/10.1145/362384.362685) of 1970
treats data as relations, the form that the facts of this page have too. Counting
is a step beyond that: it is a statement about a whole set of facts,
and no single fact holds the answer. In 1982 Anthony Klug published
[*Equivalence of Relational Algebra and Relational Calculus Query Languages
Having Aggregate Functions*](https://projects.csail.mit.edu/jacm/References/klug1982:699.html).
Aggregate functions are the count, the sum, the smallest and the largest. This page
uses the first of them inside a rule.

## What we tell eyemind

`count(loan(?member, ?tool))` is the number of loans that match. The member is
known from the condition before it, so there is one count for each member.
`?tool` occurs only inside the count and stands for every tool. Ben has no loan,
so the count is 0, and the rule still applies.

```markdown
<!-- A tool library lends at most three tools to a member. Counting the loans
     says how many more each member may take, also for a member with none.
     It shows count in Logic Markdown: a number of facts, and 0 when no fact
     matches. -->

# Who may borrow another tool?

A member can have **three tools** at home. Members bring tools back at different
times, so the desk counts what is still out.

## Facts

- member(Sam)
- member(Noor)
- member(Ben)

These tools are out.

- loan(Sam, drill)
- loan(Sam, ladder)
- loan(Sam, saw)
- loan(Noor, sander)

- limit(3)

## Rules

Ben has no loan. The count is then 0, and the rule still applies.

### loans(?member, ?number) if

- member(?member)
- ?number = count(loan(?member, ?tool))

### mayBorrow(?member, ?more) if

- loans(?member, ?number)
- limit(?limit)
- ?more = ?limit - ?number
- ?more > 0

### atLimit(?member) if

- loans(?member, ?number)
- limit(?number)

A count over all members needs no other condition.

### toolsOut(?number) if

- ?number = count(loan(?member, ?tool))

## Questions

- mayBorrow(?member, ?more)
- atLimit(?member)
- toolsOut(?number)

## Checks

A member who takes all the tools still allowed ends exactly at the limit.

### mayBorrow(?member, ?more) only if

- limit(?limit)
- ?more + count(loan(?member, ?tool)) = ?limit
- ?more >= 1

A member at the limit has that many tools at home.

### atLimit(?member) only if

- limit(?limit)
- count(loan(?member, ?tool)) = ?limit

The members together have all the tools that are out. A loan to somebody who is
no member would fail here.

### toolsOut(?number) only if

- ?number = sum(?own for loans(?member, ?own))

## Expectations

- [x] mayBorrow(Ben, 3)
- [x] mayBorrow(Noor, 2)
- [x] atLimit(Sam)
- [x] toolsOut(4)
```

## What eyemind concludes

```text
### mayBorrow(?member, ?more)

- mayBorrow(Ben, 3)
- mayBorrow(Noor, 2)

### atLimit(?member)

- atLimit(Sam)

### toolsOut(?number)

- toolsOut(4)
```

The page also has checks, which look at the results in a second way:

```text
- [x] mayBorrow(?member, ?more): holds for 2 answers, shares only limit and loan
- [x] atLimit(?member): holds for 1 answer, shares only limit and loan
- [x] toolsOut(?number): holds for 1 answer, shares only loan
```

## What the proof establishes

The verdict is **checked**. A count needs every loan and not only some. The
checker finds the loans of each member again and counts them, so a proof that
leaves one out is refused.

## Try it

```sh
node bin/eyemind.js examples/loan-limit-md.md
node bin/eyemind.js --explain examples/loan-limit-md.md
node bin/eyemind.js --prove-and-check --to md examples/loan-limit-md.md
```

Sam brings back the saw. Remove `loan(Sam, saw)` and the Expectations section.
Sam may then borrow one more tool, and nobody is at the limit.
