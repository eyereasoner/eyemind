# Flat map in Logic Markdown

*Empty all drawers into one basket, also the drawer with nothing in it.*

[flat-map-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/flat-map-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/flat-map-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/flat-map-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/flat-map-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=flat-map-md)

## The question

Imagine a small table of facts, each saying *subject, property, value*: a book
has an author, a person has a phone number. Some subjects have one value for a
property, some have several, some have none.

We want to take a list of subjects and collect all their values for one
property into a single flat list, in order. Programmers call this a *flat
map*. What happens with a subject that has two values? One that has none? A
property nobody uses?

**For a list of subjects, what are all their values for one property?**

## Intuitive answer

For the three subjects together: `o1`, `o2`, `o3` and `o4`. Go along the row of subjects, open each drawer and put
everything in it into one basket. A drawer with two things adds two, and an empty one adds nothing. That is not an
error: the basket just stays as it is.

## Historical background

Applying a function to every element of a list is one of the oldest list
operations: Lisp introduced a map function called `maplist` in 1959, and in
Common Lisp the corresponding function is `mapcar`. A flat map goes one step
further: each element yields a list of results, and the lists are joined
into one. This page does that with `list` for each subject, and joins the lists in order.
[Map (higher-order function), Wikipedia](https://en.wikipedia.org/wiki/Map_(higher-order_function))

## What we tell eyemind

`list` empties one drawer. `(...?values, ...?more)` puts its contents behind what was in the basket already.

```markdown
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
```

## What eyemind concludes

```text
### all\_values(?name, ?values)

- all\_values(nobody, ())
- all\_values(other property, ())
- all\_values(three, (o1, o2, o3, o4))
```

The three subjects give o1, o2, o3 and o4. The other two questions give an empty list. That is an answer, and not an error.

## What the proof establishes

The verdict is **checked**. The checker confirms that each drawer was emptied completely, and that the empty ones are empty.

## Try it

```sh
node bin/eyemind.js examples/flat-map-md.md
node bin/eyemind.js --prove-and-check --to md examples/flat-map-md.md
```

Change the order to `(s3, s1, s2)` and remove the expectations. The basket becomes o3, o4, o1, o2.
