## Answers

### banner(?product, ?sugar)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### suggest(?product, ?other, ?aisle)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### refused(?purpose)

- refused(marketing)

## Check results

- [x] suggest(?product, ?other, ?aisle): holds for 1 answer, shares only product
- [x] mayUse(?need, ?purpose): holds for 1 answer, shares nothing
- [x] banner(?product, ?sugar): holds for 2 answers, shares only insight, shop and today
