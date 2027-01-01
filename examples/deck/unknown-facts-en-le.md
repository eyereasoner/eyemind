# Unknown facts in Logical English

*An open box and a confirmed absence each have their own meaning.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## The question

The pilot register confirms that there is no decision. The rent of
the applicant and the rent of the partner are still unknown. Which
outcomes can we already compute?

## Intuitive answer

Two of them. "False and something unknown" is false, whatever the unknown turns out to be. "True or something unknown"
is true. The other ten have to wait for a rent, and each says which one. The missing decision is no gap: the register
confirms that there is none, and that is something we know.

## Historical background

Jan Łukasiewicz published the first explicit three-valued logic in 1920. In
1938 Stephen Kleene used a third value for what no algorithm can decide as
true or false. In his strong logic, true OR unknown is true, and false AND
unknown is false. SQL uses part of that logic for comparisons with NULL.
This example decides a conjunction and a disjunction the same way when the
rent is unknown.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## What we tell eyemind

A field can hold a value or be recorded explicitly as absent. A field
with neither record is unknown. The rent test compares the rent with
500. Four combinations also use a comparison of the known file name
with itself or its negation. In a conjunction a false right value
decides, in a disjunction a true right value decides.

## What eyemind concludes

The open file has two definite logical outcomes. The conjunction with
false gives false and the disjunction with true gives true. The other
ten outcomes name the data they lack. The comparison with the partner
rent names both rent fields. In the second file both rents are 650, so
the increase gives 750 and the comparison of the two rents is true.

```text
% query register-status with scenario open-fields
open-file has for decision the register status absent.
open-file has for partner-code the register status known.
open-file has for rent the register status unknown.
open-file has for partner-rent the register status unknown.

% query values with scenario open-fields
open-file gets for high-and-false the value false.
open-file gets for high-or-true the value true.

% query values with scenario completed-fields
completed-file gets for rent-high the value true.
completed-file gets for raised-rent the value 750.
```

## What the proof establishes

The check report ends with `verdict('checked')`. The checker verifies which fields the file holds
and which computations depend on them. The deciding value of the
conjunction and the disjunction is in the proof, even while the rent is
still open.

## Try it

```sh
node bin/eyemind.js examples/unknown-facts-en.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-en-le.jsonld examples/unknown-facts-en.le
```

Give the open file a rent amount. Then the rent class and the increase,
among others, follow. The comparison with the partner still needs the
partner rent.
