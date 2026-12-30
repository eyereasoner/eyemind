<!-- A travel discount applies to young or older passengers with a valid ticket.
     The rules compare ages and the checkboxes test both outcomes. -->

# Eligibility for a travel discount

Passengers under 18 or aged 65 and over receive a discount if they have a valid ticket.

## Facts

Each passenger has an age, and a valid ticket or not.

- passenger(Alice, 16, true)
- passenger(Bob, 42, true)
- passenger(Carol, 72, true)
- passenger(David, 15, false)

## Rules

### discount(?person) if

- passenger(?person, ?age, true)
- ?age < 18

### discount(?person) if

- passenger(?person, ?age, true)
- ?age >= 65

## Questions

- discount(?person)

## Checks

The rules compare with two ages. This check uses one distance instead: the ages
without a discount, 18 to 64, lie at most 23 years from 41.

### discount(?person) only if

- passenger(?person, ?age, true)
- abs(?age - 41) > 23

## Expectations

- [x] discount(Alice)
- [x] discount(Carol)
- [ ] discount(Bob)
- [ ] discount(David)
