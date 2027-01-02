## Answers

### ends(?order, ?last)

- ends(coffee machine, 2026-04-24)
- ends(headphones, 2026-03-18)
- ends(jacket, 2026-03-18)
- ends(language course, 2026-03-16)

### excluded(?order, ?article)

- excluded(boiler repair, article 16(a))
- excluded(engraved ring, article 16(c))
- excluded(face cream, article 16(e))

### late(?order, ?days)

- late(jacket, 2)

### refund(?order, ?euros, ?before)

- refund(coffee machine, 210, 2026-05-04)
- refund(headphones, 125, 2026-03-29)
- refund(language course, 300, 2026-03-24)

### wait(?order)

- wait(coffee machine)

## Check results

- [x] withdrawn(?order, ?day): holds for 7 answers, shares only withdrawn
- [x] refund(?order, ?euros, ?before): holds for 3 answers, shares the rules of ends, starts, final and excluded
