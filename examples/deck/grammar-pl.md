# Parsing a tiny command language

*List patterns in clause heads consume one word each and build a command term, returning the words left over.*

[grammar-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/grammar-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/grammar-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/grammar-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/grammar-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=grammar-pl)

## The question

A command is a verb, `open` or `close`, followed by a noun, `door` or
`window`. What command do the words "open door" make, and what do
"close window please" make, with which words left over? Which word lists
are not complete commands?

## Intuitive answer

"Open door" is a complete command, and in "close window please" the word "please" is left over. Read from left to
right and take off one word at a time: first a verb, then a noun. What you have not used is the rest. "Open" alone has
no noun, and "paint" is not a verb it knows.

## Historical background

Alain Colmerauer designed Prolog in Marseille in the early 1970s for
processing natural language, and Fernando Pereira and David Warren described
definite clause grammars in "Definite Clause Grammars for Language Analysis"
(*Artificial Intelligence* 13, 1980). A grammar rule there becomes a clause
that takes a word list and returns the rest of it, as `verb/3`, `noun/3` and
`sentence/3` do here, written out by hand.
[Prolog, Wikipedia](https://en.wikipedia.org/wiki/Prolog) · [Definite clause grammar, Wikipedia](https://en.wikipedia.org/wiki/Definite_clause_grammar)

## What we tell eyemind

Each word rule matches its word at the head of the list and returns the
rest; a sentence threads the rest of the verb into the noun:

```prolog
verb([open | Rest], open, Rest).
noun([door | Rest], door, Rest).
sentence(Input, command(Verb, Object), Rest) :-
    verb(Input, Verb, Middle), noun(Middle, Object, Rest).
```

## What eyemind concludes

```text
% Answer 1
sentence([open, door], command(open, door), []).

% Answer 2
sentence([close, window, please], command(close, window), [please]).
```

The goal checks confirm "close door" and "open window" as complete
commands, and reject "open door please" with nothing left over, the unknown
verb `paint`, and `open` without a noun.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [command('open', 'door')])
```

## What the proof establishes

The saved proof is **checked**: each parse rests on the word facts that
match the list, and each rejection on the complete answers to its call.

## Try it

```sh
node bin/eyemind.js examples/grammar-pl.pl
node bin/eyemind.js --proof examples/grammar-pl.pl
node bin/eyemind.js --check-proof examples/proof/grammar-pl.jsonld examples/grammar-pl.pl
```
