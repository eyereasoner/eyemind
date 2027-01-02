# Proof in Logic Markdown

## Answers

### next(?student, ?course)

- next(Sam, algorithms)
- next(Sam, databases)
- next(Sam, theory of computation)
- next(Sam, linear algebra)
- next(Sam, probability)
- next(Ada, discrete mathematics)
- next(Ada, calculus)

### missing(?student, ?course)

- missing(Sam, algorithms)
- missing(Sam, linear algebra)
- missing(Sam, probability)

### loop(?course)

- loop(research seminar)
- loop(thesis proposal)

## Check results

### next(?student, ?course)

- [x] next(Sam, algorithms)
- [x] next(Sam, databases)
- [x] next(Sam, theory of computation)
- [x] next(Sam, linear algebra)
- [x] next(Sam, probability)
- [x] next(Ada, discrete mathematics)
- [x] next(Ada, calculus)

### missing(?student, ?course)

- [x] missing(Sam, algorithms)
- [x] missing(Sam, linear algebra)
- [x] missing(Sam, probability)

## Steps

### question 1(Sam, algorithms)

Clause 43, line 89:

?student = Sam, ?course = algorithms

- next(Sam, algorithms)

### next(Sam, algorithms)

Clause 40, line 68:

?student = Sam, ?course = algorithms

- student(Sam)
- course(algorithms)
- not passed(Sam, algorithms)
- not blocked(Sam, algorithms)

### question 1(Sam, databases)

Clause 43, line 89:

?student = Sam, ?course = databases

- next(Sam, databases)

### next(Sam, databases)

Clause 40, line 68:

?student = Sam, ?course = databases

- student(Sam)
- course(databases)
- not passed(Sam, databases)
- not blocked(Sam, databases)

### question 1(Sam, theory of computation)

Clause 43, line 89:

?student = Sam, ?course = theory of computation

- next(Sam, theory of computation)

### next(Sam, theory of computation)

Clause 40, line 68:

?student = Sam, ?course = theory of computation

- student(Sam)
- course(theory of computation)
- not passed(Sam, theory of computation)
- not blocked(Sam, theory of computation)

### question 1(Sam, linear algebra)

Clause 43, line 89:

?student = Sam, ?course = linear algebra

- next(Sam, linear algebra)

### next(Sam, linear algebra)

Clause 40, line 68:

?student = Sam, ?course = linear algebra

- student(Sam)
- course(linear algebra)
- not passed(Sam, linear algebra)
- not blocked(Sam, linear algebra)

### question 1(Sam, probability)

Clause 43, line 89:

?student = Sam, ?course = probability

- next(Sam, probability)

### next(Sam, probability)

Clause 40, line 68:

?student = Sam, ?course = probability

- student(Sam)
- course(probability)
- not passed(Sam, probability)
- not blocked(Sam, probability)

### question 1(Ada, discrete mathematics)

Clause 43, line 89:

?student = Ada, ?course = discrete mathematics

- next(Ada, discrete mathematics)

### next(Ada, discrete mathematics)

Clause 40, line 68:

?student = Ada, ?course = discrete mathematics

- student(Ada)
- course(discrete mathematics)
- not passed(Ada, discrete mathematics)
- not blocked(Ada, discrete mathematics)

### question 1(Ada, calculus)

Clause 43, line 89:

?student = Ada, ?course = calculus

- next(Ada, calculus)

### next(Ada, calculus)

Clause 40, line 68:

?student = Ada, ?course = calculus

- student(Ada)
- course(calculus)
- not passed(Ada, calculus)
- not blocked(Ada, calculus)

### blocked(Sam, compilers)

Clause 39, line 62:

?student = Sam, ?course = compilers, ?before = algorithms

- student(Sam)
- requires(compilers, algorithms)
- not passed(Sam, algorithms)

### blocked(Sam, machine learning)

Clause 39, line 62:

?student = Sam, ?course = machine learning, ?before = algorithms

- student(Sam)
- requires(machine learning, algorithms)
- not passed(Sam, algorithms)

### blocked(Sam, research seminar)

Clause 39, line 62:

?student = Sam, ?course = research seminar, ?before = algorithms

