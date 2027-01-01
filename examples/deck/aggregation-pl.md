# Summarizing player scores

*Count, sum, minimum and maximum aggregates, where a repeated fact counts once and equal scores of different players count apart.*

[aggregation-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/aggregation-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/aggregation-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/aggregation-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/aggregation-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=aggregation-pl)

## The question

Milo, Luna and Rex are players, and every player is a team member. Milo
scored 7, Luna 7 and Rex 10, and Luna's score is stated twice. How many
players and team members are there, and what are the sum, the minimum and
the maximum of the scores?

## Intuitive answer

Three players, three team members, a sum of 24, a minimum of 7 and a maximum of 10. Luna's score is written down
twice, but saying something twice does not make it true twice. So it counts once. That Milo also has 7 is another
fact, and it counts too.

## Historical background

Edgar F. Codd first described the relational model in 1969. In it, the
tuples of a relation form a mathematical set: unordered and unique. SQL
tables depart from this, since a table may contain duplicate rows. Counts,
sums, minima and maxima are aggregate functions that turn many values into
one. Here the repeated score fact is one fact, as in Codd's sets, while
equal scores of different players remain different solutions.
[Relational model, Wikipedia](https://en.wikipedia.org/wiki/Relational_model) · [Aggregate function, Wikipedia](https://en.wikipedia.org/wiki/Aggregate_function)

## What we tell eyemind

The facts list the players and scores, with `score(luna, 7)` twice, and a
rule makes each player a team member. The queries are aggregates:

```prolog
?- aggregate_all(count, is_a(Subject, 'team-member'), Result).
?- aggregate_all(sum(Value), score(Subject, Value), Result).
```

eyemind reads a program with set semantics, so the two `score(luna, 7)`
facts are one fact. An aggregate ranges over the distinct solutions of its
goal, `Subject` and `Value` together, so Milo's 7 and Luna's 7 are two
solutions.

## What eyemind concludes

```text
% Answer 3
answer(3, [
    binding("Result", 24)
]).
```

The answers bind `Result` to 3 players, 3 team members, a sum of 24, a
minimum of 7 and a maximum of 10, and the five goal checks confirm them.

```js
struct('$pl:answer', 3, [24])
```

## What the proof establishes

The saved proof is **checked**: each aggregate rests on the complete listing
of the solutions of its goal, the score facts and the team members the rule
derived.

## Try it

```sh
node bin/eyemind.js examples/aggregation-pl.pl
node bin/eyemind.js --proof examples/aggregation-pl.pl
node bin/eyemind.js --check-proof examples/proof/aggregation-pl.jsonld examples/aggregation-pl.pl
```
