# How many pizzas do we order?

*Five guests order whole pizzas, and checks go back to the guests to see that the order is enough and not too much.*

[pizza-order-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pizza-order-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pizza-order-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pizza-order-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pizza-order-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pizza-order-md)

## The question

Five friends know how many slices they want, and one of them eats gluten-free. A pizza has
eight slices, and the shop sells whole pizzas. How many do we order, and how would we
notice a mistake in our own calculation?

## Intuitive answer

Five: four regular ones and one gluten-free. Add up the slices, divide by eight, and round *up*, because half a pizza
is not for sale. To find a mistake, look from the other side: put the pizzas on the table and see whether everybody
has enough. And would one pizza less also have done?

## Historical background

Looking at a result in a second way is an old habit of people who calculate.
[Casting out nines](https://en.wikipedia.org/wiki/Casting_out_nines) tests a sum or product by its digits.
Around 950 the Indian mathematician Aryabhata II wrote it down, and around 1020 Ibn Sina called it
the Hindu method. It is much quicker than calculating again, and it can disagree with the result.

In the 1980s Manuel Blum and Sampath Kannan brought the idea to software. Showing that a
program is right for every input is hard, so they
[checked its result](https://publications.csail.mit.edu/abstracts/abstracts07/goldwasser2/goldwasser2.html) for the
input at hand. The checks on this page do that for the answers of rules.

## What we tell eyemind

The rules add up the slices for each kind of pizza and round up. The first check does not use that
sum. It asks whether the pizzas hold what the guests want, and whether one pizza less would be too few. The
second starts from the guests, so a guest whose kind of pizza is not ordered is noticed too.

```markdown
<!-- Five guests order pizza. The rules add up the slices they want and round
     up to whole pizzas, with gluten-free ones apart. They conclude that five
     pizzas are enough, and one of them is gluten-free.
     It shows checks: a second way to look at each answer, which goes back to
     the guests and can disagree with the rules. -->

# How many pizzas do we order?

Five friends share pizza, and nobody goes hungry. **Too few** pizzas is a
problem, and so is one too many.

## Facts

Each guest wants a number of slices, of regular or gluten-free pizza.

- guest(Ann, 8, regular)
- guest(Bob, 10, regular)
- guest(Cas, 7, regular)
- guest(Dee, 7, regular)
- guest(Eli, 4, gluten-free)

Every pizza has eight slices.

- slices(8)

## Rules

### demand(?kind, ?wanted) if

- guest(?somebody, ?number, ?kind)
- ?wanted = sum(?slices for guest(?guest, ?slices, ?kind))

A shop sells whole pizzas, so round up.

### order(?kind, ?pizzas) if

- demand(?kind, ?wanted)
- slices(?perPizza)
- ?pizzas = ceiling(?wanted / ?perPizza)

### total(?pizzas) if

- ?pizzas = sum(?number for order(?kind, ?number))

## Questions

- order(?kind, ?pizzas)
- total(?pizzas)

## Checks

Go back to the guests, without the rule for the demand. The order is enough
for them, and one pizza less is not.

### order(?kind, ?pizzas) only if

- slices(?perPizza)
- ?pizzas * ?perPizza >= sum(?slices for guest(?guest, ?slices, ?kind))
- (?pizzas - 1) * ?perPizza < sum(?wanted for guest(?eater, ?wanted, ?kind))

Nobody is forgotten: there is an order for what each guest eats.

### guest(?guest, ?slices, ?kind) only if

- order(?kind, ?pizzas)
- ?pizzas > 0

## Expectations

- [x] total(5)
```

## What eyemind concludes

```text
### order(?kind, ?pizzas)

- order(gluten-free, 1)
- order(regular, 4)

### total(?pizzas)

- total(5)
```

The page also has checks, which look at the results in a second way:

```text
- [x] order(?kind, ?pizzas): holds for 2 answers, shares only slices and guest
- [x] guest(?guest, ?slices, ?kind): holds for 5 answers, shares only guest
```

## What the proof establishes

The proof shows that the order follows from the rules, and that both checks hold. These are two
different things. With a wrong rule the answer would still follow from it, and only a check would object.
The verdict is **checked**.

The checks share no rule with the order. Both do start from the same guests, so a guest who is
missing from the facts goes hungry without a warning.

## Try it

```sh
node bin/eyemind.js examples/pizza-order-md.md
node bin/eyemind.js --explain examples/pizza-order-md.md
node bin/eyemind.js --prove-and-check --to md examples/pizza-order-md.md
```

Write `floor` instead of `ceiling`, and remove the expectation. Eli gets no pizza, and both checks
fail. With `--explain` the page also says which condition is not met.