- student(Sam)
- requires(research seminar, algorithms)
- not passed(Sam, algorithms)

### blocked(Sam, thesis proposal)

Clause 39, line 62:

?student = Sam, ?course = thesis proposal, ?before = research seminar

- student(Sam)
- requires(thesis proposal, research seminar)
- not passed(Sam, research seminar)

### blocked(Ada, data structures)

Clause 39, line 62:

?student = Ada, ?course = data structures, ?before = discrete mathematics

- student(Ada)
- requires(data structures, discrete mathematics)
- not passed(Ada, discrete mathematics)

### blocked(Ada, algorithms)

Clause 39, line 62:

?student = Ada, ?course = algorithms, ?before = data structures

- student(Ada)
- requires(algorithms, data structures)
- not passed(Ada, data structures)

### blocked(Ada, databases)

Clause 39, line 62:

?student = Ada, ?course = databases, ?before = data structures

- student(Ada)
- requires(databases, data structures)
- not passed(Ada, data structures)

### blocked(Ada, theory of computation)

Clause 39, line 62:

?student = Ada, ?course = theory of computation, ?before = discrete mathematics

- student(Ada)
- requires(theory of computation, discrete mathematics)
- not passed(Ada, discrete mathematics)

### blocked(Ada, compilers)

Clause 39, line 62:

?student = Ada, ?course = compilers, ?before = algorithms

- student(Ada)
- requires(compilers, algorithms)
- not passed(Ada, algorithms)

### blocked(Ada, linear algebra)

Clause 39, line 62:

?student = Ada, ?course = linear algebra, ?before = calculus

- student(Ada)
- requires(linear algebra, calculus)
- not passed(Ada, calculus)

### blocked(Ada, probability)

Clause 39, line 62:

?student = Ada, ?course = probability, ?before = calculus

- student(Ada)
- requires(probability, calculus)
- not passed(Ada, calculus)

### blocked(Ada, machine learning)

Clause 39, line 62:

?student = Ada, ?course = machine learning, ?before = algorithms

- student(Ada)
- requires(machine learning, algorithms)
- not passed(Ada, algorithms)

### blocked(Ada, research seminar)

Clause 39, line 62:

?student = Ada, ?course = research seminar, ?before = algorithms

- student(Ada)
- requires(research seminar, algorithms)
- not passed(Ada, algorithms)

### blocked(Ada, thesis proposal)

Clause 39, line 62:

?student = Ada, ?course = thesis proposal, ?before = research seminar

- student(Ada)
- requires(thesis proposal, research seminar)
- not passed(Ada, research seminar)

### question 2(Sam, algorithms)

Clause 45, line 90:

?student = Sam, ?course = algorithms

- missing(Sam, algorithms)

### missing(Sam, algorithms)

Clause 41, line 75:

?student = Sam, ?goal = machine learning, ?course = algorithms

- goal(Sam, machine learning)
- needs(machine learning, algorithms)
- not passed(Sam, algorithms)

### needs(machine learning, algorithms)

Clause 37, line 53:

?course = machine learning, ?before = algorithms

- requires(machine learning, algorithms)

### question 2(Sam, linear algebra)

Clause 45, line 90:

?student = Sam, ?course = linear algebra

- missing(Sam, linear algebra)

### missing(Sam, linear algebra)

Clause 41, line 75:

?student = Sam, ?goal = machine learning, ?course = linear algebra

- goal(Sam, machine learning)
- needs(machine learning, linear algebra)
- not passed(Sam, linear algebra)

### needs(machine learning, linear algebra)

Clause 37, line 53:

?course = machine learning, ?before = linear algebra

- requires(machine learning, linear algebra)

### question 2(Sam, probability)

Clause 45, line 90:

?student = Sam, ?course = probability

- missing(Sam, probability)

### missing(Sam, probability)

Clause 41, line 75:

?student = Sam, ?goal = machine learning, ?course = probability

- goal(Sam, machine learning)
- needs(machine learning, probability)
- not passed(Sam, probability)

### needs(machine learning, probability)

Clause 37, line 53:

?course = machine learning, ?before = probability

- requires(machine learning, probability)

