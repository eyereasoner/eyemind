# Backward in Logic Markdown

*Ask whether 5 is more interesting than 3, and follow the question back.*

[backward-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/backward-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/backward-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/backward-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/backward-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=backward-md)

## The question

Is 5 more interesting than 3? In this toy example, "more interesting" simply
means "bigger". The real point is *how* you find out. You can reason in two directions:

- **forward**: start from what is known and keep adding conclusions;
- **backward**: start from a question and work back to what would answer it.

**Does the conclusion hold, and how do the two directions meet on one page?**

## Intuitive answer

Yes, because 5 is bigger than 3. One rule is like somebody who wants to draw a conclusion but
first has to ask a question: is 5 more interesting than 3? The other rule is the expert who knows the answer.
You can begin with what the expert knows, or with the question. You end up in the same place.

## Historical background

Early logic programming gave the same clauses both a declarative meaning and
an operational reading as goals to prove. Van Emden and Kowalski's 1976 paper
connected those readings to fixed-point semantics. The rules on this page say only what holds, and both
directions lead to the same answer.
[Van Emden and Kowalski, The Semantics of Predicate Logic as a Programming Language](https://www.doc.ic.ac.uk/~rak/papers/kowalski-van_emden.pdf)

## What we tell eyemind

Read the page forwards: from the numbers to what is larger, and from there to the conclusion. Or read it backwards: to conclude `indeed`, you need the answer to `more_interesting`.

```markdown
<!-- A conclusion that first needs an answer to a question. Shows one rule that uses another one, and the two directions in which you can
     read them. -->

# Is 5 more interesting than 3?

Here, "more interesting" just means larger. The real point is **how you find out**.

## Facts

- asked(5, 3)

- number(3)
- number(5)
- number(8)

## Rules

What the expert knows.

### more_interesting(?x, ?y) if

- number(?x)
- number(?y)
- ?x > ?y

Who wants to draw the conclusion, first asks the expert.

### indeed(?x, ?y) if

- asked(?x, ?y)
- more_interesting(?x, ?y)

## Questions

- indeed(?x, ?y)

## Checks

Whoever is more interesting is not less interesting too.

### indeed(?x, ?y) only if

- asked(?x, ?y)
- count(more_interesting(?y, ?x)) = 0

## Expectations

- [x] indeed(5, 3)
- [ ] indeed(8, 3)
- [ ] more_interesting(3, 5)
```

## What eyemind concludes

```text
### indeed(?x, ?y)

- indeed(5, 3)
```

Yes, 5 is more interesting than 3. 8 is more interesting too, but nobody asked about it.

## What the proof establishes

The verdict is **checked**. The proof goes backwards: the conclusion first, and below it what it rests on.

## Try it

```sh
node bin/eyemind.js examples/backward-md.md
node bin/eyemind.js --prove-and-check --to md examples/backward-md.md
```

Add `- asked(8, 5)` and `- asked(3, 8)`. The first one gets an answer and the second one does not.
