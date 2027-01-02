<!-- A phone knows something private about a household and helps with shopping. Shows a question that asks only for what
     may leave the phone. The scenario is from Ruben Verborgh, "Inside the Insight Economy" (2025). -->

# What may the shop know?

Somebody at home has diabetes. The shop can help with **low sugar**. It need not know why.

## Facts

These facts stay in the phone.

- household(Delfour)
- condition(Delfour, diabetes)

What a condition asks for, and for which needs the household wants help.

- asks(diabetes, "low sugar")
- asks(hypertension, "low salt")

- shares(Delfour, "low sugar")

## Rules

### need(?household, ?need) if

- household(?household)
- condition(?household, ?condition)
- asks(?condition, ?need)

Only what the household wants to share goes out.

### message(shop, ?need) if

- need(?household, ?need)
- shares(?household, ?need)

## Questions

- message(shop, ?need)

## Checks

The message never names a condition.

### message(?to, ?need) only if

- shares(?household, ?need)
- count(condition(?household, ?need)) = 0

## Expectations

- [x] message(shop, "low sugar")
- [ ] message(shop, "low salt")