### needs(data structures, introduction to programming)

Clause 37, line 53:

?course = data structures, ?before = introduction to programming

- requires(data structures, introduction to programming)

### needs(data structures, discrete mathematics)

Clause 37, line 53:

?course = data structures, ?before = discrete mathematics

- requires(data structures, discrete mathematics)

### needs(algorithms, data structures)

Clause 37, line 53:

?course = algorithms, ?before = data structures

- requires(algorithms, data structures)

### needs(databases, data structures)

Clause 37, line 53:

?course = databases, ?before = data structures

- requires(databases, data structures)

### needs(theory of computation, discrete mathematics)

Clause 37, line 53:

?course = theory of computation, ?before = discrete mathematics

- requires(theory of computation, discrete mathematics)

### needs(compilers, algorithms)

Clause 37, line 53:

?course = compilers, ?before = algorithms

- requires(compilers, algorithms)

### needs(compilers, theory of computation)

Clause 37, line 53:

?course = compilers, ?before = theory of computation

- requires(compilers, theory of computation)

### needs(linear algebra, calculus)

Clause 37, line 53:

?course = linear algebra, ?before = calculus

- requires(linear algebra, calculus)

### needs(probability, calculus)

Clause 37, line 53:

?course = probability, ?before = calculus

- requires(probability, calculus)

### needs(research seminar, algorithms)

Clause 37, line 53:

?course = research seminar, ?before = algorithms

- requires(research seminar, algorithms)

### needs(research seminar, thesis proposal)

Clause 37, line 53:

?course = research seminar, ?before = thesis proposal

- requires(research seminar, thesis proposal)

### needs(thesis proposal, research seminar)

Clause 37, line 53:

?course = thesis proposal, ?before = research seminar

- requires(thesis proposal, research seminar)

### needs(algorithms, introduction to programming)

Clause 38, line 57:

?course = algorithms, ?before = data structures, ?earlier = introduction to programming

- requires(algorithms, data structures)
- needs(data structures, introduction to programming)

### needs(algorithms, discrete mathematics)

Clause 38, line 57:

?course = algorithms, ?before = data structures, ?earlier = discrete mathematics

- requires(algorithms, data structures)
- needs(data structures, discrete mathematics)

### needs(databases, introduction to programming)

Clause 38, line 57:

?course = databases, ?before = data structures, ?earlier = introduction to programming

- requires(databases, data structures)
- needs(data structures, introduction to programming)

### needs(databases, discrete mathematics)

Clause 38, line 57:

?course = databases, ?before = data structures, ?earlier = discrete mathematics

- requires(databases, data structures)
- needs(data structures, discrete mathematics)

### needs(compilers, data structures)

Clause 38, line 57:

?course = compilers, ?before = algorithms, ?earlier = data structures

- requires(compilers, algorithms)
- needs(algorithms, data structures)

### needs(compilers, discrete mathematics)

Clause 38, line 57:

?course = compilers, ?before = theory of computation, ?earlier = discrete mathematics

- requires(compilers, theory of computation)
- needs(theory of computation, discrete mathematics)

### needs(machine learning, data structures)

Clause 38, line 57:

?course = machine learning, ?before = algorithms, ?earlier = data structures

- requires(machine learning, algorithms)
- needs(algorithms, data structures)

### needs(machine learning, calculus)

Clause 38, line 57:

?course = machine learning, ?before = linear algebra, ?earlier = calculus

- requires(machine learning, linear algebra)
- needs(linear algebra, calculus)

### needs(research seminar, data structures)

Clause 38, line 57:

?course = research seminar, ?before = algorithms, ?earlier = data structures

- requires(research seminar, algorithms)
- needs(algorithms, data structures)

### needs(research seminar, research seminar)

Clause 38, line 57:

?course = research seminar, ?before = thesis proposal, ?earlier = research seminar

- requires(research seminar, thesis proposal)
- needs(thesis proposal, research seminar)

### needs(thesis proposal, algorithms)

Clause 38, line 57:

?course = thesis proposal, ?before = research seminar, ?earlier = algorithms

- requires(thesis proposal, research seminar)
- needs(research seminar, algorithms)

