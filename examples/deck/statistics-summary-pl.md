# Statistics summary

*Tabled folds over a list give the count, mean, population variance and standard deviation of eight observations.*

[statistics-summary-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/statistics-summary-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/statistics-summary-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/statistics-summary-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/statistics-summary-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=statistics-summary-pl)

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

`sum/2` and `squared_error_sum/3` fold the list of floats, and the population
variance divides the sum of squared deviations by the count:

```prolog
population_variance(Name, Variance) :-
    sample(Name, Values),
    mean(Name, Mean),
    squared_error_sum(Values, Mean, SumSquaredErrors),
    length(Values, Count),
    Variance is SumSquaredErrors / Count.
```

The observations are one list, so the three 4s and two 5s stay separate.

## What eyemind concludes

```text
% Answer 1
count(scores, 8).

% Answer 2
mean(scores, 5.0).

% Answer 3
populationVariance(scores, 4.0).

% Answer 4
populationStddev(scores, 2.0).
```

The sum is 40.0 and the sum of squared deviations 32.0, as goal checks 9 and
10 confirm.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [8])
```

## What the proof establishes

The saved proof is **checked**: each fold replays its firings over the
list's tails, from the empty list up, and each statistic replays the
arithmetic over the folded values.

## Try it

```sh
node bin/eyemind.js examples/statistics-summary-pl.pl
node bin/eyemind.js --proof examples/statistics-summary-pl.pl
node bin/eyemind.js --check-proof examples/proof/statistics-summary-pl.jsonld examples/statistics-summary-pl.pl
```
