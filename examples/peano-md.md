<!-- Arithmetic with rows of strokes: three is (i, i, i). Shows that plus, times and factorial need nothing more than putting lists
     behind each other. -->

# Can you calculate with strokes only?

Forget the digits. Three is `(i, i, i)`, and zero is the empty row `()`. **Plus** puts two rows behind each other.

## Facts

- row(two, (i, i))
- row(three, (i, i, i))

## Rules

Move strokes from the right to the left, one by one. So a row falls apart in every possible way.

### split(0, (), ?row) if

- row(three, ?row)

### split(?next, (...?left, ?stroke), ?right) if

- split(?n, ?left, (?stroke, ...?right))
- ?next = ?n + 1
- ?next <= 3

### makes_three(?left, ?right) if

- split(?n, ?left, ?right)

The sum of 1 * 2 and 3. Once the row of two, and then the row of three behind it.

### sum_row((...?a, ...?b)) if

- row(two, ?a)
- row(three, ?b)

Factorial: 1 * 2 * 3 * 4 * 5. Times is plus again and again. This rule keeps four rows: the number we are at, how often we still have to add,
what we add, and the sum so far.

### work(0, (i), (i), (i), ()) if

- sum_row(?five)

Add once more, and cross off a stroke.

### work(?next, ?number, ?still, ?piece, (...?sum, ...?piece)) if

- work(?n, ?number, (?stroke, ...?still), ?piece, ?sum)
- ?next = ?n + 1
- ?next <= 25

Nothing to cross off: go to the next number, and add the whole sum that many times.

### work(?next, (i, ...?number), (i, ...?number), ?sum, ()) if

- work(?n, ?number, (), ?piece, ?sum)
- sum_row(?five)
- length(?number) < length(?five)
- ?next = ?n + 1
- ?next <= 25

### factorial(?number, ?strokes) if

- work(?n, ?number, (), ?piece, ?sum)
- ?strokes = length(?sum)

## Questions

- makes_three(?left, ?right)
- sum_row(?row)
- factorial((i, i, i, i, i), ?strokes)

## Checks

Three strokes stay three strokes.

### makes_three(?left, ?right) only if

- length(?left) + length(?right) = 3

Ordinary numbers say the same.

### factorial((i, i, i, i, i), ?strokes) only if

- ?strokes = 1 * 2 * 3 * 4 * 5

## Expectations

- [x] makes_three((), (i, i, i))
- [x] makes_three((i), (i, i))
- [x] makes_three((i, i, i), ())
- [x] sum_row((i, i, i, i, i))
- [x] factorial((i, i, i, i), 24)
- [x] factorial((i, i, i, i, i), 120)