### needs(thesis proposal, thesis proposal)

Clause 38, line 57:

?course = thesis proposal, ?before = research seminar, ?earlier = thesis proposal

- requires(thesis proposal, research seminar)
- needs(research seminar, thesis proposal)

### needs(compilers, introduction to programming)

Clause 38, line 57:

?course = compilers, ?before = algorithms, ?earlier = introduction to programming

- requires(compilers, algorithms)
- needs(algorithms, introduction to programming)

### needs(machine learning, introduction to programming)

Clause 38, line 57:

?course = machine learning, ?before = algorithms, ?earlier = introduction to programming

- requires(machine learning, algorithms)
- needs(algorithms, introduction to programming)

### needs(machine learning, discrete mathematics)

Clause 38, line 57:

?course = machine learning, ?before = algorithms, ?earlier = discrete mathematics

- requires(machine learning, algorithms)
- needs(algorithms, discrete mathematics)

### needs(research seminar, introduction to programming)

Clause 38, line 57:

?course = research seminar, ?before = algorithms, ?earlier = introduction to programming

- requires(research seminar, algorithms)
- needs(algorithms, introduction to programming)

### needs(research seminar, discrete mathematics)

Clause 38, line 57:

?course = research seminar, ?before = algorithms, ?earlier = discrete mathematics

- requires(research seminar, algorithms)
- needs(algorithms, discrete mathematics)

### needs(thesis proposal, data structures)

Clause 38, line 57:

?course = thesis proposal, ?before = research seminar, ?earlier = data structures

- requires(thesis proposal, research seminar)
- needs(research seminar, data structures)

### needs(thesis proposal, introduction to programming)

Clause 38, line 57:

?course = thesis proposal, ?before = research seminar, ?earlier = introduction to programming

- requires(thesis proposal, research seminar)
- needs(research seminar, introduction to programming)

### needs(thesis proposal, discrete mathematics)

Clause 38, line 57:

?course = thesis proposal, ?before = research seminar, ?earlier = discrete mathematics

- requires(thesis proposal, research seminar)
- needs(research seminar, discrete mathematics)

### question 3(research seminar)

Clause 47, line 91:

?course = research seminar

- loop(research seminar)

### loop(research seminar)

Clause 42, line 83:

?course = research seminar

- needs(research seminar, research seminar)

### question 3(thesis proposal)

Clause 47, line 91:

?course = thesis proposal

- loop(thesis proposal)

### loop(thesis proposal)

Clause 42, line 83:

?course = thesis proposal

- needs(thesis proposal, thesis proposal)

### check 1 holds(Sam, algorithms)

Clause 49, line 97:

?student = Sam, ?course = algorithms, ?before = ?A, `List0` = \[data structures\], `Total0` = 1, ?any = ?B, `List1` = \[data structures\], `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Sam, algorithms)
- course(algorithms)
- every ?A for requires(algorithms, ?A): \[data structures\]
- 1 = count(\[data structures\])
- every ?B for requires(algorithms, ?B), passed(Sam, ?B): \[data structures\]
- 1 = count(\[data structures\])
- every "\[\]" for passed(Sam, algorithms): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(algorithms): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Sam, databases)

Clause 49, line 97:

?student = Sam, ?course = databases, ?before = ?A, `List0` = \[data structures\], `Total0` = 1, ?any = ?B, `List1` = \[data structures\], `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Sam, databases)
- course(databases)
- every ?A for requires(databases, ?A): \[data structures\]
- 1 = count(\[data structures\])
- every ?B for requires(databases, ?B), passed(Sam, ?B): \[data structures\]
- 1 = count(\[data structures\])
- every "\[\]" for passed(Sam, databases): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(databases): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Sam, theory of computation)

Clause 49, line 97:

