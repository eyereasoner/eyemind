# Classifying animals in Logic Markdown

*A rule makes both cats animals, and a question without a supporting fact gets the answer No.*

[animals-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/animals-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/animals-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/animals-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/animals-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=animals-md)

## The question

Milo and Luna are cats, and every cat is an animal. Who is an animal, and
is Milo a dog?

## Intuitive answer

Milo and Luna are, and nothing says that Milo is a dog. What is in the small box "cats" is also in the big box
"animals". We find no reason to call Milo a dog, so the answer is empty. Strictly, that means "not that I know", and
not "certainly not".

## Historical background

Keith Clark presented work on negation as failure at a logic programming
workshop at Imperial College in 1976, and published it as "Negation as
Failure" in *Logic and Data Bases* in 1978. He showed that negation as
failure is correct with respect to the completion of the logic program.
The negation `not p` can differ from the logical negation of p: it says that
p cannot be shown. The failed dog call is read that way.
[Keith Clark, Wikipedia](https://en.wikipedia.org/wiki/Keith_Clark_(computer_scientist)) · [Negation as failure, Wikipedia](https://en.wikipedia.org/wiki/Negation_as_failure)

## What we tell eyemind

Two facts and a rule are enough. The relation `isA` holds both what we say and what the rule adds.

```markdown
<!-- Two cats and one rule. Every cat is an animal, and nothing says that Milo is a dog.
     Shows a rule over facts, a count in a condition and an answer No, which means
     that nothing on the page leads to it. -->

# Who is an animal?

Milo and Luna are cats. Is Milo a dog too?

## Facts

- isA(Milo, cat)
- isA(Luna, cat)

## Rules

Every cat is an animal.

### isA(?pet, animal) if

- isA(?pet, cat)

Count the animals once all of them are known.

### animals(?number) if

- ?number = count(isA(?pet, animal))

## Questions

- isA(?pet, animal)
- isA(Milo, dog)
- animals(?number)

## Checks

Here only cats can become animals.

### isA(?pet, animal) only if

- isA(?pet, cat)

## Expectations

- [x] isA(Milo, animal)
- [x] isA(Luna, animal)
- [x] animals(2)
- [ ] isA(Milo, dog)
```

## What eyemind concludes

```text
### isA(?pet, animal)

- isA(Luna, animal)
- isA(Milo, animal)

### isA(Milo, dog)

No.

### animals(?number)

- animals(2)
```

Both cats are animals, and there are two of them. Milo as a dog gets *No*: no fact says so and no rule concludes it.

## What the proof establishes

The verdict is **checked**. Each animal comes from a cat on the page. The *No* and the count rest on a complete list of what is
known, and the checker confirms that this list is complete. It does not prove that Milo is no dog, only that the page gives no reason to say so.

## Try it

```sh
node bin/eyemind.js examples/animals-md.md
node bin/eyemind.js --prove-and-check --to md examples/animals-md.md
```

Add `- isA(Milo, dog)`. The second answer becomes *Yes*, and the last expectation now fails, because it still says the opposite.
