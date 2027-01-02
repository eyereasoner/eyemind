<!-- Subjects with one value, two values or none. Shows `list` for the values of each subject, and `...` for putting those lists behind each
     other. -->

# What is in all the drawers together?

One drawer has one thing, another has two, and another is **empty**. We want one basket.

## Facts

Subject, property and value.

- has(s1, p1, o1)
- has(s2, p1, o2)
- has(s3, p1, o3)
- has(s3, p1, o4)

What is asked: a name, the subjects in order, and the property.

- asked(three, (s1, s2, s3), p1)
- asked(nobody, (missing), p1)
- asked("other property", (s1), p2)

## Rules

### wanted(?subject, ?property) if

- asked(?name, ?subjects, ?property)
- ?subject in ?subjects

One drawer: a list, and it can be empty.

### drawer(?subject, ?property, ?values) if

- wanted(?subject, ?property)
- ?values = list(?value for has(?subject, ?property, ?value))

Go along the row and put each drawer into the basket.

### basket(0, ?name, ?subjects, ?property, ()) if

- asked(?name, ?subjects, ?property)

### basket(?next, ?name, ?rest, ?property, (...?values, ...?more)) if

- basket(?n, ?name, (?subject, ...?rest), ?property, ?values)
- drawer(?subject, ?property, ?more)
- ?next = ?n + 1
- ?next <= 100

### all_values(?name, ?values) if

- basket(?n, ?name, (), ?property, ?values)

For the check: each thing in a drawer that was asked for.

### content(?name, ?subject, ?value) if

- asked(?name, ?subjects, ?property)
- has(?subject, ?property, ?value)
- ?subject in ?subjects

## Questions

- all_values(?name, ?values)

## Checks

Nothing gets lost: the basket holds as many things as there are in the drawers.

### all_values(?name, ?values) only if

- length(?values) = count(content(?name, ?subject, ?value))

## Expectations

- [x] all_values(three, (o1, o2, o3, o4))
- [x] all_values(nobody, ())
- [x] all_values("other property", ())
