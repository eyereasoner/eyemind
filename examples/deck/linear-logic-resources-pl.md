# Consumable resources

*Steps that consume tokens from a state list make bread and stop a coin from being spent twice.*

[linear-logic-resources-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/linear-logic-resources-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/linear-logic-resources-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/linear-logic-resources-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/linear-logic-resources-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=linear-logic-resources-pl)

## The question

A kitchen holds wheat, yeast and heat; milling turns wheat into flour,
mixing turns flour and yeast into dough, and baking turns dough and heat into
bread. A wallet holds one coin, which buys flour or yeast. Which three-step
plan makes bread, and can the coin buy both?

## Intuitive answer

Mill, mix, bake, and no. Ordinary facts do not wear out: you can use them as often as you like. Flour and coins do.
Once the coin is spent on flour, it is no longer in your pocket, so there is none for the yeast. So eyemind keeps a
list of what is left after every step.

## Historical background

Jean-Yves Girard introduced linear logic in "Linear logic", *Theoretical
Computer Science* 50 (1987), where a hypothesis is a resource used exactly
once. The example gets that behaviour from ordinary rules over explicit
token lists rather than from a new connective.
[Linear logic](https://en.wikipedia.org/wiki/Linear_logic)

## What we tell eyemind

Each step removes its input tokens from the state list with `select/3` and
adds its outputs with `append/3`, so a token is used once. The plan is bounded
by its number of steps, and the tabled predicates are searched on demand:

```prolog
linear_step(State0, Rule, State2) :-
    linear_rule(Rule, Inputs, Outputs),
    consume_all(Inputs, State0, Rest),
    append(Outputs, Rest, State2).
```

## What eyemind concludes

```text
% Answer 1
linear_result(kitchen, [mill, mix, bake], [bread]).

% Answer 2
linear_check(double_spend_rejected, yes).
```

Mill, mix, bake is the only three-step plan that ends in bread, as a goal
check counts. Buying flour spends the only coin, so `buy_yeast` finds no
coin, and `\+ double_spend_possible([coin])` holds.

```js
struct('$pl:answer', 1, ['kitchen', ['mill', 'mix', 'bake'], ['bread']])
```

## What the proof establishes

The saved proof is **checked**: the plan follows the calls that consumed each
token, and the rejected double spend rests on the demanded two-step run
having no answer.

## Try it

```sh
node bin/eyemind.js examples/linear-logic-resources-pl.pl
node bin/eyemind.js --proof examples/linear-logic-resources-pl.pl
node bin/eyemind.js --check-proof examples/proof/linear-logic-resources-pl.jsonld examples/linear-logic-resources-pl.pl
```
