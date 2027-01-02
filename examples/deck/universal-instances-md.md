# Universal instances in Logic Markdown

*Everyone has a mother, and that does not make one person the mother of everyone.*

[universal-instances-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/universal-instances-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/universal-instances-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/universal-instances-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/universal-instances-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=universal-instances-md)

## The question

Some statements are about everything at once: *everything has a weight*,
or *everyone has a mother*. A particular case can be read off such a
statement: *the stone has a weight*, *Bob has a mother*. "Everyone has a
mother" does not say that one person is everyone's mother, so Bob's mother
and Liz's mother must stay apart. Can a page read off the cases and keep the
mothers apart?

## Intuitive answer

Yes. "Everyone has a mother" works like a machine: put in a person, and out comes that person's mother. Put in Bob and
you get one unnamed woman, put in Liz and you get another. The sentence does not say that they are two different
women. The page only does not claim that they are the same.

## Historical background

"Everyone has a mother" puts one quantifier inside another. Aristotle's
syllogisms had no way to do that. Gottlob Frege's *Begriffsschrift* of 1879
did, and made the order of "every" and "some" part of the notation. The
order matters here. For every person there is a mother, but not one mother
for every person, and the page has to keep them apart.
[Frege](https://plato.stanford.edu/entries/frege/)

## What we tell eyemind

A general statement is a rule with a variable. `some ?mother` stands inside that rule, so there is one for each person.

```markdown
<!-- Two general statements: everything has a weight, and everyone has a mother. Shows how single cases follow from them, and that an
     unnamed mother belongs to one child. -->

# What follows from "everyone"?

**Everyone** has a mother. So Bob has one and Liz has one. Are they the same?

## Facts

- thing(stone)
- thing(Bob)
- thing(Liz)

- person(Bob)
- person(Liz)

## Rules

### has(?thing, weight) if

- thing(?thing)

### mother(?person, ?mother) if

- person(?person)
- some ?mother

### share(?one, ?other) if

- mother(?one, ?mother)
- mother(?other, ?mother)
- ?one != ?other

### yes(Bob has a mother) if

- mother(Bob, ?mother)

## Questions

- has(stone, weight)
- yes(Bob has a mother)
- mother(?person, ?mother)
- share(?one, ?other)

## Checks

### mother(?person, ?mother) only if

- person(?person)
- count(mother(?person, ?any)) = 1
- count(mother(?any, ?mother)) = 1

## Expectations

- [ ] share(Bob, Bob)
- [x] has(stone, weight)
- [x] yes(Bob has a mother)
- [ ] share(Bob, Liz)
```

## What eyemind concludes

```text
### has(stone, weight)

Yes.

### yes(Bob has a mother)

Yes.

### mother(?person, ?mother)

- mother(Bob, *mother 1*)
- mother(Liz, *mother 2*)

### share(?one, ?other)

No answers.
```

The stone has a weight, and Bob and Liz each have a mother. Nothing says that they share her.

## What the proof establishes

The verdict is **checked**. The checker reads off each case from its rule. It finds no mother that Bob and Liz share, which is not the same as a proof that they are two women.

## Try it

```sh
node bin/eyemind.js examples/universal-instances-md.md
node bin/eyemind.js --prove-and-check --to md examples/universal-instances-md.md
```

Change `mother(?person, ?mother)` in the heading of the second rule to `mother(Bob, ?mother)`. Now only Bob has a mother, and the page knows nothing about one for Liz.
