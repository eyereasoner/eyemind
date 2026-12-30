## Answers

### banner(?product, ?sugar)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### suggest(?product, ?other, ?aisle)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### refused(?purpose)

- refused(marketing)

## Check results

- [x] suggest(?product, ?other, ?aisle): holds for 1 answer, shares only scanned and product
- [x] banner(?product, ?sugar): holds for 2 answers, shares the rules of banner and mayUse
- [x] mayUse(?need, ?purpose): holds for 1 answer, shares nothing
- [x] refused(?purpose): holds for 1 answer, shares only insight and today
- [x] scanned(?product): holds for 2 answers, shares only scanned
- [x] banner(?product, ?sugar): holds for 2 answers, shares only scanned, insight, shop and today
