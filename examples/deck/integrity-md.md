# An integrity constraint in Logic Markdown

*No balance may be below zero, so one wrong record stops the whole page.*

[integrity-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/integrity-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/integrity-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/integrity-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/integrity-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=integrity-md)

## The question

No account balance may be negative. Alice has 30 and Bob has −5. Do the
records satisfy the constraint?

## Intuitive answer

No, Bob's balance is below zero. This is a rule of another kind: it does not add a fact, it sounds an alarm. When the
alarm goes off, the records cannot be right, so eyemind stops instead of calculating on with them.

## Historical background

Edgar F. Codd introduced the relational model of data in 1970. Among Codd's
twelve rules for relational database systems is integrity independence:
integrity constraints specific to a database must be definable in its own
data language and stored in its catalog, not in application programs. SQL's
check constraint is one such declaration, and a standard example requires
prices and quantities to be non-negative. The constraint here is of the same
kind, stated beside the JSON-LD data as a rule rather than inside a program.
[Codd's 12 rules, Wikipedia](https://en.wikipedia.org/wiki/Codd%27s_12_rules) · [Check constraint, Wikipedia](https://en.wikipedia.org/wiki/Check_constraint)

## What we tell eyemind

The fuse says what may never happen. The rule about `rich` is there to show that even a question about Alice gets no answer.

```markdown
<!-- No account may have a balance below zero, and one of the two accounts has. Shows `never if` as an integrity
     constraint: it adds no fact, and when it is broken the page answers nothing. The exit status is then 65. -->

# Can these records be right?

A balance below zero is not allowed here. Somebody made **a mistake**.

## Facts

- balance(Alice, 30)
- balance(Bob, -5)

## Rules

### rich(?who) if

- balance(?who, ?amount)
- ?amount >= 20

### never if

- balance(?who, ?amount)
- ?amount < 0

## Questions

- rich(?who)

## Checks

### rich(?who) only if

- balance(?who, ?amount)
- ?amount > 0
```

## What eyemind concludes

```text
The facts and rules contradict each other, so no question has an answer.

The rule never if on line 20 says that this cannot be: balance(Bob, -5) and -5 \< 0.
```

Bob's balance is below zero, so the page answers nothing and says which record breaks the rule.

## What the proof establishes

The verdict is **checked**. What the proof establishes is the contradiction itself: Bob has -5, and -5 is less than 0.

## Try it

```sh
node bin/eyemind.js examples/integrity-md.md
node bin/eyemind.js --prove-and-check --to md examples/integrity-md.md
```

Change Bob's balance to 5. The fuse holds, and the page answers that Alice is rich.
