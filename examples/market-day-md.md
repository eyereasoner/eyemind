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
