## Answers

### travel(?route, ?stops)

- travel((Ostend, Liège, Heraklion, Prague), 2)
- travel((Ostend, Liège, Palma, Prague), 2)
- travel((Ostend, Liège, Rhodes, Prague), 2)

## Check results

- [x] travel((Ostend, Liège, ?stop, Prague), ?stops): holds for 3 answers, shares only flight
- [x] travel(?route, ?stops): holds for 3 answers, shares nothing
