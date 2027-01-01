# Can we count without infinity? in Logic Markdown

*Count to five, call the rest many, and check that the laws of arithmetic survive while one contradiction stays with the largest number.*

[finite-numbers-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/finite-numbers-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/finite-numbers-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/finite-numbers-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/finite-numbers-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=finite-numbers-md)

## The question

After every number comes another one. So are there infinitely many numbers, or can
arithmetic do with a few that we can name? And is the result still sound, or is it
nonsense?

## Intuitive answer

A few numbers will do, and the result is not nonsense. Count on one hand: 0, 1, 2, 3, 4, 5, and then **many**. You can still calculate: 2 + 2 is 4, 2 times 3 is many, and many
plus one is still many. So every number has a next one, and there is a largest number all the same. It is like a
counter that stops at its last position.

There is one odd thing. `many` stands for 6 and also for 7, so it is equal to itself and different from itself. That sounds
like the end of arithmetic, but the trouble stays with `many`. The numbers 0 to 5 each stand for one thing, and for
them nothing changes. eyemind goes through all the cases and finds that the order of adding and multiplying still does not matter.

## Historical background

Jean Paul Van Bendegem, a philosopher of mathematics in Brussels and Ghent, defends **strict finitism**: there is a
largest number, and mathematics needs no infinity. The obvious objection is that
you can always add one. In 1999 he answered that every theory also has finite models or
*quasi-models*, in which no truths are lost.
[Why the largest number imaginable is still a finite number](https://www.logiqueetanalyse.be/archive/issues87-220/LA165-166/06vanbendegem.pdf)

His recipe keeps the numbers 0, 1, 2 and so on up to some L, and puts L and everything above it together in
one last number. What is true of ordinary numbers stays true. Some statements about the last number are
also false, such as "something is bigger than L". The logic that allows this is Graham
Priest's logic of paradox, in which one contradiction does not make everything true.
Van Bendegem's [slides on the history of strict finitism](https://www.math.uni-hamburg.de/home/loewe/HiPhI/Slides/bendegem.pdf)
give the details. They also show a way without contradiction: Jan Mycielski changed an axiom in
1989, so that a number can be its own successor.

Robert Meyer seems to have been the first to think of an inconsistent arithmetic, in 1976.
[Inconsistent mathematics](https://plato.stanford.edu/entries/mathematics-inconsistent/)

## What we tell eyemind

This page follows the recipe. The numbers 0 to 5 stand for themselves and `many` stands for the rest. Each rule calculates
with what the numbers stand for, and then gives the result its name again. `equal` and `different` are two
relations, each with a rule of its own. So a pair can be in both, as in the logic of paradox.

```markdown
<!-- Arithmetic without infinity, after Jean Paul Van Bendegem: count to five
     and call everything above it many. The laws of addition and multiplication
     survive. One number is both equal to itself and different from itself, and
     checks show that this contradiction stays where it is.
     See https://www.logiqueetanalyse.be/archive/issues87-220/LA165-166/06vanbendegem.pdf -->

# Can we count without infinity?

After every number comes another one, so there are infinitely many. Or do we only
need the numbers we can name? Count on one hand, and call everything above five
**many**. Does arithmetic still hold together?

## Facts

- last(5)

Each number with a name of its own stands for itself.

- stands(0, 0)
- stands(1, 1)
- stands(2, 2)
- stands(3, 3)
- stands(4, 4)
- stands(5, 5)

The last number stands for all that is left. Two examples of it are enough here.

- stands(many, 6)
- stands(many, 7)

## Rules

### number(?x) if

- stands(?x, ?n)

Calculate as at school. A result above the last name is many.

### plus(?x, ?y, ?sum) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?sum = ?n + ?m
- ?sum <= ?last

### plus(?x, ?y, many) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?n + ?m > ?last

### times(?x, ?y, ?product) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?product = ?n * ?m
- ?product <= ?last

### times(?x, ?y, many) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?n * ?m > ?last

### next(?x, ?y) if

- plus(?x, 1, ?y)

Two numbers are equal when they can stand for the same, and different when they can
stand for something different. Nothing says that only one of the two can be true.

### equal(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?n)

### different(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n != ?m

### both(?x, ?y) if

- equal(?x, ?y)
- different(?x, ?y)

In the same way a number can be bigger than another one, or at most as big.

### bigger(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n > ?m

### atMost(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n <= ?m

Every number is at most as big as the largest one.

### largest(?x) if

- number(?x)
- count(atMost(?y, ?x)) = count(number(?y))

Two calculations with three numbers, for the checks.

### addThree(?x, ?y, ?z, ?total) if

- plus(?x, ?y, ?sum)
- plus(?sum, ?z, ?total)

### multiplySum(?x, ?y, ?z, ?total) if

- plus(?y, ?z, ?sum)
- times(?x, ?sum, ?total)

## Questions

- times(2, 2, ?product)
- times(2, 3, ?product)
- next(?x, ?y)
- largest(?x)
- bigger(?x, many)
- both(?x, ?y)

## Checks

Every sum and every product has one result, and the order does not matter.

### plus(?x, ?y, ?sum) only if

- plus(?y, ?x, ?sum)
- 1 = count(plus(?x, ?y, ?any))

### times(?x, ?y, ?product) only if

- times(?y, ?x, ?product)
- 1 = count(times(?x, ?y, ?any))

Adding three numbers can start at either end, and multiplying a sum is the same as
adding two products. This also holds for many.

### addThree(?x, ?y, ?z, ?total) only if

- plus(?y, ?z, ?sum)
- plus(?x, ?sum, ?total)

### multiplySum(?x, ?y, ?z, ?total) only if

- times(?x, ?y, ?one)
- times(?x, ?z, ?other)
- plus(?one, ?other, ?total)

Every number has a next one, and a product with every number.

### number(?x) only if

- next(?x, ?y)
- count(times(?x, ?z, ?any)) = count(number(?z))

You reach a bigger number by adding something, and never by adding nothing.

### bigger(?x, ?y) only if

- plus(?y, ?step, ?x)
- ?step != 0

### atMost(?x, ?y) only if

- plus(?x, ?step, ?y)

The largest number has a next one too: itself.

### largest(?x) only if

- next(?x, ?x)

The contradiction does not spread. It is about many and no other number.

### both(?x, ?y) only if

- ?x = many
- ?y = many

## Expectations

- [x] plus(2, 3, 5)
- [x] plus(many, 1, many)
- [x] times(many, 0, 0)
- [x] equal(many, many)
- [x] different(many, many)
- [ ] equal(0, 1)
- [ ] different(2, 2)
```

## What eyemind concludes

```text
### times(2, 2, ?product)

- times(2, 2, 4)

### times(2, 3, ?product)

- times(2, 3, many)

### next(?x, ?y)

- next(0, 1)
- next(1, 2)
- next(2, 3)
- next(3, 4)
- next(4, 5)
- next(5, many)
- next(many, many)

### largest(?x)

- largest(many)

### bigger(?x, many)

- bigger(many, many)

### both(?x, ?y)

- both(many, many)
```

Every number has a next one, and still there is a largest number: after `many` comes `many`. Is something
bigger than the largest number? Yes, `many` itself, since 7 is bigger than 6. And no, since 6 is not bigger than 7.

The checks go through every case, as there are only seven numbers:

```text
- [x] plus(?x, ?y, ?sum): holds for 49 answers, shares the rules of plus
- [x] times(?x, ?y, ?product): holds for 49 answers, shares the rules of times
- [x] addThree(?x, ?y, ?z, ?total): holds for 343 answers, shares the rules of plus
- [x] multiplySum(?x, ?y, ?z, ?total): holds for 343 answers, shares the rules of times and plus
- [x] number(?x): holds for 7 answers, shares the rules of number
- [x] bigger(?x, ?y): holds for 22 answers, shares only stands
- [x] atMost(?x, ?y): holds for 28 answers, shares only stands
- [x] largest(?x): holds for 1 answer, shares only stands
- [x] both(?x, ?y): holds for 1 answer, shares nothing
```

Why does the contradiction do no harm? There are three reasons.

- **To eyemind these are two ordinary facts.** `equal(many, many)` and `different(many, many)` belong to two relations. We
  know that the words exclude each other, but nothing on the page says so. Here `different` means "can stand for something
  else", and not "it is false that they are equal".
- **A contradiction does not prove everything.** In classical logic it does: from a statement and its denial any
  other statement follows, also 0 = 1. eyemind concludes only what a rule says, and no rule goes from
  `both(many, many)` to something about 0 and 1.
- **The cause is in one place.** Only `many` stands for two things, 6 and 7. Each other number stands for one, so it cannot
  differ from itself.

This has a price. From `different(?x, ?y)` we may no longer conclude that the two are not equal.

## What the proof establishes

The verdict is **checked**. It covers this small arithmetic: each sum and product has one result, the order does
not matter, sums can start at either end, and multiplication spreads over addition. The last check says
that only `many` is both equal to itself and different from itself. So 0 and 1 stay apart, and the
contradiction does not turn arithmetic into nonsense.

The proof says nothing about other laws, or about another last number. Whether mathematics *should* do without infinity is a question
for philosophers.

## Try it

```sh
node bin/eyemind.js examples/finite-numbers-md.md
node bin/eyemind.js --explain examples/finite-numbers-md.md
node bin/eyemind.js --prove-and-check --to md examples/finite-numbers-md.md
node bin/eyemind.js --test-checks examples/finite-numbers-md.md
```

In classical logic nothing is both equal and different. Say so above `## Questions`:

```markdown
### never if

- equal(?x, ?y)
- different(?x, ?y)
```

Now no question has an answer, because `many` breaks this rule. Then take away the fact `- stands(many, 7)` and the
expectation `- [x] different(many, many)`. The page answers again, and all its laws still hold. `many` is still the
largest number and its own next one, but it is no longer bigger than itself. This is arithmetic with a largest number and without
any contradiction. The price is that `many` now stands for one thing, and no longer for all that is left.
