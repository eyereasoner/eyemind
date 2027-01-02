# Unknown facts in Logic Markdown

*Keep apart what is absent and what is unknown, and compute what is already certain.*

[unknown-facts-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-md)

## The question

A register confirms that a file has no decision. The rent and the rent of the partner are still unknown. Which outcomes can we already compute, and what
do the others wait for?

## Intuitive answer

Two of them. "False and something unknown" is false, whatever the unknown turns out to be. "True or something unknown" is true. The others have to
wait for a rent, and each says which one. The missing decision is no gap: the register confirms that there is none, and that is something we know.

## Historical background

Jan Łukasiewicz published the first explicit three-valued logic in 1920. In
1938 Stephen Kleene used a third value for what no algorithm can decide as
true or false. In his strong logic, true OR unknown is true, and false AND
unknown is false. SQL uses part of that logic for comparisons with NULL.
This example decides a conjunction and a disjunction the same way when the
rent is unknown.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## What we tell eyemind

A field has one of three states. The rules calculate only with what is filled in, so an unknown rent gives no result, and not a wrong one.

```markdown
<!-- A register confirms that one field is absent, and leaves two others open. Shows `not` for what nobody filled in, and
     two outcomes that hold whatever the rent turns out to be. -->

# What can we say without the rent?

The open file has no decision, and the register **confirms** that. Its rent is another matter: **nobody knows it yet**.

## Facts

- file(open)
- file(complete)

- field(rent)
- field("partner rent")
- field("partner code")
- field(decision)

- filled(open, "partner code", A)
- absent(open, decision)

- filled(complete, rent, 650)
- filled(complete, "partner rent", 650)
- filled(complete, "partner code", A)
- absent(complete, decision)

- limit(500)

What each outcome needs to know.

- needs("rent is high", rent)
- needs("rent plus 100", rent)
- needs("both rents are equal", rent)
- needs("both rents are equal", "partner rent")
- needs("high and true", rent)
- needs("high or false", rent)

## Rules

### has(?file, ?field) if

- filled(?file, ?field, ?value)

### status(?file, ?field, known) if

- has(?file, ?field)

### status(?file, ?field, absent) if

- absent(?file, ?field)

### status(?file, ?field, unknown) if

- file(?file)
- field(?field)
- not has(?file, ?field)
- not absent(?file, ?field)

### result(?file, "rent is high", true) if

- filled(?file, rent, ?rent)
- limit(?limit)
- ?rent > ?limit

### result(?file, "rent is high", false) if

- filled(?file, rent, ?rent)
- limit(?limit)
- ?rent <= ?limit

### result(?file, "rent plus 100", ?amount) if

- filled(?file, rent, ?rent)
- ?amount = ?rent + 100

### result(?file, "both rents are equal", true) if

- filled(?file, rent, ?rent)
- filled(?file, "partner rent", ?rent)

### result(?file, "both rents are equal", false) if

- filled(?file, rent, ?one)
- filled(?file, "partner rent", ?other)
- ?one != ?other

With `and true` or `or false` the rent decides.

### result(?file, "high and true", ?truth) if

- result(?file, "rent is high", ?truth)

### result(?file, "high or false", ?truth) if

- result(?file, "rent is high", ?truth)

With `and false` or `or true` the rent does not matter.

### result(?file, "high and false", false) if

- file(?file)

### result(?file, "high or true", true) if

- file(?file)

### lacks(?file, ?outcome, ?field) if

- needs(?outcome, ?field)
- status(?file, ?field, unknown)

## Questions

- status(open, ?field, ?status)
- result(?file, ?outcome, ?value)
- lacks(?file, ?outcome, ?field)

## Checks

An outcome with a result lacks nothing.

### result(?file, ?outcome, ?value) only if

- file(?file)
- count(lacks(?file, ?outcome, ?field)) = 0
- count(result(?file, ?outcome, ?any)) = 1

### lacks(?file, ?outcome, ?field) only if

- needs(?outcome, ?field)
- count(filled(?file, ?field, ?value)) = 0

Each field has one status.

### status(?file, ?field, ?status) only if

- field(?field)
- count(status(?file, ?field, ?any)) = 1

## Expectations

- [x] status(open, decision, absent)
- [x] status(open, rent, unknown)
- [x] status(open, "partner code", known)
- [x] result(open, "high and false", false)
- [x] result(open, "high or true", true)
- [ ] result(open, "rent is high", false)
- [x] result(complete, "rent is high", true)
- [x] result(complete, "rent plus 100", 750)
- [x] result(complete, "both rents are equal", true)
- [x] result(complete, "high and true", true)
- [x] result(complete, "high or false", true)
- [x] lacks(open, "both rents are equal", "partner rent")
```

## What eyemind concludes

```text
### status(open, ?field, ?status)

- status(open, decision, absent)
- status(open, partner code, known)
- status(open, partner rent, unknown)
- status(open, rent, unknown)

### result(?file, ?outcome, ?value)

- result(complete, both rents are equal, true)
- result(complete, high and false, false)
- result(complete, high and true, true)
- result(complete, high or false, true)
- result(complete, high or true, true)
- result(complete, rent is high, true)
- result(complete, rent plus 100, 750)
- result(open, high and false, false)
- result(open, high or true, true)

### lacks(?file, ?outcome, ?field)

- lacks(open, both rents are equal, partner rent)
- lacks(open, both rents are equal, rent)
- lacks(open, high and true, rent)
- lacks(open, high or false, rent)
- lacks(open, rent is high, rent)
- lacks(open, rent plus 100, rent)
```

The open file has two results already, and five outcomes say what they lack. The complete file has them all.

## What the proof establishes

The verdict is **checked**. Unknown means that this page has no value. The checker confirms that for both rents, and that the decision is stated to be absent.

## Try it

```sh
node bin/eyemind.js examples/unknown-facts-md.md
node bin/eyemind.js --prove-and-check --to md examples/unknown-facts-md.md
```

Add `- filled(open, rent, 400)` and remove the expectations. Four more outcomes of the open file are false or 500, and only the comparison still waits.
