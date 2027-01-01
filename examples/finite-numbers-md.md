<!-- Arithmetic without infinity, after Jean Paul Van Bendegem: count to five
     and call everything above it many. The laws of addition and multiplication
     survive. One number is both equal to itself and different from itself, and
     checks show that this contradiction stays where it is.
     See https://www.logiqueetanalyse.be/archive/issues87-220/LA165-166/06vanbendegem.pdf -->

# Can we count without infinity?

After every number comes another one, so there are infinitely many. Or do we only
need the numbers we can name? Count on one hand, and call everything above five
**many**. Does arithmetic still hold together?

## Facts

- last(5)

Each number with a name of its own stands for itself.

- stands(0, 0)
- stands(1, 1)
- stands(2, 2)
- stands(3, 3)
- stands(4, 4)
- stands(5, 5)

The last number stands for all that is left. Two examples of it are enough here.

- stands(many, 6)
- stands(many, 7)

## Rules

### number(?x) if

- stands(?x, ?n)

Calculate as at school. A result above the last name is many.

### plus(?x, ?y, ?sum) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?sum = ?n + ?m
- ?sum <= ?last

### plus(?x, ?y, many) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?n + ?m > ?last

### times(?x, ?y, ?product) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?product = ?n * ?m
- ?product <= ?last

### times(?x, ?y, many) if

- stands(?x, ?n)
- stands(?y, ?m)
- last(?last)
- ?n * ?m > ?last

### next(?x, ?y) if

- plus(?x, 1, ?y)

Two numbers are equal when they can stand for the same, and different when they can
stand for something different. Nothing says that only one of the two can be true.

### equal(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?n)

### different(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n != ?m

### both(?x, ?y) if

- equal(?x, ?y)
- different(?x, ?y)

In the same way a number can be bigger than another one, or at most as big.

### bigger(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n > ?m

### atMost(?x, ?y) if

- stands(?x, ?n)
- stands(?y, ?m)
- ?n <= ?m

Every number is at most as big as the largest one.

### largest(?x) if

- number(?x)
- count(atMost(?y, ?x)) = count(number(?y))

Two calculations with three numbers, for the checks.

### addThree(?x, ?y, ?z, ?total) if

- plus(?x, ?y, ?sum)
- plus(?sum, ?z, ?total)

### multiplySum(?x, ?y, ?z, ?total) if

- plus(?y, ?z, ?sum)
- times(?x, ?sum, ?total)

## Questions

- times(2, 2, ?product)
- times(2, 3, ?product)
- next(?x, ?y)
- largest(?x)
- bigger(?x, many)
- both(?x, ?y)

## Checks

Every sum and every product has one result, and the order does not matter.

### plus(?x, ?y, ?sum) only if

- plus(?y, ?x, ?sum)
- 1 = count(plus(?x, ?y, ?any))

### times(?x, ?y, ?product) only if

- times(?y, ?x, ?product)
- 1 = count(times(?x, ?y, ?any))

Adding three numbers can start at either end, and multiplying a sum is the same as
adding two products. This also holds for many.

### addThree(?x, ?y, ?z, ?total) only if

- plus(?y, ?z, ?sum)
- plus(?x, ?sum, ?total)

### multiplySum(?x, ?y, ?z, ?total) only if

- times(?x, ?y, ?one)
- times(?x, ?z, ?other)
- plus(?one, ?other, ?total)

Every number has a next one, and a product with every number.

### number(?x) only if

- next(?x, ?y)
- count(times(?x, ?z, ?any)) = count(number(?z))

You reach a bigger number by adding something, and never by adding nothing.

### bigger(?x, ?y) only if

- plus(?y, ?step, ?x)
- ?step != 0

### atMost(?x, ?y) only if

- plus(?x, ?step, ?y)

The largest number has a next one too: itself.

### largest(?x) only if

- next(?x, ?x)

The contradiction does not spread. It is about many and no other number.

### both(?x, ?y) only if

- ?x = many
- ?y = many

## Expectations

- [x] plus(2, 3, 5)
- [x] plus(many, 1, many)
- [x] times(many, 0, 0)
- [x] equal(many, many)
- [x] different(many, many)
- [ ] equal(0, 1)
- [ ] different(2, 2)
