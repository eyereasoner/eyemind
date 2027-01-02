# Can this component deploy? in Logic Markdown

*A weakness in the database reaches everything that is built on it.*

[deployment-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deployment-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deployment-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deployment-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deployment-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deployment-md)

## The question

Which components inherit a severe vulnerability, and which are safe to deploy?

## Intuitive answer

The ledger has the vulnerability, and the payments and the shop inherit it. Only the logger is safe. It works like a
leak: whatever stands on something leaky gets wet as well. The shop uses the payments, and these use the ledger. The
logger stands on its own feet.

## Historical background

The Common Vulnerabilities and Exposures (CVE) list, operated by the MITRE
Corporation, was launched for the public in September 1999. In logic
programming, a program with negation is stratified when its predicates can
be numbered so that a predicate defined through a negated one gets a higher
number. The rules here follow that order: which components are critical is
settled first, and only then does `not` decide which are safe to deploy.
[Common Vulnerabilities and Exposures](https://en.wikipedia.org/wiki/Common_Vulnerabilities_and_Exposures) · [Stratification in logic](https://en.wikipedia.org/wiki/Stratification_(mathematics))

## What we tell eyemind

The second rule goes up one step at a time: who uses an exposed component is exposed as well. The last rule takes what remains.

```markdown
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
```

## What eyemind concludes

```text
### exposed(?component, ?weakness)

- exposed(ledger, CVE 1)
- exposed(payments, CVE 1)
- exposed(shop, CVE 1)

### critical(?component)

- critical(ledger)
- critical(payments)
- critical(shop)

### safe(?component)

- safe(logger)
```

The ledger, the payments and the shop are critical. Only the logger can be deployed.

## What the proof establishes

The verdict is **checked**. The checker follows the weakness from the ledger to the shop, and confirms that it never reaches the logger.

## Try it

```sh
node bin/eyemind.js examples/deployment-md.md
node bin/eyemind.js --prove-and-check --to md examples/deployment-md.md
```

Change the severity to 5.3 and remove the expectations. All are still exposed, but nothing is critical, so everything is safe.
