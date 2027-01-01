# What did the stall take? in Logic Markdown

*A market stall adds up its sales per day to the cent, and compares them with the money in the till.*

[market-day-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/market-day-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/market-day-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/market-day-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/market-day-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=market-day-md)

## The question

A stall sold bread, cheese and honey on two days. Does the money in the till agree
with the sales?

## Intuitive answer

On Saturday it does, and on Sunday half a euro is missing. Multiply what was sold by its price, add it up per day, and
lay the money from the till next to it. Everything is counted to the cent, so the half euro is a real gap and not a
matter of rounding.

## Historical background

Merchants in northern Italy compared their totals long before there were
computers. Luca Pacioli described their methods in the
[*Summa de arithmetica*](https://en.wikipedia.org/wiki/Summa_de_arithmetica),
printed in Venice in 1494. The book has the first published description of
double-entry bookkeeping, and it covers trial balances as well. Pacioli did not invent these
methods but wrote down what good merchants did. This page follows the same
habit: work out the total twice, from the sales and from the till, and look at the difference.

## What we tell eyemind

The value before `for` is added for every way to match the relations after it.
Here that is the number of pieces times the price, and `?product` joins each
sale with its price. The day is known from the condition before it, so each day has a
total. An average is a sum divided by a count.

```markdown
<!-- A market stall adds up what it sold on two days. Each sale has a number of
     pieces, and the price stands apart. It shows sum in Logic Markdown over
     two relations and a calculation, with exact decimals, and an average as a
     sum divided by a count. The prices are illustrative. -->

# What did the stall take?

The stall sells bread, cheese and honey. The till holds the takings of each
day, and the total must agree **to the cent**.

## Facts

Prices are in euros.

- price(bread, 3.20)
- price(cheese, 6.75)
- price(honey, 8.10)

A sale has a receipt number, a day, a product and a number of pieces.

- sale(1, Saturday, bread, 2)
- sale(2, Saturday, cheese, 1)
- sale(3, Saturday, bread, 2)
- sale(4, Sunday, honey, 3)
- sale(5, Sunday, bread, 1)

The till was counted at closing time.

- till(Saturday, 19.55)
- till(Sunday, 27.00)

## Rules

Sales 1 and 3 are the same apart from their receipt. The receipt keeps them
two facts, so both count.

### takings(?day, ?total) if

- till(?day, ?counted)
- ?total = sum(?pieces * ?price for sale(?receipt, ?day, ?product, ?pieces), price(?product, ?price))

### difference(?day, ?missing) if

- till(?day, ?counted)
- takings(?day, ?total)
- ?missing = ?total - ?counted
- ?missing != 0

### average(?amount) if

- ?amount = sum(?total for takings(?day, ?total)) / count(sale(?receipt, ?day, ?product, ?pieces))

## Questions

- takings(?day, ?total)
- difference(?day, ?missing)
- average(?amount)

## Checks

Turn the average around. Times the number of sales, it must give the price of
everything sold, added up without looking at the days.

### average(?amount) only if

- ?amount * count(sale(?receipt, ?day, ?product, ?pieces)) = sum(?pieces * ?price for sale(?receipt, ?day, ?product, ?pieces), price(?product, ?price))

A difference means that the takings are not what the till says.

### difference(?day, ?missing) only if

- till(?day, ?counted)
- 0 = count(takings(?day, ?counted))

## Expectations

- [x] takings(Saturday, 19.55)
- [x] takings(Sunday, 27.50)
- [x] difference(Sunday, 0.50)
- [x] average(9.41)
```

## What eyemind concludes

```text
### takings(?day, ?total)

- takings(Saturday, 19.55)
- takings(Sunday, 27.5)

### difference(?day, ?missing)

- difference(Sunday, 0.5)

### average(?amount)

- average(9.41)
```

The page also has checks, which look at the results in a second way:

```text
- [x] average(?amount): holds for 1 answer, shares only sale and price
- [x] difference(?day, ?missing): holds for 1 answer, shares the rules of takings
```

## What the proof establishes

The verdict is **checked**. The checker finds the sales of each day again,
multiplies and adds. The total of Sunday is exactly 27.50, so the missing
half euro is a fact about the till and not a rounding error.

## Try it

```sh
node bin/eyemind.js examples/market-day-md.md
node bin/eyemind.js --explain examples/market-day-md.md
node bin/eyemind.js --prove-and-check --to md examples/market-day-md.md
```

Somebody finds half a euro under the table. Change the till of Sunday to 27.50
and remove the Expectations section. The difference is gone.
