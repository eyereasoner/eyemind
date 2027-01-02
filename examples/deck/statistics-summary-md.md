# Statistics summary in Logic Markdown

*Eight scores have a mean of 5, and lie 2 away from it on the whole.*

[statistics-summary-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/statistics-summary-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/statistics-summary-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/statistics-summary-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/statistics-summary-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=statistics-summary-md)

## The question

For the observations [2, 4, 4, 4, 5, 5, 7, 9], what are the count, the mean,
the population variance and the population standard deviation?

## Intuitive answer

There are 8 of them, with a mean of 5, a variance of 4 and a standard deviation of 2. The mean is where a seesaw with
these numbers would balance. Then ask how far each number is from that point. Square those distances, take their
average, and take the root again. So "about 2 away from 5" sums it up.

## Historical background

Karl Pearson first used the term "standard deviation" in writing in 1894,
after using it in lectures; it replaced earlier names such as Gauss's
"mean error". The observations here are the worked example of the
Wikipedia article on standard deviation: eight values with mean 5,
population variance 4 and standard deviation 2, the same results the
tabled folds compute.
[Standard deviation](https://en.wikipedia.org/wiki/Standard_deviation)

## What we tell eyemind

Every score has a number of its own. Without it the three fours would be one fact, and the mean would be wrong.

```markdown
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
```

## What eyemind concludes

```text
### mean(?mean)

- mean(5)

### variance(?variance)

- variance(4)

### deviation(?deviation)

- deviation(2)
```

The mean is 5 and the standard deviation 2.

## What the proof establishes

The verdict is **checked**. The checker confirms that all eight scores are in the totals. The check reaches the variance along another way.

## Try it

```sh
node bin/eyemind.js examples/statistics-summary-md.md
node bin/eyemind.js --prove-and-check --to md examples/statistics-summary-md.md
```

Change the last score to 90 and remove the expectations. One score pulls the mean up to more than 15, although seven of the eight are lower.
