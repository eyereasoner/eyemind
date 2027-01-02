<!-- Ana asks for a housing allowance with a credential of the social services. Shows a page with `Presentation`: it proves the
     answer, hides the income, and leaves out the address. The seed and the fixed time are for demonstration only. -->

# May Ana have the allowance?

You live in Belgium and earn less than 35,000 euros. Or you have an address and earn **less than 20,000**.

## Rules

### eligible(?person) if

- resident(?person, belgium)
- income(?person, ?income)
- ?income < 35000

### eligible(?person) if

- address(?person, ?address)
- income(?person, ?income)
- ?income < 20000

## Questions

- eligible(ana)

## Presentation

- audience: city-hall
- nonce: 0b1f6c1ad8e94f27
- hide: income
- never use: address
- seed: ana demo seed
- at: 2026-12-21T12:00:00Z
