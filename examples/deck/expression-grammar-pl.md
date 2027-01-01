# An expression grammar

*Grammar rules read arithmetic written as text and compute its value.*

[expression-grammar-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/expression-grammar-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/expression-grammar-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/expression-grammar-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/expression-grammar-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=expression-grammar-pl)

## The question

What is the value of `'2*(3+4)-5'` and of `'12+30*2'`, with multiplication
binding tighter than addition? And is `'2+*3'` an expression at all?

## Intuitive answer

They are 9 and 72, and no, `2+*3` is not an expression. A grammar reads such a line as you read a sentence. It first
looks for the parts that belong together most closely: brackets, then times, then plus. Meanwhile it calculates. After
a plus it expects a number. There is a star, so it cannot read on.

## Historical background

Grammar rules came to Prolog from its first purpose, the analysis of natural
language. In 1978 Alain Colmerauer described metamorphosis grammars, and in
1980 Fernando Pereira and David H. D. Warren coined the name definite clause
grammars for a special case of them. A grammar rule is a clause over a
difference list: each part of the body takes the list the previous part
left, and passes on what remains. Prolog systems translate `-->` rules into
ordinary clauses with two more arguments, and `phrase/2` reads a whole list
with a grammar body. Here the same translation gives rules of the pure
subset, so a proof checks what the grammar read.
[Definite clause grammar](https://en.wikipedia.org/wiki/Definite_clause_grammar) · [SWI-Prolog: DCG grammar rules](https://www.swi-prolog.org/pldoc/man?section=DCG)

## What we tell eyemind

The input is [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC)
grammar rules. `expression//1` reads terms joined by `+` and `-`, `term//1`
factors joined by `*`, and `factor//1` a parenthesized expression or a
number. The running value passes through `more_terms//2` and
`more_factors//2`, so operators of one level group from the left. Goals in
`{ ... }` compute as the grammar reads: `char_code/2` tests for a digit and
`atom_number/2` turns the digits into a number. `value/2` reads the text's
characters with `atom_chars/2` and calls `phrase/2`.

## What eyemind concludes

```text
% Answer 1
value('2*(3+4)-5', 9).

% Answer 2
value('12+30*2', 72).

% Answer 3
no_answer(3).
```

The check report holds the same answers as terms of the compiled LS program:

```js
struct('$pl:answer', 1, [9])
struct('$pl:answer', 2, [72])
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, in which
each grammar rule is a rule with two more arguments, the list it starts from
and the list it leaves. Grammar rules run only for the calls that need them,
so the proof follows each call with its list. `'2+*3'` has no reading, and
the proof establishes that the third query has no answer.

## Try it

```sh
node bin/eyemind.js examples/expression-grammar-pl.pl
node bin/eyemind.js --program examples/expression-grammar-pl.pl > /tmp/expression-grammar-pl.js
node bin/eyemind.js --prove-and-check examples/expression-grammar-pl.pl
```
