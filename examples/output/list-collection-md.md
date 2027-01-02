## Answers

### pick(?order, ?list)

- pick(alpha, ((bolts, 4), (bolts, 4), (nuts, 4)))
- pick(beta, ((washers, 12)))
- pick(empty, ())

### pallets(?order, ?list)

- pallets(alpha, ())
- pallets(beta, ((washers, 12)))
- pallets(empty, ())

## Check results

- [x] pick(?order, ?list): holds for 3 answers, shares only order and line
- [x] pallets(?order, ?list): holds for 3 answers, shares only order and line
