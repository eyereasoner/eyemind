## Answers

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

## Check results

- [x] safe(?component): holds for 1 answer, shares the rules of critical, safe and exposed
- [x] critical(?component): holds for 3 answers, shares the rules of exposed
