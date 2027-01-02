<!-- A shop gives a voucher to who spent at least 10 and is not blocked. Shows a total for each customer, `not`, and `some`, which makes
     a new thing that has no name yet. -->

# Who gets a voucher?

A voucher does not exist until the shop makes it. So the rule must **make something new**.

## Facts

Customer, what they bought, and the price.

- bought(Ada, book, 12)
- bought(Ada, pen, 3)
- bought(Bea, map, 7)

- blocked(Bea)

- least(10)

## Rules

### customer(?who) if

- bought(?who, ?what, ?price)

### spent(?who, ?total) if

- customer(?who)
- ?total = sum(?price for bought(?who, ?what, ?price))

### earns(?who, ?total) if

- spent(?who, ?total)
- least(?least)
- ?total >= ?least
- not blocked(?who)

### voucher(?who, ?voucher, ?total) if

- earns(?who, ?total)
- some ?voucher

## Questions

- voucher(?who, ?voucher, ?total)

## Checks

Everyone gets one voucher, and what they bought is worth it.

### voucher(?who, ?voucher, ?total) only if

- count(voucher(?who, ?any, ?amount)) = 1
- ?total = sum(?price for bought(?who, ?what, ?price))
- ?total >= 10

### earns(?who, ?total) only if

- count(blocked(?who)) = 0

## Expectations

- [x] earns(Ada, 15)
- [ ] earns(Bea, 7)
