<!-- A made-up case of social assistance in a Dutch town. Shows a national rule that leaves a number to a local one, dates, and exact
     amounts of money. After the Participatiewet, art. 8, 21 and 43, the Afstemmingsverordening Diemen 2015, art. 9, and the
     Awb, art. 3:46 and 6:7. This is no legal advice. -->

# How much is left of the benefit?

National law says that there is **a reduction**. The town says **how much**.

## Facts

Case, town and day of the decision, and then the age and the category of conduct.

- case("first case", Diemen, 2024-06-01)
- case("lighter case", Diemen, 2024-06-01)

- person("first case", 35, 2)
- person("lighter case", 35, 1)

Euros a month for a single person from 21 years, article 21.

- norm(21, 1091.71)

- regulation(Diemen, 2015-01-01)

Category, percent and months, article 9 in Diemen.

- measure(Diemen, 1, 5, 1)
- measure(Diemen, 2, 30, 1)

## Rules

### entitled(?case, ?norm) if

- person(?case, ?age, ?category)
- norm(?from, ?norm)
- ?age >= ?from

### reduction(?case, ?percent, ?months) if

- case(?case, ?town, ?day)
- regulation(?town, ?start)
- ?start <= ?day
- person(?case, ?age, ?category)
- measure(?town, ?category, ?percent, ?months)

### off(?case, ?amount) if

- entitled(?case, ?norm)
- reduction(?case, ?percent, ?months)
- ?amount = ?norm * ?percent / 100

### benefit(?case, ?left) if

- entitled(?case, ?norm)
- off(?case, ?amount)
- ?left = ?norm - ?amount

A decision needs reasons, and there is time to object.

### decision(?case, "give reasons", "Awb 3:46") if

- benefit(?case, ?left)

### decision(?case, "object within 6 weeks", "Awb 6:7") if

- benefit(?case, ?left)

## Questions

- reduction(?case, ?percent, ?months)
- off(?case, ?euros)
- benefit(?case, ?euros)
- decision(?case, ?what, ?article)

## Checks

### benefit(?case, ?left) only if

- off(?case, ?amount)
- ?left + ?amount = 1091.71
- ?left > ?amount

Every case has the one measure of its category.

### reduction(?case, ?percent, ?months) only if

- person(?case, ?age, ?category)
- measure(Diemen, ?category, ?percent, ?months)
- count(reduction(?case, ?any, ?time)) = 1

### decision(?case, ?what, ?article) only if

- count(decision(?case, ?any, ?some)) = 2

## Expectations

- [x] off("first case", 327.513)
- [x] benefit("first case", 764.197)
- [x] off("lighter case", 54.5855)
- [x] benefit("lighter case", 1037.1245)
- [x] decision("first case", "object within 6 weeks", "Awb 6:7")
