## Answers

### zero(?name, ?low, ?high)

- zero(first, 14, 14.25)
- zero(second, 20.9, 21.1)

### sign(?t, ?sign)

- sign(14, below)
- sign(14.25, above)
- sign(20.9, above)
- sign(21.1, below)

### height(?t, ?value)

- height(14, -0.1056)
- height(14.25, 0.0923)
- height(20.9, 0.1395)
- height(21.1, -0.0882)

## Check results

- [x] sign(?t, ?sign): holds for 4 answers, shares the rules of zeta, angle, path, point, arrow, weight and weights
