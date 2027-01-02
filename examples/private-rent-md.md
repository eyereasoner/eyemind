<!-- A tenant shows that a flat is affordable. Shows a calculation with two hidden amounts, and credentials that serve once, so that
     two agencies cannot see that it was the same tenant. The fixed time is for demonstration only. -->

# Can I pay the rent?

What is left of your wage must be **three times** the rent. The agency need not know your wage.

## Facts

- rent("flat 12", 650)

## Rules

### can_rent(?person, ?flat) if

- wage(?person, ?wage)
- repayments(?person, ?loans)
- rent(?flat, ?rent)
- ?wage - ?loans >= 3 * ?rent

## Questions

- can_rent(holder, "flat 12")

## Presentation

- audience: housing-agency
- nonce: 5d2c90e17ab3468f
- hide: wage, repayments
- at: 2026-12-22T12:00:00Z
