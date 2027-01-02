<!-- Find whole numbers for the apple, the banana and the pineapple so that
     a/(b + c) + b/(a + c) + c/(a + b) = 4, with every value and every pair sum from -22 to 22.
     Shows a search over a small range and an equation without fractions. Andrew Bremner and
     Allan Macleod studied the equation in "An unusual cubic representation problem" (2014):
     https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf -->

# Which fruit has which value?

Divide each fruit by the sum of the other two, and add the three results. You must get **exactly 4**.

## Facts

Two digits make all numbers from -22 to 22: five steps of nine, and nine steps of one.

- nines(0)
- nines(1)
- nines(2)
- nines(3)
- nines(4)

- ones(0)
- ones(1)
- ones(2)
- ones(3)
- ones(4)
- ones(5)
- ones(6)
- ones(7)
- ones(8)

## Rules

### value(?n) if

- nines(?a)
- ones(?b)
- ?n = ?a * 9 + ?b - 22

Two fruits form a pair when their sum stays in the range and is not zero, as we divide by it.
We put them in order, so that each solution comes only once.

### pair(?a, ?b) if

- value(?a)
- value(?b)
- ?a <= ?b
- ?a + ?b >= -22
- ?a + ?b <= 22
- ?a + ?b != 0

Multiply both sides by the three sums, and the fractions are gone.

### fruit(?a, ?b, ?c) if

- pair(?a, ?b)
- pair(?b, ?c)
- pair(?a, ?c)
- ?a * (?a + ?c) * (?a + ?b) + ?b * (?b + ?c) * (?a + ?b) + ?c * (?b + ?c) * (?a + ?c) = 4 * (?b + ?c) * (?a + ?c) * (?a + ?b)

## Questions

- fruit(?apple, ?banana, ?pineapple)

## Checks

Add 1 to each of the three fractions. Each becomes the sum of all fruit divided by a pair sum, and
together they make 7 instead of 4. The order and the range must be right as well.

### fruit(?a, ?b, ?c) only if

- value(?a)
- ?a <= ?b
- ?b <= ?c
- ?a + ?b >= -22
- ?b + ?c <= 22
- (?b + ?c) * (?a + ?c) * (?a + ?b) != 0
- (?a + ?b + ?c) * ((?b + ?c) * (?a + ?c) + (?b + ?c) * (?a + ?b) + (?a + ?c) * (?a + ?b)) = 7 * (?b + ?c) * (?a + ?c) * (?a + ?b)

## Expectations

- [x] fruit(-1, 4, 11)
- [ ] fruit(1, 4, 11)
