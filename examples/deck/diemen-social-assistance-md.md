# Social assistance in Diemen in Logic Markdown

*National law asks for a reduction, and the municipality says how large it is.*

[diemen-social-assistance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-md)

## The question

A fictional single person aged 35 lives in Diemen. The case falls in
conduct category 2. How large are the reduction and the benefit in
this model?

## Intuitive answer

The reduction is 30 percent for one month: € 327.51 off, and € 764.20 left. National law says that there has to be a
reduction and leaves the amount to the municipality. So first find which municipality it is, then look up the category
in its own rule, and then calculate. Another category gives another percentage by the same road.

## Historical background

Article 21 of the Dutch Participation Act (Participatiewet) sets a
national norm, and article 8 requires municipalities to lay down rules
on reductions. Article 9 of Diemen's 2015 regulation links the second
category to 30 percent for one month.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## What we tell eyemind

The national rule and the local one are apart. The rule `reduction` finds the town, sees that its regulation was there on that day, and looks up the category.

```markdown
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
```

## What eyemind concludes

```text
### reduction(?case, ?percent, ?months)

- reduction(first case, 30, 1)
- reduction(lighter case, 5, 1)

### off(?case, ?euros)

- off(first case, 327.513)
- off(lighter case, 54.5855)

### benefit(?case, ?euros)

- benefit(first case, 764.197)
- benefit(lighter case, 1037.1245)

### decision(?case, ?what, ?article)

- decision(first case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)
- decision(lighter case, give reasons, Awb 3:46)
- decision(lighter case, object within 6 weeks, Awb 6:7)
```

In the first case 327.513 euros go off, and 764.197 are left. In the lighter case it is 54.5855 euros. The amounts are exact, and rounding them is for the payment.

## What the proof establishes

The verdict is **checked**. The checker calculates both amounts again. It does not decide which category the conduct belongs to.

## Try it

```sh
node bin/eyemind.js examples/diemen-social-assistance-md.md
node bin/eyemind.js --prove-and-check --to md examples/diemen-social-assistance-md.md
```

Change the day of the first case to 2014-06-01, and remove the expectations. The regulation was not there yet, so the page finds no reduction for it.
