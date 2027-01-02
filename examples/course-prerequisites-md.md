<!-- Thirteen courses and what each one requires. Shows recursion over requirements, `not` for what is still missing, and a
     loop in the catalog that blocks two courses for everybody. -->

# Which course comes next?

You may take a course when you have passed **everything it requires**. And what it requires has requirements too.

## Facts

- course("introduction to programming")
- course("discrete mathematics")
- course("data structures")
- course(algorithms)
- course(databases)
- course("theory of computation")
- course(compilers)
- course(calculus)
- course("linear algebra")
- course(probability)
- course("machine learning")
- course("research seminar")
- course("thesis proposal")

- requires("data structures", "introduction to programming")
- requires("data structures", "discrete mathematics")
- requires(algorithms, "data structures")
- requires(databases, "data structures")
- requires("theory of computation", "discrete mathematics")
- requires(compilers, algorithms)
- requires(compilers, "theory of computation")
- requires("linear algebra", calculus)
- requires(probability, calculus)
- requires("machine learning", algorithms)
- requires("machine learning", "linear algebra")
- requires("machine learning", probability)
- requires("research seminar", algorithms)
- requires("research seminar", "thesis proposal")
- requires("thesis proposal", "research seminar")

- student(Sam)
- student(Ada)

- passed(Sam, "introduction to programming")
- passed(Sam, "discrete mathematics")
- passed(Sam, "data structures")
- passed(Sam, calculus)
- passed(Ada, "introduction to programming")

- goal(Sam, "machine learning")

## Rules

### needs(?course, ?before) if

- requires(?course, ?before)

### needs(?course, ?earlier) if

- requires(?course, ?before)
- needs(?before, ?earlier)

### blocked(?student, ?course) if

- student(?student)
- requires(?course, ?before)
- not passed(?student, ?before)

### next(?student, ?course) if

- student(?student)
- course(?course)
- not passed(?student, ?course)
- not blocked(?student, ?course)

### missing(?student, ?course) if

- goal(?student, ?goal)
- needs(?goal, ?course)
- not passed(?student, ?course)

A course that needs itself can never start.

### loop(?course) if

- needs(?course, ?course)

## Questions

- next(?student, ?course)
- missing(?student, ?course)
- loop(?course)

## Checks

Count: all requirements are passed.

### next(?student, ?course) only if

- course(?course)
- count(requires(?course, ?before)) = count(requires(?course, ?any), passed(?student, ?any))
- count(passed(?student, ?course)) = 0
- count(loop(?course)) = 0

### missing(?student, ?course) only if

- student(?student)
- not passed(?student, ?course)
- not loop(?course)

## Expectations

- [x] next(Sam, algorithms)
- [x] next(Ada, calculus)
- [ ] next(Ada, "data structures")
- [x] missing(Sam, probability)
- [ ] missing(Sam, compilers)
- [x] loop("thesis proposal")
