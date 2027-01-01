## Answers

### times(2, 2, ?product)

- times(2, 2, 4)

### times(2, 3, ?product)

- times(2, 3, many)

### next(?x, ?y)

- next(0, 1)
- next(1, 2)
- next(2, 3)
- next(3, 4)
- next(4, 5)
- next(5, many)
- next(many, many)

### largest(?x)

- largest(many)

### bigger(?x, many)

- bigger(many, many)

### both(?x, ?y)

- both(many, many)

## Check results

- [x] plus(?x, ?y, ?sum): holds for 49 answers, shares the rules of plus
- [x] times(?x, ?y, ?product): holds for 49 answers, shares the rules of times
- [x] addThree(?x, ?y, ?z, ?total): holds for 343 answers, shares the rules of plus
- [x] multiplySum(?x, ?y, ?z, ?total): holds for 343 answers, shares the rules of times and plus
- [x] number(?x): holds for 7 answers, shares the rules of number
- [x] bigger(?x, ?y): holds for 22 answers, shares only stands
- [x] atMost(?x, ?y): holds for 28 answers, shares only stands
- [x] largest(?x): holds for 1 answer, shares only stands
- [x] both(?x, ?y): holds for 1 answer, shares nothing
