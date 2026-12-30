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
