<!-- Eight scores, with their number, mean, variance and standard deviation. Shows totals over facts with a number,
     so that equal scores all count. -->

# What do eight scores say?

2, 4, 4, 4, 5, 5, 7 and 9. What is the **middle**, and how far do they lie from it?

## Facts

- score(1, 2)
- score(2, 4)
- score(3, 4)
- score(4, 4)
- score(5, 5)
- score(6, 5)
- score(7, 7)
- score(8, 9)

## Rules

### mean(?mean) if

- ?mean = sum(?points for score(?n, ?points)) / count(score(?n, ?points))

### square(?n, ?square) if

- score(?n, ?points)
- mean(?mean)
- ?square = (?points - ?mean) ^ 2

### variance(?variance) if

- ?variance = sum(?square for square(?n, ?square)) / count(score(?n, ?points))

### deviation(?deviation) if

- variance(?variance)
- ?deviation = round(1000000 * sqrt(?variance)) / 1000000

## Questions

- mean(?mean)
- variance(?variance)
- deviation(?deviation)

## Checks

The variance is also the mean of the squares less the square of the mean.

### variance(?variance) only if

- mean(?mean)
- sum(?points ^ 2 for score(?n, ?points)) - count(score(?n, ?points)) * ?mean ^ 2 = count(score(?n, ?points)) * ?variance

Most scores are close to the mean.

### deviation(?deviation) only if

- mean(?mean)
- ?deviation >= 0
- ?deviation <= max(?points for score(?n, ?points)) - ?mean

## Expectations

- [x] mean(5)
- [x] variance(4)
- [x] deviation(2)
