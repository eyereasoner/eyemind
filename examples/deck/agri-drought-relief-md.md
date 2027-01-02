# Drought relief for a farm in Logic Markdown

*A farm passes all three tests of a relief policy and gets a payment record of its own.*

[agri-drought-relief-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/agri-drought-relief-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/agri-drought-relief-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/agri-drought-relief-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/agri-drought-relief-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=agri-drought-relief-md)

## The question

Farm Alpha covers 8 hectares, had 12 millimeters of rain in the last 30
days, and its yield fell from 100 to 60 kilograms per hectare. Under an
illustrative policy, a farm qualifies with at least 5 hectares, less than 20
millimeters of rain and a yield drop of at least 30. Is application dr01
approved, and does it get a payment record?

## Intuitive answer

Yes, and yes. There are three hurdles, and the farm takes them all: large enough, dry enough, and enough of the
harvest lost, 40 where 30 is asked. One missed hurdle would be enough for a no. The payment gets a record of its own,
made from this application, so it can never be made twice.

## Historical background

In the 1880s the British Indian government drew up the Famine Codes, among
the first scales for the shortage of food. They distinguished near-scarcity,
scarcity and famine, so that relief could start from agreed signs instead of
a quarrel about words. A present-day programme for drought relief needs such
agreed conditions too. The rules here state them and show for every farm
which ones are met.
[Indian Famine Codes](https://en.wikipedia.org/wiki/Indian_Famine_Codes)

## What we tell eyemind

Each test of the policy is one line of the rule `qualifies`. The line `some ?payment` says that there is a payment, without giving it a name.

```markdown
<!-- A farm applies for drought relief under an illustrative policy: at least 5 hectares, less than
     20 mm of rain in 30 days, and a yield that fell by at least 30 kg per hectare. Shows
     comparisons, a calculation, and `some` for a new payment record. -->

# Does the farm get drought relief?

Farm Alpha has 8 hectares. There was little rain, and the harvest was poor.

## Facts

- application(dr01, Alpha)
- status(dr01, submitted)

- area(Alpha, 8)
- rain(Alpha, 12)
- normal(Alpha, 100)
- yield(Alpha, 60)

## Rules

### loss(?farm, ?loss) if

- normal(?farm, ?usual)
- yield(?farm, ?now)
- ?loss = ?usual - ?now

### qualifies(?farm) if

- area(?farm, ?hectares)
- ?hectares >= 5
- rain(?farm, ?millimeters)
- ?millimeters < 20
- loss(?farm, ?loss)
- ?loss >= 30

The application stays submitted, and is now approved too.

### status(?application, approved) if

- application(?application, ?farm)
- status(?application, submitted)
- qualifies(?farm)

Every approved application gets a payment of its own.

### payment(?application, ?payment) if

- status(?application, approved)
- some ?payment

## Questions

- status(?application, ?status)
- payment(?application, ?payment)

## Checks

A payment needs a farm with at least 5 hectares that lost at least 30 kg.

### payment(?application, ?payment) only if

- application(?application, ?farm)
- status(?application, approved)
- area(?farm, ?hectares)
- ?hectares >= 5
- rain(?farm, ?millimeters)
- ?millimeters < 20

## Expectations

- [x] status(dr01, approved)
- [x] status(dr01, submitted)
```

## What eyemind concludes

```text
### status(?application, ?status)

- status(dr01, approved)
- status(dr01, submitted)

### payment(?application, ?payment)

- payment(dr01, *payment 1*)
```

The application is approved and has one payment record. No money moves: the page only says what follows from the policy.

## What the proof establishes

The verdict is **checked**. The checker sees all three tests pass, and that the payment belongs to this application only.

## Try it

```sh
node bin/eyemind.js examples/agri-drought-relief-md.md
node bin/eyemind.js --prove-and-check --to md examples/agri-drought-relief-md.md
```

Change the yield to `yield(Alpha, 75)` and remove the expectations. The loss is now 25, so the application stays submitted.
