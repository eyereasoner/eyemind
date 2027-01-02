# Course prerequisites in Logic Markdown

*Which courses may a student take next, and which two can nobody ever start?.*

[course-prerequisites-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/course-prerequisites-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/course-prerequisites-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/course-prerequisites-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/course-prerequisites-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=course-prerequisites-md)

## The question

A computer science curriculum lists thirteen courses and the courses each
one requires. Sam has passed four of them and wants to take machine
learning; Ada has passed only introductory programming. Which courses may
each of them take next, what still stands between Sam and his goal, and is
the catalog itself in order?

## Intuitive answer

Sam can take five courses and Ada two. Sam still needs three before machine learning. A course is open to you when
nothing it requires is missing, and what it requires has requirements too. In the catalog itself something is wrong:
the research seminar requires the thesis proposal, and the other way round. So nobody can ever start with either.

## Historical background

Ordering tasks so that each comes after everything it depends on is a
topological sort, and scheduling is its canonical application. A. B. Kahn
described a method for large networks in 1962 in Communications of the
ACM: repeatedly take an item none of whose predecessors is left. When
items remain that can never be taken, the dependencies contain a cycle and
no order exists. A curriculum is such a network, and the courses a student
may take next are exactly the ones Kahn's method would make available after
the courses already passed.
[Kahn, Topological sorting of large networks](https://doi.org/10.1145/368996.369025) ·
[Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting)

## What we tell eyemind

`needs` follows the requirements all the way down. `blocked` looks one step down, which is enough for the next course.

```markdown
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
```

## What eyemind concludes

```text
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
```

Sam can choose from five courses and Ada from two. Three of Sam's five lead to machine learning. The seminar and the proposal wait for each other.

## What the proof establishes

The verdict is **checked**. The checker confirms that nothing blocks each course in the list. The check counts the requirements and finds that they are all passed.

## Try it

```sh
node bin/eyemind.js examples/course-prerequisites-md.md
node bin/eyemind.js --prove-and-check --to md examples/course-prerequisites-md.md
```

Add `- passed(Ada, "discrete mathematics")`. Ada may now take data structures and theory of computation as well.
