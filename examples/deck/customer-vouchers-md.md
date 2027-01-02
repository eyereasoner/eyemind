# A voucher of one's own in Logic Markdown

*Give every good customer a voucher of their own, with a new name.*

[customer-vouchers-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/customer-vouchers-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/customer-vouchers-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/customer-vouchers-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/customer-vouchers-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=customer-vouchers-md)

## The question

A shop gives every customer who spent at least 10 and is not blocked a
voucher of their own. Ada bought a book for 12 and a pen for 3; Bea, who is
blocked, bought a map for 7. Who gets a voucher, and for what total?

## Intuitive answer

Ada, for a total of 15. Add up what each customer spent: 12 and 3 for Ada, 7 for Bea. Ada is above 10 and nobody
blocked her. Bea misses on both counts. The voucher is made for Ada and her total, so it is hers alone.

## Historical background

Skolem normal form, named after the Norwegian mathematician Thoralf Skolem,
removes an existential quantifier by replacing its variable with a term
built from a new function symbol. The function's arguments are the
universally quantified variables that precede it, so each choice of them
names its own witness. The voucher here is such a witness: a node made once
for each customer and total.
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## What we tell eyemind

`some ?voucher` says that there is a voucher, without a name. eyemind makes one for each customer and total.

```markdown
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
```

## What eyemind concludes

```text
### voucher(?who, ?voucher, ?total)

- voucher(Ada, *voucher 1*, 15)
```

Ada gets one voucher, for 15. Bea is blocked, and 7 would not be enough either.

## What the proof establishes

The verdict is **checked**. The checker confirms that the prices are complete and that the new voucher comes from this rule.

## Try it

```sh
node bin/eyemind.js examples/customer-vouchers-md.md
node bin/eyemind.js --prove-and-check --to md examples/customer-vouchers-md.md
```

Add `- bought(Cleo, lamp, 20)`. Cleo gets a voucher too, and it is another one than the voucher for Ada.
