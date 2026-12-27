<!-- Two alternatives share green, so the car must be green or eligible for an
     inspection.
     Run with shared/binary-cases.md. -->

# Beetle and a shared alternative

If the car is not green, what must the two rows agree on? Read the answer
as an inclusive choice.

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| beetle | green | striped |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | blue | striped | inspect |

## Questions

- either(beetle, green, inspect)
- holds(?vehicle, ?property)

## Expectations

- [ ] holds(beetle, green)
- [ ] holds(beetle, inspect)
- [ ] holds(beetle, striped)
- [x] either(beetle, green, inspect)
