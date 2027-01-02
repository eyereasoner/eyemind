<!-- A shop needs pencils. Pens are already on order and pads are at their minimum.
     Shows a comparison of two amounts and `not` for orders that are not there. -->

# What should the shop order?

An item is low when there is less of it than its minimum. What is already on
order needs no second order.

## Facts

- stock(pencils, 2)
- stock(pens, 3)
- stock(pads, 4)

- minimum(pencils, 5)
- minimum(pens, 4)
- minimum(pads, 4)

- pending(pens)

## Rules

### low(?item, ?units) if

- stock(?item, ?units)
- minimum(?item, ?least)
- ?units < ?least

### reorder(?item) if

- low(?item, ?units)
- not pending(?item)

## Questions

- low(?item, ?units)
- reorder(?item)

## Checks

Count what is missing. Nothing is ordered twice, and only for a real shortage.

### reorder(?item) only if

- minimum(?item, ?least)
- stock(?item, ?units)
- ?least - ?units >= 1
- not pending(?item)

## Expectations

- [x] reorder(pencils)
- [ ] reorder(pens)
- [ ] low(pads, 4)
