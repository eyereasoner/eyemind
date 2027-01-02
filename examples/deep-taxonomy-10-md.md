<!-- One thing in the lowest of ten levels of categories. Shows recursion over facts: one rule climbs the whole ladder, however long it
     is. -->

# Does it belong to the top?

A poodle is a dog, a dog is a mammal, a mammal is an animal. Here the categories only have numbers, and there are **ten steps** to take.

## Facts

- type(ind, n0)

Each category has one wider category that goes on, and two that go nowhere.

- wider(n0, n1)
- wider(n0, i1)
- wider(n0, j1)

- wider(n1, n2)
- wider(n1, i2)
- wider(n1, j2)

- wider(n2, n3)
- wider(n2, i3)
- wider(n2, j3)

- wider(n3, n4)
- wider(n3, i4)
- wider(n3, j4)

- wider(n4, n5)
- wider(n4, i5)
- wider(n4, j5)

- wider(n5, n6)
- wider(n5, i6)
- wider(n5, j6)

- wider(n6, n7)
- wider(n6, i7)
- wider(n6, j7)

- wider(n7, n8)
- wider(n7, i8)
- wider(n7, j8)

- wider(n8, n9)
- wider(n8, i9)
- wider(n8, j9)

- wider(n9, n10)
- wider(n9, i10)
- wider(n9, j10)

## Rules

### type(?thing, ?wide) if

- type(?thing, ?category)
- wider(?category, ?wide)

### categories(?thing, ?number) if

- type(?thing, n0)
- ?number = count(type(?thing, ?category))

## Questions

- type(?thing, n10)
- categories(?thing, ?number)

## Checks

Whoever is at the top came there through the level below it.

### type(?thing, n10) only if

- type(?thing, n9)
- type(?thing, n0)

Three categories for each level, and the one where it began.

### categories(?thing, ?number) only if

- ?number = 3 * 10 + 1

## Expectations

- [x] type(ind, n10)
- [x] categories(ind, 31)
- [ ] type(n0, n10)
