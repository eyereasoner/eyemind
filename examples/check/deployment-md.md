# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