?student = Sam, ?course = theory of computation, ?before = ?A, `List0` = \[discrete mathematics\], `Total0` = 1, ?any = ?B, `List1` = \[discrete mathematics\], `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Sam, theory of computation)
- course(theory of computation)
- every ?A for requires(theory of computation, ?A): \[discrete mathematics\]
- 1 = count(\[discrete mathematics\])
- every ?B for requires(theory of computation, ?B), passed(Sam, ?B): \[discrete mathematics\]
- 1 = count(\[discrete mathematics\])
- every "\[\]" for passed(Sam, theory of computation): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(theory of computation): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Sam, linear algebra)

Clause 49, line 97:

?student = Sam, ?course = linear algebra, ?before = ?A, `List0` = \[calculus\], `Total0` = 1, ?any = ?B, `List1` = \[calculus\], `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Sam, linear algebra)
- course(linear algebra)
- every ?A for requires(linear algebra, ?A): \[calculus\]
- 1 = count(\[calculus\])
- every ?B for requires(linear algebra, ?B), passed(Sam, ?B): \[calculus\]
- 1 = count(\[calculus\])
- every "\[\]" for passed(Sam, linear algebra): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(linear algebra): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Sam, probability)

Clause 49, line 97:

?student = Sam, ?course = probability, ?before = ?A, `List0` = \[calculus\], `Total0` = 1, ?any = ?B, `List1` = \[calculus\], `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Sam, probability)
- course(probability)
- every ?A for requires(probability, ?A): \[calculus\]
- 1 = count(\[calculus\])
- every ?B for requires(probability, ?B), passed(Sam, ?B): \[calculus\]
- 1 = count(\[calculus\])
- every "\[\]" for passed(Sam, probability): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(probability): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Ada, discrete mathematics)

Clause 49, line 97:

?student = Ada, ?course = discrete mathematics, ?before = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = "\[\]", `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Ada, discrete mathematics)
- course(discrete mathematics)
- every ?A for requires(discrete mathematics, ?A): \[\]
- 0 = count(\[\])
- every ?B for requires(discrete mathematics, ?B), passed(Ada, ?B): \[\]
- 0 = count(\[\])
- every "\[\]" for passed(Ada, discrete mathematics): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(discrete mathematics): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Ada, calculus)

Clause 49, line 97:

?student = Ada, ?course = calculus, ?before = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = "\[\]", `List2` = "\[\]", `Total2` = 0, `List3` = "\[\]", `Total3` = 0

- next(Ada, calculus)
- course(calculus)
- every ?A for requires(calculus, ?A): \[\]
- 0 = count(\[\])
- every ?B for requires(calculus, ?B), passed(Ada, ?B): \[\]
- 0 = count(\[\])
- every "\[\]" for passed(Ada, calculus): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for loop(calculus): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Sam, algorithms)

Clause 53, line 104:

?student = Sam, ?course = algorithms

- missing(Sam, algorithms)
- student(Sam)
- not passed(Sam, algorithms)
- not loop(algorithms)

### check 2 holds(Sam, linear algebra)

Clause 53, line 104:

?student = Sam, ?course = linear algebra

- missing(Sam, linear algebra)
- student(Sam)
- not passed(Sam, linear algebra)
- not loop(linear algebra)

### check 2 holds(Sam, probability)

Clause 53, line 104:

?student = Sam, ?course = probability

- missing(Sam, probability)
- student(Sam)
- not passed(Sam, probability)
- not loop(probability)

## Derived facts

### question 1(?C, ?D)

- question 1(Sam, algorithms)
- question 1(Sam, databases)
- question 1(Sam, theory of computation)
- question 1(Sam, linear algebra)
- question 1(Sam, probability)
- question 1(Ada, discrete mathematics)
- question 1(Ada, calculus)

### next(?C, ?D)

- next(Sam, algorithms)
- next(Sam, databases)
- next(Sam, theory of computation)
- next(Sam, linear algebra)
- next(Sam, probability)
- next(Ada, discrete mathematics)
- next(Ada, calculus)

### blocked(?C, ?D)

- blocked(Sam, compilers)
- blocked(Sam, machine learning)
- blocked(Sam, research seminar)
- blocked(Sam, thesis proposal)
- blocked(Ada, data structures)
- blocked(Ada, algorithms)
- blocked(Ada, databases)
- blocked(Ada, theory of computation)
- blocked(Ada, compilers)
- blocked(Ada, linear algebra)
- blocked(Ada, probability)
- blocked(Ada, machine learning)
- blocked(Ada, research seminar)
- blocked(Ada, thesis proposal)

