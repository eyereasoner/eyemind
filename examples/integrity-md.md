<!-- No account may have a balance below zero, and one of the two accounts has. Shows `never if` as an integrity
     constraint: it adds no fact, and when it is broken the page answers nothing. The exit status is then 65. -->

# Can these records be right?

A balance below zero is not allowed here. Somebody made **a mistake**.

## Facts

- balance(Alice, 30)
- balance(Bob, -5)

## Rules

### rich(?who) if

- balance(?who, ?amount)
- ?amount >= 20

### never if

- balance(?who, ?amount)
- ?amount < 0

## Questions

- rich(?who)

## Checks

### rich(?who) only if

- balance(?who, ?amount)
- ?amount > 0
