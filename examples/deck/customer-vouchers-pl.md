# Customer vouchers

*An aggregate, a negation and a fresh witness give each eligible customer a voucher of their own.*

[customer-vouchers-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/customer-vouchers-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/customer-vouchers-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/customer-vouchers-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/customer-vouchers-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=customer-vouchers-pl)

## The question

A shop sold Ada a book for 12 and a pen for 3, and Bea a map for 7; Bea is
blocked. Every customer who spent at least 10 and is not blocked gets a
voucher of their own. Who gets one?

## Intuitive answer

Ada, for a total of 15. Add up what each customer spent: 12 and 3 for Ada, 7 for Bea. Ada is above 10 and nobody
blocked her. Bea misses on both counts. The voucher is made for Ada and her total, so it is hers alone.

## Historical background

Skolem normal form, named after the Norwegian mathematician Thoralf Skolem,
removes an existential quantifier by replacing its variable with a term
built from a new function symbol. The function's arguments are the
universally quantified variables that precede it, so each choice of them
names its own witness. The voucher here is such a witness: `fresh(Voucher)`
makes the term `skolem(9, 'Voucher', [ada, 15])` from the customer and total.
[Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## What we tell eyemind

`subtotal/2` sums each customer's lines. The customer is bound before the
aggregate, so the sum is grouped by customer:

```prolog
subtotal(Customer, Total) :-
    customer(Customer),
    aggregate_all(sum(Price), line(Customer, _, Price), Total).
```

`eligible/2` adds `\+ blocked(Customer)` and `Total >= 10`, and
`voucher/3` ends with `fresh(Voucher)`, which binds `Voucher` to a new
value, one for each customer and total.

## What eyemind concludes

```text
% Answer 1
voucher(ada, skolem(9, 'Voucher', [ada, 15]), 15).

% Goal check 2
check_result(2, true).

% Goal check 3
check_result(3, true).
```

Ada's voucher is the witness `skolem(9, 'Voucher', [ada, 15])`: the
compiled rule's number, the variable's name and the values it was made for.
Bea spent 7 and is blocked, so the goal checks confirm her subtotal and that
she is not eligible.

```js
struct('$pl:answer', 1, ['ada', skolem(9, 'Voucher', ['ada', 15]), 15])
```

## What the proof establishes

The saved proof is **checked**: the sum rests on the complete listing of Ada's
lines, the negation on there being no `blocked(ada)`, and the witness is
recomputed from the firing that made it.

## Try it

```sh
node bin/eyemind.js examples/customer-vouchers-pl.pl
node bin/eyemind.js --proof examples/customer-vouchers-pl.pl
node bin/eyemind.js --check-proof examples/proof/customer-vouchers-pl.jsonld examples/customer-vouchers-pl.pl
```
