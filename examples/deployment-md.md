<!-- Four software components, one of them with a severe vulnerability. Shows how it travels to everything that uses that component, and
     `not` for what stays safe. -->

# What can we deploy?

The ledger leaks. **Whatever stands on it gets wet too.**

## Facts

- component(shop)
- component(payments)
- component(ledger)
- component(logger)

- uses(shop, payments)
- uses(payments, ledger)

- weakness(ledger, CVE 1)
- severity(CVE 1, 9.8)

From this severity on, a weakness is critical.

- limit(9)

## Rules

### exposed(?component, ?weakness) if

- weakness(?component, ?weakness)

### exposed(?component, ?weakness) if

- uses(?component, ?other)
- exposed(?other, ?weakness)

### critical(?component) if

- exposed(?component, ?weakness)
- severity(?weakness, ?severity)
- limit(?limit)
- ?severity >= ?limit

### safe(?component) if

- component(?component)
- not critical(?component)

## Questions

- exposed(?component, ?weakness)
- critical(?component)
- safe(?component)

## Checks

Every component is either safe or critical.

### safe(?component) only if

- count(critical(?component)) = 0
- count(safe(?a)) + count(critical(?b)) = count(component(?c))

### critical(?component) only if

- 9 <= max(?s for exposed(?component, ?weakness), severity(?weakness, ?s))

## Expectations

- [x] critical(shop)
- [x] critical(payments)
- [x] critical(ledger)
- [x] safe(logger)
