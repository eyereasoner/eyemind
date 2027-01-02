<!-- In how many ways can you choose? Shows factorials made by a counter, whole numbers of thirty digits, and one number that is counted in
     two ways. -->

# How many delegations are possible?

Choose 8 people from 12 students and 10 teachers. Take them all at once, or **split by split**: no students and 8 teachers, 1 student and 7 teachers, and so on.

## Facts

- group(students, 12)
- group(teachers, 10)

- places(8)

- asked(24, 12)
- asked(100, 50)
- asked(22, 8)

- row(12)

## Rules

5! is 1 * 2 * 3 * 4 * 5: the number of ways to put five people in a row.

### factorial(0, 1) if

- row(12)

### factorial(?next, ?product) if

- factorial(?n, ?before)
- ?next = ?n + 1
- ?next <= 100
- ?product = ?before * ?next

Put everyone in a row and take the first ones. Their own order does not matter, and that of the others does not matter either.

### choose(?n, ?k, ?ways) if

- asked(?n, ?k)
- factorial(?n, ?all)
- factorial(?k, ?chosen)
- ?left = ?n - ?k
- factorial(?left, ?others)
- ?ways = ?all / (?chosen * ?others)

Now split by split. For each number of students, the rest are teachers.

### asked(?n, ?k) if

- group(?group, ?n)
- factorial(?k, ?any)
- ?k <= ?n

### split(?students, ?teachers, ?ways) if

- group(students, ?s)
- group(teachers, ?t)
- places(?places)
- choose(?s, ?students, ?a)
- ?teachers = ?places - ?students
- choose(?t, ?teachers, ?b)
- ?ways = ?a * ?b

### together(?ways) if

- ?ways = sum(?some for split(?students, ?teachers, ?some))

### row_sum(?n, ?sum) if

- row(?n)
- ?sum = sum(?ways for choose(?n, ?k, ?ways))

## Questions

- choose(22, 8, ?ways)
- together(?ways)
- choose(24, 12, ?ways)
- choose(100, 50, ?ways)
- row_sum(?n, ?sum)

## Checks

Both ways of counting give the same number.

### together(?ways) only if

- choose(22, 8, ?ways)

Every item goes in or stays out, so a whole row of choices adds up to a power of 2.

### row_sum(?n, ?sum) only if

- ?sum = 2 ^ ?n

## Expectations

- [x] choose(22, 8, 319770)
- [x] together(319770)
- [x] choose(24, 12, 2704156)
- [x] choose(100, 50, 100891344545564193334812497256)
- [x] row_sum(12, 4096)
- [x] split(0, 8, 45)
