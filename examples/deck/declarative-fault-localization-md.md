# Declarative fault localization in Logic Markdown

*Ask which small step is wrong, and find the rule that gives a wrong maximum.*

[declarative-fault-localization-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/declarative-fault-localization-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/declarative-fault-localization-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/declarative-fault-localization-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/declarative-fault-localization-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=declarative-fault-localization-md)

## The question

A rule for the maximum of a list returns 1 for `[1, 5, 3]`. Where is the
fault: in the base case, or in one of the recursive clauses, and on which
smallest list does it first show? What does a corrected rule return?

## Intuitive answer

In one of the recursive clauses, and it first shows on [5, 3]. Try it on shorter and shorter lists. For [3] the answer
is right. For [5, 3] it says 3, while 5 is larger. So the mistake is in the one step between these two. A plumber
works like that too: close off parts until you know where it leaks. The corrected rule gives 5.

## Historical background

Ehud Shapiro developed algorithmic program debugging during his PhD
research at Yale University; his thesis was selected as a 1982 ACM
Distinguished Dissertation and published by MIT Press in 1983. The debugger
asks whether the results of a computation and its subcomputations are
correct, and uses the answers to discard correct parts of the program until
the bug is isolated. Here the same questions are written as goals: the base
case answers correctly, the pair `[5, 3]` already answers wrongly from a
correct subcall, so the fault is in the clause that handles a larger head.
[Algorithmic program debugging](https://en.wikipedia.org/wiki/Algorithmic_program_debugging)

## What we tell eyemind

Three rules calculate, one of them wrongly. The others say what a maximum is, without calculating it in the same way, and compare.

```markdown
<!-- A faulty list maximum says 1 for (1, 5, 3). Compare each step with what it should give: the faulty step
     is the one that gets the right value from below and still gives a wrong one. Shows lists that
     are taken apart, and a diagnosis with `not`. -->

# Where does the calculation go wrong?

The largest of 1, 5 and 3 is 5. Our rules say 1. **Which step** made the mistake?

## Facts

- asked((1, 5, 3))

## Rules

Start from the end of the list and work to the front.

### part(?list) if

- asked(?list)

### part(?rest) if

- part((?first, ...?rest))
- length(?rest) >= 1

### says((?x), ?x) if

- part((?x))

Here is the mistake. A larger number in front should win, but the old one stays.

### says((?x, ...?rest), ?before) if

- part((?x, ...?rest))
- says(?rest, ?before)
- ?x > ?before

### says((?x, ...?rest), ?x) if

- part((?x, ...?rest))
- says(?rest, ?before)
- ?x <= ?before

What it should be: a value of the list that no other value exceeds.

### exceeded(?list, ?x) if

- part(?list)
- ?x in ?list
- ?y in ?list
- ?y > ?x

### largest(?list, ?x) if

- part(?list)
- ?x in ?list
- not exceeded(?list, ?x)

### right(?list) if

- says(?list, ?x)
- largest(?list, ?x)

Blame a step when all it got from below was right.

### blame((?x, ...?rest), ?said, ?expected) if

- says((?x, ...?rest), ?said)
- largest((?x, ...?rest), ?expected)
- ?said != ?expected
- right(?rest)

## Questions

- says(?list, ?x)
- largest(?list, ?x)
- blame(?list, ?said, ?expected)

## Checks

The mistake is real: the step says something smaller than a value of its list.

### blame(?list, ?said, ?expected) only if

- part(?list)
- ?expected in ?list
- ?said < ?expected

### largest(?list, ?x) only if

- part(?list)
- ?x in ?list
- count(exceeded(?list, ?x)) = 0

## Expectations

- [x] says((1, 5, 3), 1)
- [ ] says((1, 5, 3), 3)
- [x] largest((1, 5, 3), 5)
- [x] blame((5, 3), 3, 5)
- [ ] blame((1, 5, 3), 1, 5)
```

## What eyemind concludes

```text
### says(?list, ?x)

- says((1, 5, 3), 1)
- says((3), 3)
- says((5, 3), 3)

### largest(?list, ?x)

- largest((1, 5, 3), 5)
- largest((3), 3)
- largest((5, 3), 5)

### blame(?list, ?said, ?expected)

- blame((5, 3), 3, 5)
```

The step for (5, 3) is to blame: it knew that 3 is the largest of (3), and still said 3. The step for (1, 5, 3) only passed on what it got.

## What the proof establishes

The verdict is **checked**. The checker confirms what the faulty rules say and what a maximum is. So the proof is right about rules that are wrong.

## Try it

```sh
node bin/eyemind.js examples/declarative-fault-localization-md.md
node bin/eyemind.js --prove-and-check --to md examples/declarative-fault-localization-md.md
```

Repair the rule: let it conclude `says((?x, ...?rest), ?x)` when `?x > ?before`, and `?before` in the other one. Without the expectations the page blames nobody.