### question 2(?C, ?D)

- question 2(Sam, algorithms)
- question 2(Sam, linear algebra)
- question 2(Sam, probability)

### missing(?C, ?D)

- missing(Sam, algorithms)
- missing(Sam, linear algebra)
- missing(Sam, probability)

### needs(?C, ?D)

- needs(data structures, introduction to programming)
- needs(data structures, discrete mathematics)
- needs(algorithms, data structures)
- needs(databases, data structures)
- needs(theory of computation, discrete mathematics)
- needs(compilers, algorithms)
- needs(compilers, theory of computation)
- needs(linear algebra, calculus)
- needs(probability, calculus)
- needs(machine learning, algorithms)
- needs(machine learning, linear algebra)
- needs(machine learning, probability)
- needs(research seminar, algorithms)
- needs(research seminar, thesis proposal)
- needs(thesis proposal, research seminar)
- needs(algorithms, introduction to programming)
- needs(algorithms, discrete mathematics)
- needs(databases, introduction to programming)
- needs(databases, discrete mathematics)
- needs(compilers, data structures)
- needs(compilers, discrete mathematics)
- needs(machine learning, data structures)
- needs(machine learning, calculus)
- needs(research seminar, data structures)
- needs(research seminar, research seminar)
- needs(thesis proposal, algorithms)
- needs(thesis proposal, thesis proposal)
- needs(compilers, introduction to programming)
- needs(machine learning, introduction to programming)
- needs(machine learning, discrete mathematics)
- needs(research seminar, introduction to programming)
- needs(research seminar, discrete mathematics)
- needs(thesis proposal, data structures)
- needs(thesis proposal, introduction to programming)
- needs(thesis proposal, discrete mathematics)

### question 3(?C)

- question 3(research seminar)
- question 3(thesis proposal)

### loop(?C)

- loop(research seminar)
- loop(thesis proposal)

### check 1 holds(?C, ?D)

- check 1 holds(Sam, algorithms)
- check 1 holds(Sam, databases)
- check 1 holds(Sam, theory of computation)
- check 1 holds(Sam, linear algebra)
- check 1 holds(Sam, probability)
- check 1 holds(Ada, discrete mathematics)
- check 1 holds(Ada, calculus)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(Sam, algorithms)
- check 2 holds(Sam, linear algebra)
- check 2 holds(Sam, probability)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Sam, algorithms)
- question 1(Sam, databases)
- question 1(Sam, theory of computation)
- question 1(Sam, linear algebra)
- question 1(Sam, probability)
- question 1(Ada, discrete mathematics)
- question 1(Ada, calculus)

### next(?C, ?D)

- next(Sam, algorithms)
- next(Sam, databases)
- next(Sam, theory of computation)
- next(Sam, linear algebra)
- next(Sam, probability)
- next(Ada, discrete mathematics)
- next(Ada, calculus)

### blocked(Sam, algorithms)

No.

### blocked(Sam, databases)

No.

### blocked(Sam, theory of computation)

No.

### blocked(Sam, compilers)

Yes.

### blocked(Sam, linear algebra)

No.

### blocked(Sam, probability)

No.

### blocked(Sam, machine learning)

Yes.

### blocked(Sam, research seminar)

Yes.

### blocked(Sam, thesis proposal)

Yes.

### blocked(Ada, discrete mathematics)

No.

### blocked(Ada, data structures)

Yes.

### blocked(Ada, algorithms)

Yes.

### blocked(Ada, databases)

Yes.

### blocked(Ada, theory of computation)

Yes.

### blocked(Ada, compilers)

Yes.

### blocked(Ada, calculus)

No.

### blocked(Ada, linear algebra)

Yes.

### blocked(Ada, probability)

Yes.

### blocked(Ada, machine learning)

Yes.

### blocked(Ada, research seminar)

Yes.

### blocked(Ada, thesis proposal)

Yes.

### question 2(?E, ?F)

- question 2(Sam, algorithms)
- question 2(Sam, linear algebra)
- question 2(Sam, probability)

### missing(?G, ?H)

