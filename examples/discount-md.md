<!-- A travel discount applies to young or older passengers with a valid ticket.
     The rules compare ages and the checkboxes test both outcomes. -->

# Eligibility for a travel discount

Passengers under 18 or aged 65 and over receive a discount if they have a valid ticket.

## Facts

### passenger

| Name  | Age | ValidTicket |
| ----- | --- | ----------- |
| Alice | 16  | true        |
| Bob   | 42  | true        |
| Carol | 72  | true        |
| David | 15  | false       |

## Rules

### discount(?person)

- passenger(?person, ?age, true)
- ?age < 18

### discount(?person)

- passenger(?person, ?age, true)
- ?age >= 65

## Questions

- discount(?person)

## Expectations

- [x] discount(Alice)
- [x] discount(Carol)
- [ ] discount(Bob)
- [ ] discount(David)
