# Reasoning about a rule in Logic Markdown

*A rule written down as a fact can be used, and can also be talked about.*

[rule-inspection-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/rule-inspection-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rule-inspection-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rule-inspection-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rule-inspection-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=rule-inspection-md)

## The question

Usually a page uses its rules to draw conclusions. Sometimes we want to talk *about* a rule instead: which rules are there, and what do they say? Can one rule use them, while
another one only reports them?

## Intuitive answer

Yes. A rule can be read as a sentence: "if it is glass, then it is fragile". One rule carries out that sentence, and another one copies it. The copy keeps the word "it" on
both sides, so you still see that both halves are about the same thing.

## Historical background

Prolog is homoiconic: its programs are Prolog terms, and
`clause(Head, Body)` finds clauses of the program by unification, which
lets a short meta-interpreter run pure Prolog. Bowen and Kowalski's 1982
article on amalgamating language and metalanguage in logic programming
encoded the formulas of an object language as terms of a metalanguage, and
allowed the two languages to be the same. Here a rule likewise reads
another rule of its own program as data.
[Prolog, Wikipedia](https://en.wikipedia.org/wiki/Prolog) · [François Bry, In Praise of Impredicativity, arXiv](https://arxiv.org/abs/1807.06051)

## What we tell eyemind

The rules of the house are facts of this page. One rule applies them all, and the others read them as data.

```markdown
<!-- A house has rules of its own, written down as facts: if a thing is this, then it is that. Shows a rule that applies them, and
     other rules that talk about them without applying them. -->

# What does the rule say?

You can **follow** a rule. You can also read it aloud, count it, or find that two rules belong together.

## Facts

Number, and the two halves: if something is the first, then it is the second.

- rule(1, glass, fragile)
- rule(2, fragile, "packed in paper")
- rule(3, heavy, "on the floor")

- is(vase, glass)

## Rules

This one follows the rules.

### is(?thing, ?then) if

- rule(?n, ?if, ?then)
- is(?thing, ?if)

These only talk about them.

### sentence(?n, ("if it is", ?if, "then it is", ?then)) if

- rule(?n, ?if, ?then)

### chain(?n, ?m) if

- rule(?n, ?if, ?middle)
- rule(?m, ?middle, ?then)

### used(?n) if

- rule(?n, ?if, ?then)
- is(?thing, ?if)

### idle(?n) if

- rule(?n, ?if, ?then)
- not used(?n)

## Questions

- sentence(?n, ?text)
- is(vase, ?what)
- chain(?n, ?m)
- idle(?n)

## Checks

### sentence(?n, ?text) only if

- rule(?n, ?if, ?then)
- length(?text) = 4
- ?if in ?text
- ?then in ?text

### idle(?n) only if

- rule(?n, ?if, ?then)
- count(is(?thing, ?if)) = 0

### is(?thing, ?what) only if

- is(?thing, glass)

## Expectations

- [x] sentence(1, ("if it is", glass, "then it is", fragile))
- [x] is(vase, "packed in paper")
- [x] chain(1, 2)
- [x] idle(3)
- [ ] is(vase, "on the floor")
```

## What eyemind concludes

```text
### sentence(?n, ?text)

- sentence(1, (if it is, glass, then it is, fragile))
- sentence(2, (if it is, fragile, then it is, packed in paper))
- sentence(3, (if it is, heavy, then it is, on the floor))

### is(vase, ?what)

- is(vase, fragile)
- is(vase, glass)
- is(vase, packed in paper)

### chain(?n, ?m)

- chain(1, 2)

### idle(?n)

- idle(3)
```

The page reads the three rules aloud. Two of them belong together, and the vase gets packed in paper. The third rule is there but has nothing to do.

## What the proof establishes

The verdict is **checked**. What the page says about the rules follows from the rules themselves. Only the answers about the vase need the vase.

## Try it

```sh
node bin/eyemind.js examples/rule-inspection-md.md
node bin/eyemind.js --prove-and-check --to md examples/rule-inspection-md.md
```

Remove `- is(vase, glass)`, and the checks and expectations, and add `- is(piano, heavy)`. The sentences stay the same, and now the first two rules are idle.