- missing(Sam, algorithms)
- missing(Sam, linear algebra)
- missing(Sam, probability)

### needs(machine learning, ?I)

- needs(machine learning, algorithms)
- needs(machine learning, linear algebra)
- needs(machine learning, probability)
- needs(machine learning, data structures)
- needs(machine learning, calculus)
- needs(machine learning, introduction to programming)
- needs(machine learning, discrete mathematics)

### needs(introduction to programming, ?J)

No answers.

### needs(discrete mathematics, ?J)

No answers.

### needs(data structures, ?J)

- needs(data structures, introduction to programming)
- needs(data structures, discrete mathematics)

### needs(algorithms, ?J)

- needs(algorithms, data structures)
- needs(algorithms, introduction to programming)
- needs(algorithms, discrete mathematics)

### needs(theory of computation, ?J)

- needs(theory of computation, discrete mathematics)

### needs(calculus, ?J)

No answers.

### needs(linear algebra, ?J)

- needs(linear algebra, calculus)

### needs(probability, ?J)

- needs(probability, calculus)

### needs(thesis proposal, ?J)

- needs(thesis proposal, research seminar)
- needs(thesis proposal, algorithms)
- needs(thesis proposal, thesis proposal)
- needs(thesis proposal, data structures)
- needs(thesis proposal, introduction to programming)
- needs(thesis proposal, discrete mathematics)

### needs(research seminar, ?J)

- needs(research seminar, algorithms)
- needs(research seminar, thesis proposal)
- needs(research seminar, data structures)
- needs(research seminar, research seminar)
- needs(research seminar, introduction to programming)
- needs(research seminar, discrete mathematics)

### question 3(?K)

- question 3(research seminar)
- question 3(thesis proposal)

### loop(?L)

- loop(research seminar)
- loop(thesis proposal)

### needs(?M, ?M)

- needs(research seminar, research seminar)
- needs(thesis proposal, thesis proposal)

### check 1 holds(?N, ?O)

- check 1 holds(Sam, algorithms)
- check 1 holds(Sam, databases)
- check 1 holds(Sam, theory of computation)
- check 1 holds(Sam, linear algebra)
- check 1 holds(Sam, probability)
- check 1 holds(Ada, discrete mathematics)
- check 1 holds(Ada, calculus)

### md:count(\[data structures\], ?P)

- md:count(\[data structures\], 1)

### md:count(\[data structures\], 1)

Yes.

### md:count("\[\]", ?Q)

- md:count("\[\]", 0)

### loop(algorithms)

No.

### loop(databases)

No.

### md:count(\[discrete mathematics\], ?P)

- md:count(\[discrete mathematics\], 1)

### md:count(\[discrete mathematics\], 1)

Yes.

### loop(theory of computation)

No.

### md:count(\[calculus\], ?P)

- md:count(\[calculus\], 1)

### md:count(\[calculus\], 1)

Yes.

### loop(linear algebra)

No.

### loop(probability)

No.

### md:count("\[\]", 0)

Yes.

### loop(discrete mathematics)

No.

### loop(calculus)

No.

### check 1 fails(?R, ?S)

No answers.

### check 1 holds(Sam, algorithms)

Yes.

### check 1 holds(Sam, databases)

Yes.

### check 1 holds(Sam, theory of computation)

Yes.

### check 1 holds(Sam, linear algebra)

Yes.

### check 1 holds(Sam, probability)

Yes.

### check 1 holds(Ada, discrete mathematics)

Yes.

### check 1 holds(Ada, calculus)

Yes.

### check 2 holds(?T, ?U)

- check 2 holds(Sam, algorithms)
- check 2 holds(Sam, linear algebra)
- check 2 holds(Sam, probability)

### check 2 fails(?V, ?W)

No answers.

### check 2 holds(Sam, algorithms)

Yes.

### check 2 holds(Sam, linear algebra)

Yes.

### check 2 holds(Sam, probability)

Yes.

### next(Sam, algorithms)

Yes.

### next(Ada, calculus)

Yes.

### next(Ada, data structures)

No.

### missing(Sam, probability)

Yes.

### missing(Sam, compilers)

No.

### loop(thesis proposal)

Yes.
