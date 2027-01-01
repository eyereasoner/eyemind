# Modal logic in a Kripke model

*Rules evaluate possibility and necessity over four worlds and their accessibility links.*

[modal-logic-kripke-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/modal-logic-kripke-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/modal-logic-kripke-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/modal-logic-kripke-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/modal-logic-kripke-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=modal-logic-kripke-pl)

## The question

From w0 the worlds w1 and w2 are accessible, from w1 the worlds w1 and w3,
and w2 and w3 see only themselves. The worlds w1, w2 and w3 are clear, and
only w2 is repaired. At w0, is every accessible world clear? Is repair
possible, and is it necessary?

## Intuitive answer

Yes, every one is clear. Repair is possible and not necessary. Think of a crossroads where you can see only the next
places. "Necessary" means that it is so wherever you go, and "possible" that it is so somewhere. Two roads lead on,
and only at the end of one of them is it repaired.

## Historical background

Saul Kripke gave modal logic its possible-worlds semantics in "A Completeness
Theorem in Modal Logic" (*Journal of Symbolic Logic*, 1959) and "Semantical
Considerations on Modal Logic" (*Acta Philosophica Fennica*, 1963): a model
is a set of worlds with an accessibility relation, necessity is truth in
every accessible world, and possibility truth in some. This example states
such a model as facts and those two clauses as rules.
[Saul Kripke](https://en.wikipedia.org/wiki/Saul_Kripke) · [Modal logic, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/logic-modal/)

## What we tell eyemind

Formulas are terms, and `evaluate/3` gives each one the value true or
false at a world. Box and diamond collect the accessible worlds and fold
their values with Boolean tables:

```prolog
evaluate(W, box(F), Value) :- successors(W, Worlds), all_worlds(Worlds, F, Value).
evaluate(W, diamond(F), Value) :- successors(W, Worlds), some_world(Worlds, F, Value).
all_worlds([], _, true).
all_worlds([W | Rest], F, Value) :-
    evaluate(W, F, Head), all_worlds(Rest, F, Tail), bool_and(Head, Tail, Value).
```

`successors/2` collects them with `aggregate_all(list(Next), ...)`. The only
negation is for an atom no fact makes true, so the program stays stratified.

## What eyemind concludes

```text
modal_result(all_accessible_worlds_clear, w0, box(atom(clear)), true).
modal_result(repair_is_possible, w0, diamond(atom(repaired)), true).
modal_result(repair_not_necessary, w0, box(atom(repaired)), false).
modal_result(nested_possibility, w1, diamond(and(atom(clear), atom(clear))), true).
```

At w0 both accessible worlds are clear, and repair is possible, through w2,
but not necessary, since w1 is not repaired. The goal checks confirm each
value and count three true and one false result.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['repair_not_necessary', 'w0', box(atom('repaired')), 'false'])
```

## What the proof establishes

The saved proof is **checked**: each successor list rests on the complete
listing of accessibility links, each false atom on there being no
`true_at` fact for it, and each fold replays its Boolean table.

## Try it

```sh
node bin/eyemind.js examples/modal-logic-kripke-pl.pl
node bin/eyemind.js --proof examples/modal-logic-kripke-pl.pl
node bin/eyemind.js --check-proof examples/proof/modal-logic-kripke-pl.jsonld examples/modal-logic-kripke-pl.pl
```
