## Answers

### next(?student, ?course)

- next(Ada, calculus)
- next(Ada, discrete mathematics)
- next(Sam, algorithms)
- next(Sam, databases)
- next(Sam, linear algebra)
- next(Sam, probability)
- next(Sam, theory of computation)

### missing(?student, ?course)

- missing(Sam, algorithms)
- missing(Sam, linear algebra)
- missing(Sam, probability)

### loop(?course)

- loop(research seminar)
- loop(thesis proposal)

## Check results

- [x] next(?student, ?course): holds for 7 answers, shares only course, requires and passed
- [x] missing(?student, ?course): holds for 3 answers, shares the rules of needs
