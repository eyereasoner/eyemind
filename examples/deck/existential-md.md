# A Skolem mother for each person in Logic Markdown

*Ann and Bob each have a mother without a name, and later rules can still speak about her.*

[existential-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/existential-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/existential-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/existential-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/existential-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=existential-md)

## The question

Ann and Bob each need a mother in the model. Can a rule name those mothers
deterministically and use the same names in later inferences?

## Intuitive answer

Yes. The name is made from the person: "the mother of Ann", put through a recipe that always gives the same result. So
every rule that speaks about Ann's mother arrives at the same name, and Bob's mother gets another one. We still know
nothing more about her than that she exists.

## Historical background

Thoralf Skolem published an influential proof about first-order logic in
1920. The name lives on in *Skolemization*, which replaces "there is a
mother" by a name built from the child. Every child then has its own mother,
and the name can be used again. That is what the rule here does. Ann's
mother is named after Ann, so a later rule can link her back to the child.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## What we tell eyemind

The line `some ?mother` makes an unnamed person for each child. The name of the child decides who she is, so each rule means the same woman.

```markdown
<!-- Everyone in this small world has a mother, but we know nobody's name. Shows `some` for a person that must exist, and later rules
     that use the same unnamed person. -->

# Who is Ann's mother?

We do not know. But we do know that **there is one**, and that is enough to reason with.

## Facts

- person(Ann)
- person(Bob)

## Rules

### mother(?child, ?mother) if

- person(?child)
- some ?mother

Later rules can speak about her.

### woman(?mother) if

- mother(?child, ?mother)

### child(?mother, ?child) if

- mother(?child, ?mother)

### women(?number) if

- ?number = count(woman(?mother))

## Questions

- mother(?child, ?mother)
- woman(?mother)
- child(?mother, ?child)
- women(?number)

## Checks

Go to the mother and back, and you are where you began.

### mother(?child, ?mother) only if

- child(?mother, ?child)
- woman(?mother)
- count(child(?mother, ?any)) = 1

## Expectations

- [x] women(2)
```

## What eyemind concludes

```text
### mother(?child, ?mother)

- mother(Ann, *mother 1*)
- mother(Bob, *mother 2*)

### woman(?mother)

- woman(*mother 1*)
- woman(*mother 2*)

### child(?mother, ?child)

- child(*mother 1*, Ann)
- child(*mother 2*, Bob)

### women(?number)

- women(2)
```

There are two mothers, mother 1 and mother 2. Each has one child. Those are numbers and not names: we only know that the women exist.

## What the proof establishes

The verdict is **checked**. The checker makes the same unnamed mother for Ann each time, and so it can follow the link back to her child.

## Try it

```sh
node bin/eyemind.js examples/existential-md.md
node bin/eyemind.js --prove-and-check --to md examples/existential-md.md
```

Add `- person(Cleo)` and remove the expectations. Then there are three mothers.
